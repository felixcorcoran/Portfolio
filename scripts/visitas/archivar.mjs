#!/usr/bin/env node
/**
 * Guarda las visitas de Vercel Web Analytics de todos los proyectos, día a día,
 * antes de que el plan Hobby las borre (solo guarda el último mes).
 *
 * Uso: VERCEL_TOKEN=... [VERCEL_TEAM_ID=...] node scripts/visitas/archivar.mjs <carpeta>
 *
 * Por cada proyecto escribe en <carpeta>/<proyecto>/:
 *   dias.csv     fecha,visitas,visitantes            (un día por fila, también los de 0)
 *   paginas.csv  fecha,pagina,visitas,visitantes
 *   origen.csv   fecha,origen,visitas,visitantes     (origen vacío: entrada directa)
 *   paises.csv   fecha,pais,visitas,visitantes
 *
 * Mira los últimos 30 días y baja solo los que no están en dias.csv, así que si
 * un día no se ejecuta, el siguiente lo recupera. Los días son en UTC y solo
 * cuentan visitas de producción. Cada desglose trae como mucho 100 filas por día;
 * el resto la API lo junta en un grupo aparte.
 */
import { mkdir, readFile, appendFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// VERCEL_API_URL solo sirve para probar contra un servidor falso.
const API = process.env.VERCEL_API_URL || 'https://api.vercel.com';
const DIAS = 30;
const DESGLOSES = [
    { fichero: 'paginas.csv', campo: 'requestPath', columna: 'pagina' },
    { fichero: 'origen.csv', campo: 'referrerHostname', columna: 'origen' },
    { fichero: 'paises.csv', campo: 'country', columna: 'pais' },
];

const token = process.env.VERCEL_TOKEN;
const team = process.env.VERCEL_TEAM_ID || '';
const carpeta = process.argv[2];
if (!token || !carpeta) {
    console.error('Falta VERCEL_TOKEN o la carpeta de destino.');
    process.exit(2);
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(ruta, params = {}) {
    const url = new URL(ruta, API);
    for (const [k, v] of Object.entries(params)) {
        for (const valor of [v].flat()) url.searchParams.append(k, String(valor));
    }
    if (team) url.searchParams.set('teamId', team);
    for (let intento = 0; intento < 4; intento++) {
        const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
        if (r.status === 429) {
            await espera(1000 * Number(r.headers.get('retry-after') || 5 * 2 ** intento));
            continue;
        }
        if (!r.ok) {
            const error = new Error(`${r.status} en ${url.pathname}: ${(await r.text()).slice(0, 300)}`);
            error.status = r.status;
            throw error;
        }
        await espera(150); // sin prisa: son pocas llamadas al día
        return r.json();
    }
    throw new Error(`Demasiadas peticiones a ${url.pathname}`);
}

async function proyectos() {
    const lista = [];
    let desde;
    do {
        const r = await api('/v9/projects', { limit: 100, ...(desde ? { until: desde } : {}) });
        lista.push(...r.projects.map((p) => ({ id: p.id, nombre: p.name })));
        desde = r.pagination?.next;
    } while (desde);
    return lista.sort((a, b) => a.nombre.localeCompare(b.nombre));
}

const dia = (fecha) => fecha.toISOString().slice(0, 10);
const inicio = (d) => `${d}T00:00:00.000Z`;
const fin = (d) => `${d}T23:59:59.999Z`;

/** Los días cerrados (hasta ayer, UTC) de la ventana que aún no se han guardado. */
async function pendientes(dir) {
    const hechos = new Set();
    const fichero = join(dir, 'dias.csv');
    if (existsSync(fichero)) {
        for (const linea of (await readFile(fichero, 'utf8')).split('\n').slice(1)) {
            if (linea) hechos.add(linea.split(',')[0]);
        }
    }
    const hoy = new Date();
    const dias = [];
    for (let atras = DIAS; atras >= 1; atras--) {
        const d = dia(new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth(), hoy.getUTCDate() - atras)));
        if (!hechos.has(d)) dias.push(d);
    }
    return dias;
}

const csv = (valor) => {
    const texto = String(valor ?? '');
    return /[",\n]/.test(texto) ? `"${texto.replaceAll('"', '""')}"` : texto;
};

async function añadir(fichero, cabecera, filas) {
    if (!existsSync(fichero)) await writeFile(fichero, cabecera + '\n');
    if (filas.length) await appendFile(fichero, filas.map((f) => f.map(csv).join(',')).join('\n') + '\n');
}

async function archivar(proyecto) {
    const dir = join(carpeta, proyecto.nombre);
    await mkdir(dir, { recursive: true });
    const dias = await pendientes(dir);
    if (!dias.length) return `${proyecto.nombre}: al día`;

    const visitas = (params) =>
        api('/v1/query/web-analytics/visits/aggregate', { projectId: proyecto.id, ...params });

    // Los desgloses van antes que dias.csv: si algo falla a medias, el día no
    // queda marcado como hecho y se vuelve a pedir en la siguiente ejecución.
    const totales = await visitas({ since: inicio(dias[0]), until: fin(dias.at(-1)), by: 'day' });
    const porDia = new Map(totales.data.map((r) => [r.timestamp.slice(0, 10), r]));
    let guardados = 0;
    for (const d of dias) {
        const total = porDia.get(d);
        if (total?.pageviews) {
            for (const { fichero, campo, columna } of DESGLOSES) {
                const r = await visitas({ since: inicio(d), until: fin(d), by: campo, limit: 100 });
                const filas = r.data.map((x) => [d, x[campo], x.pageviews, x.visitors]);
                await añadir(join(dir, fichero), `fecha,${columna},visitas,visitantes`, filas);
            }
        }
        await añadir(join(dir, 'dias.csv'), 'fecha,visitas,visitantes', [
            [d, total?.pageviews ?? 0, total?.visitors ?? 0],
        ]);
        guardados++;
    }
    return `${proyecto.nombre}: ${guardados} días nuevos`;
}

let fallos = 0;
for (const proyecto of await proyectos()) {
    try {
        console.log(await archivar(proyecto));
    } catch (error) {
        // Un proyecto sin Web Analytics activado responde con error: se avisa y se sigue.
        if (error.status === 403 || error.status === 404 || error.status === 400) {
            console.log(`${proyecto.nombre}: sin datos de Web Analytics (${error.message})`);
        } else {
            fallos++;
            console.log(`::error::${proyecto.nombre}: ${error.message}`);
        }
    }
}
process.exit(fallos ? 1 : 0);
