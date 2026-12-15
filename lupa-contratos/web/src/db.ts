import * as duckdb from '@duckdb/duckdb-wasm';
import mvpWasm from '@duckdb/duckdb-wasm/dist/duckdb-mvp.wasm?url';
import mvpWorker from '@duckdb/duckdb-wasm/dist/duckdb-browser-mvp.worker.js?url';
import ehWasm from '@duckdb/duckdb-wasm/dist/duckdb-eh.wasm?url';
import ehWorker from '@duckdb/duckdb-wasm/dist/duckdb-browser-eh.worker.js?url';

// contratos.parquet no se carga: ninguna vista lo usa y es el más pesado.
// Se publica igual, para quien quiera descargarlo.
const TABLES = ['adjudicaciones', 'empresas', 'organos'] as const;

export type Row = Record<string, unknown>;

let ready: Promise<duckdb.AsyncDuckDBConnection> | null = null;

/** Arranca DuckDB en un worker y deja cada Parquet como vista. Con esta
 *  versión de DuckDB-WASM cada fichero se baja entero la primera vez que se
 *  usa (medido en local), así que los Parquet de la web tienen que ser ligeros. */
export function connect(): Promise<duckdb.AsyncDuckDBConnection> {
	ready ??= (async () => {
		const bundle = await duckdb.selectBundle({
			mvp: { mainModule: mvpWasm, mainWorker: mvpWorker },
			eh: { mainModule: ehWasm, mainWorker: ehWorker },
		});
		const worker = new Worker(bundle.mainWorker!);
		const db = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), worker);
		await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
		const conn = await db.connect();
		for (const table of TABLES) {
			const url = new URL(`data/${table}.parquet`, location.href).href;
			await db.registerFileURL(`${table}.parquet`, url, duckdb.DuckDBDataProtocol.HTTP, false);
			await conn.query(`CREATE VIEW ${table} AS SELECT * FROM '${table}.parquet'`);
		}
		return conn;
	})();
	return ready;
}

function plain(value: unknown): unknown {
	if (typeof value === 'bigint') return Number(value);
	return value;
}

/** Consulta con parámetros: lo que escribe la persona nunca se pega en el SQL. */
export async function query(sql: string, ...params: unknown[]): Promise<Row[]> {
	const conn = await connect();
	const result = params.length
		? await (await conn.prepare(sql)).query(...params)
		: await conn.query(sql);
	return result.toArray().map((r) => {
		const obj = r.toJSON() as Row;
		for (const k of Object.keys(obj)) obj[k] = plain(obj[k]);
		return obj;
	});
}
