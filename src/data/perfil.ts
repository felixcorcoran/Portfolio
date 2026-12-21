/**
 * Todo lo que soy y he hecho, en un solo sitio y en los dos idiomas. De aquí
 * salen el currículum (cv/cv.mjs → PDF) y las secciones Stack, Experiencia y
 * Mis trabajos del portfolio. Al cambiar este archivo, una GitHub Action
 * vuelve a generar los PDF (.github/workflows/cv.yml).
 *
 * Reglas:
 * - Cada dato tiene que ser verdad y poder enseñarse. Lo que aún no sé se
 *   deja vacío ('') y simplemente no aparece.
 * - Solo sintaxis que Node entiende sin compilar (sin enums ni namespaces):
 *   el generador del CV importa este archivo directamente.
 */

export type Lang = 'es' | 'en';
export type Text = Record<Lang, string>;

/** Un texto igual en los dos idiomas, o uno por idioma */
export type Label = string | Text;
export const pick = (value: Label, lang: Lang) => (typeof value === 'string' ? value : value[lang]);

/**
 * El caso contado a fondo: se abre sobre la página con «Ver caso»
 * (src/components/Casos.astro). Solo lo que está documentado en el
 * repositorio del proyecto o ya contado en otra parte; lo que falta se queda
 * fuera y su apartado no sale.
 */
export interface Case {
	/** 01 · El problema: qué hacía falta */
	problem: Text;
	/** 02 · Qué construí */
	built: Text;
	/** Cómo funciona, por pasos: una cadena de piezas que se encienden en orden */
	flow?: { name: Label; text: Text }[];
	/** 03 · Decisiones: qué elegí y por qué */
	decisions: { title: Text; text: Text }[];
	/** Cifras reales del proyecto, junto a la captura. value: tal cual se lee */
	facts?: { value: Label; label: Text }[];
	/** 04 · Lo que aprendí. Vacío: el apartado no sale */
	learned?: Text[];
}

export interface Project {
	name: Label;
	url?: string;
	/** Repositorio público en GitHub, si lo hay */
	repo?: string;
	/** En el CV, otro enlace en vez de `url` (p. ej. el vídeo de la demo, que en GitHub tiene una ruta larga) */
	cvUrl?: Text;
	/** false: no sale en el CV (que tiene que caber en una página) */
	cv?: boolean;
	/** Etiqueta corta junto al nombre: «En desarrollo», «Uso interno»… */
	status?: Text;
	summary: Text;
	highlights: Text[];
	stack: string[];
	/** El caso a fondo, que se abre con «Ver caso» en Mis trabajos */
	case?: Case;
	/** Cómo sale en Mis trabajos del portfolio. Sin esto, solo sale en el CV. */
	web?: {
		/** Resumen de dos líneas para la tarjeta pequeña de móvil (si summary no cabe) */
		short?: Text;
		/** Rótulo pequeño encima del nombre */
		tag: Text;
		/** Lo que se lee al pasar el ratón, junto a los botones */
		hover?: Text;
		/** El enlace de fuera, junto a «Ver caso»: la web, la plataforma o la demo en vídeo */
		action?: 'visit' | 'explore' | 'video';
		/** Otra dirección para la web (p. ej. con /en) */
		url?: Text;
		/** Letra o símbolo gigante de fondo */
		mark: string;
		/** Captura en src/assets/projects/<image>.jpg */
		image?: string;
		/** Qué parte de la captura se ve si hay que recortarla (object-position); por defecto, arriba a la izquierda */
		imagePos?: string;
		/** Tarjeta baja a todo el ancho, al final */
		wide?: boolean;
		/** Con wide: la tarjeta va arriba del todo, no al final */
		first?: boolean;
		/** Trabajo para un cliente: en móvil va en el carrusel de clientes, no en el de proyectos propios */
		client?: boolean;
	};
}

export const persona = {
	name: 'Félix Corcoran',
	role: { es: 'Desarrollador Full-Stack', en: 'Full-Stack Developer' },
	focus: { es: 'Integración de IA y automatización', en: 'AI integration & automation' },
	location: 'Málaga',
	email: 'contacto@felixcorcoran.es',
	phone: '+34 673 350 029',
	links: {
		portfolio: 'https://dev.felixcorcoran.es',
		linkedin: 'https://www.linkedin.com/in/felixcorcoran',
		github: 'https://github.com/felixcorcoran',
		web: 'https://felixcorcoran.es',
	},
	summary: {
		es: 'Desarrollador full-stack titulado en DAW. Construyo webs y herramientas que conectan modelos de IA con procesos reales, y automatizo lo repetitivo con n8n. Trabajo con clientes reales desde la primera conversación hasta la entrega, y decido qué merece la pena construir antes de hacerlo.',
		en: 'Full-stack developer with a degree in Web Application Development (DAW). I build websites and tools that connect AI models to real processes, and automate repetitive work with n8n. I work with real clients from the first conversation to delivery, and decide what is worth building before building it.',
	},
};

export const experience: {
	role: Text;
	company: string;
	period: Text;
	highlights: Text[];
	clients: { name: string; url?: string }[];
	/** Etiquetas de la línea de tiempo del portfolio */
	tags: Label[];
}[] = [
	{
		role: { es: 'Desarrollador web freelance', en: 'Freelance web developer' },
		company: '',
		period: { es: '2025 – actualidad', en: '2025 – present' },
		highlights: [
			{
				es: 'Webs a medida para pequeños negocios sobre un sistema MVC en PHP, con reservas y citas online.',
				en: 'Custom websites for small businesses on a PHP MVC system, with online bookings and appointments.',
			},
			{
				es: 'Funciones y componentes según cada cliente, apoyándome en IA para acelerar la entrega.',
				en: 'Features and components tailored to each client, using AI tools to speed up delivery.',
			},
			{
				es: 'Trato directo con el cliente para definir, ajustar y entregar cada proyecto.',
				en: 'Direct contact with each client to define, adjust and deliver every project.',
			},
		],
		clients: [
			{ name: 'Pilar Peluquería', url: 'https://pilarpeluqueria.com' },
			{ name: 'MBH Builders', url: 'https://mbhbuilders.es' },
			{ name: 'Ávila Secretaría', url: 'https://avilasecretariaonline.com' },
			{ name: 'Reformas Paola', url: 'https://reformasymantenimientospaola.com' },
			{ name: 'Susana Nails', url: 'https://susanaflorianails.com' },
			{ name: 'Construcciones Omega', url: 'https://construccionesyserviciosomega.com' },
		],
		tags: ['MVC', { es: 'Reservas online', en: 'Online bookings' }, { es: 'Trato con cliente', en: 'Client-facing' }],
	},
	{
		role: { es: 'Desarrollador web en prácticas', en: 'Web developer intern' },
		company: 'Simply Trade In',
		period: { es: '2025 – 2026', en: '2025 – 2026' },
		highlights: [
			{
				es: 'Web promocional y de captación para el lanzamiento de una app social, fiel al diseño UI/UX.',
				en: 'Promotional and lead-generation website for the launch of a social app, true to the UI/UX design.',
			},
			{
				es: 'Workflows de IA en n8n (en Docker) para generar contenidos: imágenes, vídeos y textos.',
				en: 'AI workflows in n8n (running on Docker) to generate content: images, videos and text.',
			},
			{
				es: 'JSON como capa puente entre formularios web y motores de IA; panel en React con login.',
				en: 'JSON as the bridge between web forms and AI engines; React dashboard with login.',
			},
		],
		clients: [],
		tags: ['n8n', 'Docker', 'React', 'UI/UX'],
	},
];

export const projects: Project[] = [
	// En este orden salen en el CV y en Mis trabajos (las tarjetas anchas, al final salvo first)
	{
		name: { es: 'Radar de subvenciones · plataforma', en: 'Grants radar · platform' },
		url: 'https://github.com/felixcorcoran/subvenciones/blob/main/plataforma/docs/demo-aws.mp4',
		cvUrl: { es: 'https://dev.felixcorcoran.es/video/demo-aws.mp4', en: 'https://dev.felixcorcoran.es/video/demo-aws-en.mp4' },
		repo: 'https://github.com/felixcorcoran/subvenciones/tree/main/plataforma',
		summary: {
			es: 'El radar a escala de empresa: cinco servicios Spring Boot unidos por Kafka, en AWS con Terraform.',
			en: 'The radar at company scale: five Spring Boot services linked by Kafka, on AWS with Terraform.',
		},
		highlights: [
			{
				es: 'Hexagonal, con outbox e idempotencia; EKS, RDS, OpenTelemetry y Keycloak. Grabado y apagado.',
				en: 'Hexagonal, with outbox and idempotency; EKS, RDS, OpenTelemetry and Keycloak. Recorded, then torn down.',
			},
		],
		stack: ['Spring Boot', 'Kafka', 'Kubernetes', 'AWS', 'Terraform'],
		// Sacado de subvenciones/plataforma/README.md y docs/decisiones/0001 a 0009
		case: {
			learned: [{ es: 'Cada pieza que añade una arquitectura distribuida tiene que ganarse su sitio.', en: 'Every piece a distributed architecture adds has to earn its place.' }],
			problem: {
				es: 'El radar en marcha funciona a coste cero con una web estática y tareas programadas. La pregunta era otra: cómo lo llevaría una empresa, con servicios que crecen por separado, eventos entre ellos, seguridad y algo que vigile que todo sigue en pie.',
				en: 'The live radar runs at zero cost on a static site and scheduled jobs. The question here was different: how would a company run it, with services that grow separately, events between them, security and something watching that everything stays up.',
			},
			built: {
				es: 'Lo reconstruí como cinco servicios Spring Boot con arquitectura hexagonal, cada uno con su PostgreSQL, que solo se hablan por Kafka. Delante, una pasarela con Keycloak (OAuth2 / OIDC). Trazas y métricas con OpenTelemetry y Grafana, despliegue con Helm en Kubernetes y en AWS con Terraform (EKS, RDS, ECR). Las reglas del encaje son las de la web en producción y se prueban contra ella. Lo levanté en AWS, lo probé, grabé la demo y lo apagué.',
				en: 'I rebuilt it as five Spring Boot services with hexagonal architecture, each with its own PostgreSQL, talking to each other only through Kafka. In front, a gateway with Keycloak (OAuth2 / OIDC). Traces and metrics with OpenTelemetry and Grafana, deployed with Helm on Kubernetes and on AWS with Terraform (EKS, RDS, ECR). The matching rules are the live website’s own and are tested against it. I brought it up on AWS, tested it, recorded the demo and tore it down.',
			},
			flow: [
				{ name: { es: 'Recogida', en: 'Collection' }, text: { es: 'Trae las convocatorias de la BDNS.', en: 'Fetches the calls from the BDNS.' } },
				{ name: { es: 'Lectura', en: 'Reading' }, text: { es: 'Gemini lee las bases.', en: 'Gemini reads each call.' } },
				{ name: { es: 'Encaje', en: 'Matching' }, text: { es: 'Las reglas, por REST.', en: 'The rules, over REST.' } },
				{ name: { es: 'Avisos', en: 'Alerts' }, text: { es: 'El correo de cada mañana.', en: 'The morning email.' } },
				{ name: { es: 'Preguntas', en: 'Questions' }, text: { es: 'RAG con citas literales.', en: 'RAG with literal quotes.' } },
			],
			decisions: [
				{
					title: { es: 'Hexagonal en cada servicio', en: 'Hexagonal in every service' },
					text: {
						es: 'Las reglas del encaje ya vivían en tres sitios y tenían que responder lo mismo en todos. El dominio va en Java sin dependencias: ni Spring, ni Jackson, ni JDBC.',
						en: 'The matching rules already lived in three places and had to give the same answer in all of them. The domain is plain Java with no dependencies: no Spring, no Jackson, no JDBC.',
					},
				},
				{
					title: { es: 'Eventos de Kafka, no llamadas', en: 'Kafka events, not calls' },
					text: {
						es: 'Cada paso va a su ritmo: la lectura depende del cupo gratuito de Gemini. Por REST, un paso caído pararía a los demás. La clave es el código de la convocatoria, así que sus eventos llegan en orden.',
						en: 'Each step runs at its own pace: reading depends on Gemini’s free quota. Over REST, one step going down would stop the rest. The key is the call’s code, so its events arrive in order.',
					},
				},
				{
					title: { es: 'Outbox transaccional', en: 'Transactional outbox' },
					text: {
						es: 'Kafka y PostgreSQL no comparten transacción. El evento se escribe en la misma transacción que el dato y un relevo lo publica; quien consume descarta los repetidos. Se descartó Debezium.',
						en: 'Kafka and PostgreSQL don’t share a transaction. The event is written in the same transaction as the data and a relay publishes it; consumers drop duplicates. Debezium was ruled out.',
					},
				},
				{
					title: { es: 'Los avisos preguntan al encaje', en: 'Alerts ask the matcher' },
					text: {
						es: 'Una cuarta copia de las reglas sería otra cosa que mantener igual, y repartir los perfiles dejaría datos personales en dos servicios. Las suscripciones tienen un solo dueño.',
						en: 'A fourth copy of the rules would be one more thing to keep in sync, and sharing profiles would put personal data in two services. Subscriptions have a single owner.',
					},
				},
				{
					title: { es: 'Respuestas solo con citas', en: 'Answers only with quotes' },
					text: {
						es: 'Un modelo con los pasajes delante aún puede completar con lo habitual. Cada dato de la respuesta tiene que venir con su cita literal de las bases, y se comprueba que está ahí.',
						en: 'A model with the passages in front of it can still fill gaps with the usual. Every fact in an answer has to come with its literal quote from the call, and the quote is checked.',
					},
				},
				{
					title: { es: 'AWS para grabar y apagar', en: 'AWS to record, then tear down' },
					text: {
						es: 'Sin NAT ni balanceador y sin copias de la base de datos: el clúster se cobra por hora. Todo se borra con terraform destroy.',
						en: 'No NAT, no load balancer, no database backups: the cluster is billed by the hour. Everything goes with terraform destroy.',
					},
				},
			],
			facts: [
				{ value: '5', label: { es: 'servicios y una pasarela', en: 'services and a gateway' } },
				{ value: { es: '3.600', en: '3,600' }, label: { es: 'casos en la prueba de contrato', en: 'cases in the contract test' } },
				{ value: '10', label: { es: 'decisiones documentadas', en: 'documented decisions' } },
			],
		},
		web: {
			tag: { es: 'Arquitectura y cloud', en: 'Architecture & cloud' },
			hover: { es: 'Demo en AWS', en: 'AWS demo' },
			action: 'video',
			mark: 'K8s',
			image: 'plataforma',
			imagePos: 'left top',
			wide: true,
			first: true,
		},
	},
	{
		name: { es: 'Radar de subvenciones', en: 'Grants radar' },
		url: 'https://subvenciones.felixcorcoran.es',
		repo: 'https://github.com/felixcorcoran/subvenciones',
		summary: {
			es: 'Recoge cada mañana las ayudas nuevas de toda España, dice a cuáles puede optar cada negocio y le avisa por email.',
			en: 'Collects new Spanish grants every morning, shows which ones each business can apply for and sends email alerts.',
		},
		highlights: [
			{
				es: 'Gemini lee las bases; los avisos, en Spring Boot y Angular, se comprueban con 3.600 casos de prueba.',
				en: 'Gemini reads each call; the alerts, in Spring Boot and Angular, are checked against 3,600 test cases.',
			},
		],
		stack: ['Spring Boot', 'Angular', 'PostgreSQL', 'Gemini API'],
		// Sacado de subvenciones/README.md
		case: {
			learned: [{ es: 'Con IA, lo difícil no es que lea: es saber qué hacer cuando duda.', en: 'With AI, the hard part isn’t reading: it’s knowing what to do when it’s unsure.' }],
			problem: {
				es: 'Las ayudas para autónomos y empresas se publican cada día en el Sistema Nacional de Publicidad de Subvenciones (BDNS), con sus bases en PDF. Saber si una encaja con un negocio concreto obliga a leer cada convocatoria: zona, sector, forma jurídica, plantilla, plazos.',
				en: 'Grants for self-employed people and companies are published every day in Spain’s national grants database (BDNS), each with its terms in a PDF. Knowing whether one fits a given business means reading every call: region, sector, legal form, headcount, deadlines.',
			},
			built: {
				es: 'Un radar que cada mañana recoge las convocatorias nuevas de toda España, lee sus bases con IA y, con un formulario, dice a cuáles puede optar tu negocio y por qué. Las deja en «Puedes pedirla», «Revisa» o «No encaja», siempre con sus motivos, y avisa por email de las que van llegando.',
				en: 'A radar that collects every new call in Spain each morning, reads its terms with AI and, through a short form, tells you which ones your business can apply for and why. It sorts them into “You can apply”, “Check” or “Doesn’t fit”, always with the reasons, and emails you the new ones.',
			},
			flow: [
				{ name: { es: 'Recoger', en: 'Collect' }, text: { es: 'La API pública de la BDNS, cada mañana.', en: 'The BDNS public API, every morning.' } },
				{ name: { es: 'Leer', en: 'Read' }, text: { es: 'Gemini saca de las bases lo que importa.', en: 'Gemini pulls what matters from the terms.' } },
				{ name: { es: 'Encajar', en: 'Match' }, text: { es: 'Perfil contra convocatoria, con motivos.', en: 'Profile against call, with reasons.' } },
				{ name: { es: 'Avisar', en: 'Alert' }, text: { es: 'Email con las nuevas que encajan.', en: 'Email with new calls that fit.' } },
			],
			decisions: [
				{
					title: { es: 'Solo lo que dice el documento', en: 'Only what the document says' },
					text: {
						es: 'Lo que las bases no dicen se queda como «no consta», y la respuesta de la IA se valida antes de guardarse. Si un dato no se puede saber, la ayuda va a «Revisa», nunca a «Puedes pedirla».',
						en: 'Whatever the terms don’t say stays as “not stated”, and the AI’s answer is validated before it is saved. If something can’t be known, the grant goes to “Check”, never to “You can apply”.',
					},
				},
				{
					title: { es: 'Una fecha dudosa no cierra nada', en: 'A doubtful date closes nothing' },
					text: {
						es: 'Manda la fecha de cierre de la BDNS. La que saca la IA solo cuenta si la BDNS no da ninguna y el texto del plazo la nombra; si no, se aparta con su motivo.',
						en: 'The BDNS closing date wins. The one the AI reads only counts if the BDNS gives none and the deadline text names it; otherwise it is set aside with its reason.',
					},
				},
				{
					title: { es: 'Un fallo nunca borra datos', en: 'A failure never deletes data' },
					text: {
						es: 'Cada día vuelve a pedir la ficha de las guardadas y apunta lo que cambia. Si la ficha no llega o llega incompleta, la convocatoria se queda como estaba.',
						en: 'Every day it fetches the record of each saved call again and notes what changed. If the record doesn’t arrive or arrives incomplete, the call stays as it was.',
					},
				},
				{
					title: { es: 'Coste cero', en: 'Zero cost' },
					text: {
						es: 'La API de la BDNS es abierta. Gemini, en su nivel gratuito con una cadena de modelos: si uno agota su cupo se pasa al siguiente y lo pendiente sigue al día siguiente. GitHub Actions y Vercel, en sus planes gratuitos.',
						en: 'The BDNS API is open. Gemini, on its free tier with a chain of models: when one runs out of quota the next takes over and the rest waits for tomorrow. GitHub Actions and Vercel, on their free plans.',
					},
				},
				{
					title: { es: 'Sin cuentas ni servidor', en: 'No accounts, no server' },
					text: {
						es: 'Las ayudas guardadas y los negocios con nombre viven en el navegador. Con un negocio, la portada descarga solo la lista de su comunidad.',
						en: 'Saved grants and named businesses live in the browser. With a business set, the home page downloads only its region’s list.',
					},
				},
				{
					title: { es: 'Se vigila solo', en: 'It watches itself' },
					text: {
						es: 'Cada día mira cómo fue la recogida y la lectura. Si algo falla abre un issue en GitHub, uno solo a la vez, y lo cierra cuando todo vuelve a estar en orden.',
						en: 'Every day it checks how collection and reading went. If something fails it opens a GitHub issue, only one at a time, and closes it once everything is back in order.',
					},
				},
			],
			facts: [
				{ value: { es: '3.600', en: '3,600' }, label: { es: 'casos de prueba en los avisos', en: 'test cases in the alerts' } },
				{ value: { es: '0 €', en: '€0' }, label: { es: 'de coste al mes', en: 'running cost a month' } },
				{ value: { es: '85-90 %', en: '85-90%' }, label: { es: 'menos descarga con un negocio', en: 'less download with a business set' } },
			],
		},
		web: {
			tag: { es: 'Datos abiertos e IA', en: 'Open data & AI' },
			hover: { es: 'Busca tus ayudas', en: 'Find your grants' },
			action: 'visit',
			mark: '€',
			image: 'subvenciones',
			imagePos: 'center',
			wide: true,
			first: true,
		},
	},
	{
		name: 'Inbox Agent',
		url: 'https://inbox.felixcorcoran.es/demo',
		// En el CV, «Ver la demo», cada idioma a su versión
		cvUrl: { es: 'https://inbox.felixcorcoran.es/demo', en: 'https://inbox.felixcorcoran.es/en/demo' },
		repo: 'https://github.com/felixcorcoran/inbox-agent',
		summary: {
			es: 'Recepción con IA para pequeños negocios: responde al momento y reserva; lo dudoso espera a una persona.',
			en: 'AI front desk for small businesses: it replies right away and books; anything it can’t check waits for a person.',
		},
		highlights: [
			{
				es: 'Varios negocios aislados con RLS en Postgres, citas que no pueden solaparse y demo pública sin registro.',
				en: 'Multi-tenant with Postgres row-level security, bookings that can’t overlap and a public demo with no sign-up.',
			},
		],
		stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Gemini API'],
		// Sacado de inbox-agent/README.md, docs/diseno.md y docs/decisiones/0001 a 0019
		// (la 0019 sustituye en parte a la 0006: el asistente responde solo)
		case: {
			problem: {
				es: 'Un negocio pequeño (una peluquería, un estudio de uñas, una empresa de reformas) responde todo el día a las mismas preguntas: precios, horario, «¿tenéis algo el jueves por la tarde?». Contesta tarde porque está trabajando, y el cliente se va a otro sitio. Pero un chatbot que responde solo tampoco le sirve: un precio equivocado o dos citas a la misma hora cuestan más que una respuesta lenta.',
				en: 'A small business (a hair salon, a nail studio, a renovation company) answers the same questions all day: prices, opening hours, “anything free on Thursday afternoon?”. It replies late because it’s busy working, and the customer goes elsewhere. But a chatbot that answers on its own doesn’t work either: a wrong price or two bookings at the same time cost more than a slow reply.',
			},
			built: {
				es: 'Una recepción con IA. El cliente escribe desde un chat en la web del negocio y el asistente le responde al momento con los datos del propio negocio (servicios, precios, horario, huecos libres y notas). Si quiere cita, le ofrece dos o tres horas libres y la reserva cuando el cliente elige una. Lo que no puede comprobar no se envía: una respuesta con un precio o una hora que no sale de esos datos, o una segunda cita en la misma conversación, espera en la bandeja a alguien del equipo. Si el negocio lo prefiere, puede revisar cada respuesta antes de enviarla, con la nota de la que sale cada dato y los pasos que siguió el asistente. Varios negocios en la misma aplicación, con equipo e invitaciones, y una demo pública que crea una peluquería de prueba para cada visitante. La interfaz está en español e inglés, y el asistente contesta en el idioma del cliente aunque los datos del negocio estén en otro. Tiene también un plan Pro con Stripe en modo de prueba, que solo se activa cuando llega el aviso firmado de Stripe.',
				en: 'An AI front desk. The customer writes from a chat widget on the business’s website and the assistant replies right away using the business’s own facts (services, prices, opening hours, free slots and notes). If they want an appointment, it offers two or three free times and books the one the customer chooses. What it can’t check isn’t sent: a reply with a price or a time that doesn’t come from those facts, or a second booking in the same conversation, waits in the inbox for someone on the team. If the business prefers, it can review every reply before it goes out, with the note behind each fact and the steps the assistant took. Several businesses in one app, with teams and invitations, and a public demo that creates a sandbox salon for each visitor. The interface is in Spanish and English, and the assistant replies in the customer’s language even when the business’s data is in another. There is also a Pro plan with Stripe in test mode, which only turns on when Stripe’s signed notice arrives.',
			},
			flow: [
				{ name: { es: 'Chat', en: 'Chat' }, text: { es: 'El cliente escribe desde la web.', en: 'The customer writes from the website.' } },
				{ name: { es: 'Agente', en: 'Agent' }, text: { es: 'Consulta servicios, huecos y notas.', en: 'Checks services, slots and notes.' } },
				{ name: { es: 'Comprobación', en: 'Checks' }, text: { es: 'Cada precio y cada cita, contrastados.', en: 'Every price and quote, verified.' } },
				{ name: { es: 'Envío', en: 'Sending' }, text: { es: 'Sale al momento; lo dudoso espera a una persona.', en: 'Goes out at once; anything doubtful waits for a person.' } },
			],
			decisions: [
				{
					title: { es: 'Responde solo; los límites, en el código', en: 'It replies on its own; the limits live in code' },
					text: {
						es: 'Al principio una persona aprobaba cada respuesta. Al probarlo de punta a punta, quien preguntaba a las once de la noche esperaba hasta la mañana, que es justo lo que el negocio quería evitar. Ahora responde al momento, pero las herramientas siguen solo leyendo: envía y reserva el mismo paso que usaría una persona, que lo vuelve a comprobar todo. Lo que no sale de los datos espera a alguien del equipo, y cada negocio puede elegir revisarlo todo.',
						en: 'At first a person approved every reply. Testing it end to end, someone asking at eleven at night waited until the morning, which is exactly what the business wanted to avoid. Now it replies right away, but the tools still only read: sending and booking go through the same step a person would use, which checks everything again. Anything that doesn’t come from the facts waits for someone on the team, and each business can choose to review everything.',
					},
				},
				{
					title: { es: 'Solo se reserva la hora que elige el cliente', en: 'Only the time the customer chooses gets booked' },
					text: {
						es: 'Antes, aprobar una propuesta reservaba aunque el cliente aún no hubiera dicho que sí. Ahora el asistente ofrece dos o tres horas y solo adjunta la cita cuando el cliente elige una: «¿se puede más tarde?» no es un sí. Lo comprueban evaluaciones de varios turnos.',
						en: 'Before, approving a proposal booked it even if the customer hadn’t said yes yet. Now the assistant offers two or three times and only attaches the booking once the customer picks one: “anything later?” isn’t a yes. Multi-turn evals check it.',
					},
				},
				{
					title: { es: 'Citas solapadas imposibles', en: 'Overlapping bookings are impossible' },
					text: {
						es: 'Al enviar, el hueco se vuelve a comprobar dentro de la misma transacción, y una restricción de exclusión de Postgres es la última defensa: dos citas de la misma persona a la vez no caben en la base de datos.',
						en: 'On sending, the slot is checked again inside the same transaction, and a Postgres exclusion constraint is the last line of defence: two bookings for the same person at once don’t fit in the database.',
					},
				},
				{
					title: { es: 'Cada negocio, aislado en la base de datos', en: 'Each business, isolated in the database' },
					text: {
						es: 'Todas las tablas con datos de un negocio llevan seguridad a nivel de fila (RLS) y claves compuestas, para que una fila no pueda apuntar a la de otro negocio ni por error. Las pruebas lo comprueban en todas las tablas y rutas.',
						en: 'Every table holding a business’s data has row-level security (RLS) and composite keys, so a row can’t point at another business’s, even by mistake. Tests check it on every table and route.',
					},
				},
				{
					title: { es: 'Sin framework de agentes', en: 'No agent framework' },
					text: {
						es: 'El bucle es código propio: como mucho cinco rondas de herramientas y 30 segundos. El modelo va detrás de un puerto con la API compatible con OpenAI: hoy Gemini, mañana Claude u OpenAI sin tocar el resto.',
						en: 'The loop is plain code: at most five rounds of tools and 30 seconds. The model sits behind a port using the OpenAI-compatible API: Gemini today, Claude or OpenAI tomorrow without touching the rest.',
					},
				},
				{
					title: { es: 'Postgres como cola, sin servidor encendido', en: 'Postgres as the queue, no always-on server' },
					text: {
						es: 'El trabajo en segundo plano es una tabla que se reclama con SKIP LOCKED. Se vacía después de cada petición y con una GitHub Action cada 10 minutos, así que basta con funciones de Vercel.',
						en: 'Background work is a table claimed with SKIP LOCKED. It’s drained after each request and by a GitHub Action every 10 minutes, so Vercel functions are enough.',
					},
				},
				{
					title: { es: 'Coste casi cero y acotado', en: 'Near-zero, bounded cost' },
					text: {
						es: 'Todo funciona con planes gratuitos y sin tarjeta. La única clave de pago, la de Gemini en la demo, tiene un tope de 300 respuestas al día en total; si se acaba un cupo, la función se para con un aviso claro. Cada respuesta gasta alrededor de un 25 % menos de tokens que en la primera versión, con las mismas evaluaciones en verde.',
						en: 'Everything runs on free tiers with no card. The one paid key, the demo’s Gemini key, is capped at 300 replies a day in total; if a quota runs out, the feature stops with a clear message. Each reply uses about 25% fewer tokens than in the first version, with the same evals passing.',
					},
				},
			],
			facts: [
				{ value: '19', label: { es: 'decisiones documentadas', en: 'documented decisions' } },
				{ value: '18', label: { es: 'escenarios para evaluar al agente', en: 'scenarios to evaluate the agent' } },
				{ value: '3', label: { es: 'herramientas, todas de solo lectura', en: 'tools, all read-only' } },
			],
			learned: [
				{
					es: 'Un agente se gana la confianza por lo que no puede hacer: esos límites van en el código, no en el prompt.',
					en: 'An agent earns trust through what it can’t do: those limits live in code, not in the prompt.',
				},
				{
					es: 'Aprobar cada mensaje parecía lo seguro, pero el valor estaba en contestar al momento.',
					en: 'Approving every message felt safe, but the value was in replying right away.',
				},
			],
		},
		web: {
			tag: { es: 'Agentes de IA', en: 'AI agents' },
			hover: { es: 'Pruébalo sin registro', en: 'Try it, no sign-up' },
			action: 'explore',
			url: { es: 'https://inbox.felixcorcoran.es/demo', en: 'https://inbox.felixcorcoran.es/en/demo' },
			mark: '@',
			image: 'inbox',
		},
	},
	{
		name: 'plazos',
		url: 'https://felixcorcoran.github.io/plazos/',
		repo: 'https://github.com/felixcorcoran/plazos',
		summary: {
			es: 'Librería abierta que calcula cuándo vence un plazo legal en España y explica cada día con su fuente oficial.',
			en: 'Open-source library that works out when a Spanish legal deadline runs out and explains each day, citing its source.',
		},
		highlights: [
			{
				es: 'En npm y PyPI: TypeScript y Python con las mismas pruebas, calendarios del BOE y fiestas de 785 municipios.',
				en: 'On npm and PyPI: TypeScript and Python passing the same tests, BOE calendars and 785 towns’ local holidays.',
			},
		],
		stack: ['TypeScript', 'Python', 'GitHub Actions', 'npm · PyPI'],
		// Sacado de plazos/README.md, docs/diseno.md y docs/decisiones/0001 a 0010
		case: {
			problem: {
				es: '«Diez días hábiles» parece fácil de contar y no lo es. Se saltan sábados, domingos y festivos, pero ¿cuáles? Los nacionales, los de la comunidad y los del municipio; si el interesado vive en un sitio y el órgano está en otro, los de los dos. Un mes se cuenta de fecha a fecha, salvo que el mes de vencimiento no tenga ese día, y en un juzgado agosto no cuenta. Gestorías y despachos lo hacen a mano o con hojas de cálculo, y las librerías de festivos dicen qué días son festivos, pero no calculan plazos.',
				en: '“Ten business days” looks easy to count and isn’t. Saturdays, Sundays and holidays are skipped, but which holidays? National, regional and local ones; if the person lives in one place and the authority sits in another, both. A month runs date to date, unless the final month has no such day, and in court August doesn’t count. Agencies and law firms do it by hand or in spreadsheets, and holiday libraries say which days are holidays but don’t work out deadlines.',
			},
			built: {
				es: 'Una librería para TypeScript y Python, sin dependencias, que aplica las reglas de la Ley 39/2015 (administrativo) y de la Ley de Enjuiciamiento Civil: días hábiles y naturales, meses y años, varios territorios a la vez, islas de Canarias, municipios y registro electrónico. Lleva dentro los calendarios oficiales de 2024 a 2027, sacados del BOE y revisados día a día, y las fiestas locales de los 785 municipios de Andalucía, leídas del BOJA. Cada resultado explica qué días ha contado y cuáles ha saltado, con el artículo o la referencia del BOE, igual palabra por palabra en los dos lenguajes. Tiene además un comando para la terminal y una calculadora web que comparte el cálculo con un enlace y lo añade al calendario.',
				en: 'A library for TypeScript and Python, with no dependencies, that applies the rules of Ley 39/2015 (administrative) and the Civil Procedure Act: business and calendar days, months and years, several territories at once, Canary islands, municipalities and electronic filing. It ships the official calendars for 2024 to 2027, taken from the BOE and checked day by day, and the local holidays of all 785 municipalities in Andalucía, read from the regional bulletin (BOJA). Every result explains which days it counted and which it skipped, citing the article or the BOE reference, word for word the same in both languages. There is also a command-line tool and a web calculator that shares a result as a link and adds it to your calendar.',
			},
			flow: [
				{ name: 'BOE', text: { es: 'La resolución anual de días inhábiles.', en: 'The yearly resolution of non-working days.' } },
				{ name: { es: 'Lector', en: 'Reader' }, text: { es: 'La convierte en datos y propone un PR.', en: 'Turns it into data and opens a PR.' } },
				{ name: { es: 'Revisión', en: 'Review' }, text: { es: 'Una persona la contrasta con el BOE.', en: 'A person checks it against the BOE.' } },
				{ name: { es: 'Cálculo', en: 'Calculation' }, text: { es: 'El vencimiento, con cada día explicado.', en: 'The due date, with every day explained.' } },
			],
			decisions: [
				{
					title: { es: 'Los datos salen del BOE y nunca se suponen', en: 'The data comes from the BOE and is never assumed' },
					text: {
						es: 'Cada día inhábil guarda la referencia de la resolución de la que sale. Si se pide un año sin calendario publicado, la librería da un error claro: calcular como si no hubiera festivos daría una fecha equivocada que nadie notaría.',
						en: 'Every non-working day keeps the reference of the resolution it comes from. Asking for a year with no published calendar is a clear error: counting as if there were no holidays would give a wrong date nobody would notice.',
					},
				},
				{
					title: { es: 'Dos lenguajes, una batería de pruebas', en: 'Two languages, one test suite' },
					text: {
						es: 'TypeScript y Python leen los mismos casos en JSON: plazos contados a mano, errores, explicaciones completas y la salida del comando. Un caso nuevo se escribe una vez y prueba las dos implementaciones.',
						en: 'TypeScript and Python read the same JSON cases: deadlines counted by hand, errors, full explanations and the command’s output. A new case is written once and tests both implementations.',
					},
				},
				{
					title: { es: 'Sin régimen por defecto', en: 'No default regime' },
					text: {
						es: 'Administrativo o procesal civil hay que decirlo siempre. Un valor por defecto haría que un plazo judicial contara agosto sin que nadie se diera cuenta.',
						en: 'Administrative or civil procedure must always be stated. A default would let a court deadline count August without anyone noticing.',
					},
				},
				{
					title: { es: 'Fechas sin hora ni zona', en: 'Dates without time or zone' },
					text: {
						es: 'Las fechas son texto «AAAA-MM-DD» convertido a número de día, sin hora ni zona horaria: el mismo plazo da lo mismo en cualquier zona horaria y en los dos lenguajes.',
						en: 'Dates are “YYYY-MM-DD” text turned into day numbers, with no time or time zone: the same deadline gives the same answer in any time zone and in both languages.',
					},
				},
				{
					title: { es: 'Una Action propone, una persona revisa', en: 'An Action proposes, a person reviews' },
					text: {
						es: 'Cada otoño, una GitHub Action busca en la API del BOE el calendario del año siguiente, lo convierte en datos y abre un pull request con una tabla para revisarlo. Publicar también es automático, desde una release, con procedencia firmada en npm y publicación de confianza en PyPI.',
						en: 'Every autumn, a GitHub Action looks up next year’s calendar in the BOE’s API, turns it into data and opens a pull request with a table to review it. Publishing is automated too, from a release, with signed provenance on npm and trusted publishing on PyPI.',
					},
				},
			],
			facts: [
				{ value: '4', label: { es: 'años de calendarios del BOE, revisados día a día', en: 'years of BOE calendars, checked day by day' } },
				{ value: '2', label: { es: 'lenguajes con las mismas pruebas', en: 'languages passing the same tests' } },
				{ value: '9', label: { es: 'decisiones documentadas', en: 'documented decisions' } },
			],
			learned: [
				{
					es: 'En una librería que otros usan, un error claro vale más que una respuesta que parece buena.',
					en: 'In a library other people use, a clear error is worth more than an answer that only looks right.',
				},
			],
		},
		web: {
			tag: { es: 'Librería de código abierto', en: 'Open-source library' },
			hover: { es: 'Prueba la calculadora', en: 'Try the calculator' },
			action: 'visit',
			url: { es: 'https://felixcorcoran.github.io/plazos/', en: 'https://felixcorcoran.github.io/plazos/?lang=en' },
			mark: '§',
			image: 'plazos',
		},
	},
	{
		name: 'Málaga en datos',
		url: 'https://malagaendatos.felixcorcoran.es',
		repo: 'https://github.com/felixcorcoran/malaga-en-datos',
		summary: {
			es: 'Guarda los datos abiertos de Málaga cada 5 minutos y explica las cuentas de más de 7.000 ayuntamientos de España.',
			en: 'Keeps Málaga’s open data every 5 minutes and explains the accounts of 7,000+ Spanish town councils.',
		},
		highlights: [
			{
				es: 'Carga las bases Access de Hacienda desde 2014, compara cada municipio con los de su tamaño y avisa por RSS.',
				en: 'Loads the Treasury’s Access files since 2014, compares each council with others its size, and alerts by RSS.',
			},
		],
		stack: ['Django', 'PostgreSQL', 'GitHub Actions', 'Vercel'],
		// Sacado de malaga-en-datos/README.md, docs/diseno.md y docs/decisiones/0001 a 0019
		case: {
			problem: {
				es: 'El Ayuntamiento de Málaga publica cuántas plazas libres quedan en cada aparcamiento y dónde está cada autobús, pero solo el dato de ahora: cada pocos minutos lo sobrescribe. Con eso no se puede saber a qué hora se llena un aparcamiento un sábado. Y las cuentas de los ayuntamientos existen, pero en bases de datos Access del Ministerio de Hacienda que casi nadie sabe abrir.',
				en: 'Málaga City Council publishes how many free spaces each car park has and where every bus is, but only the current figure: every few minutes it is overwritten. That can’t tell you when a car park fills up on a Saturday. And town councils’ accounts are public, but inside Access databases from the Treasury that hardly anyone can open.',
			},
			built: {
				es: 'Una web que guarda esos datos cada 5 minutos y los explica: ocupación de los aparcamientos con previsión para las próximas horas, autobuses de la EMT, bus metropolitano y Cercanías en tiempo real, y «Cerca de ti» con paradas, desfibriladores y wifi alrededor de cualquier punto. Además lee las cuentas de más de 7.000 ayuntamientos de España cada año desde 2014: cuánto gastó cada uno por habitante, en qué, cuánto de su presupuesto llegó a gastar y cómo se compara con los municipios de su tamaño en su comunidad. Todo se descarga en CSV y avisa por RSS de los datos nuevos.',
				en: 'A website that keeps that data every 5 minutes and explains it: car park occupancy with a forecast for the next hours, EMT buses, metropolitan buses and commuter trains in real time, and “Near you” with stops, defibrillators and wifi around any point. It also reads the accounts of 7,000+ Spanish town councils a year since 2014: how much each spent per person, on what, how much of its budget it actually spent and how it compares with councils of its size in its region. Everything downloads as CSV and new data is announced by RSS.',
			},
			flow: [
				{ name: { es: 'Fuentes', en: 'Sources' }, text: { es: 'Datos abiertos de Málaga, Hacienda, consorcios y Renfe.', en: 'Málaga open data, Treasury, transport consortia and Renfe.' } },
				{ name: 'GitHub Actions', text: { es: 'Recoge cada 5 minutos y carga cada año entero.', en: 'Collects every 5 minutes and loads each year whole.' } },
				{ name: 'PostgreSQL', text: { es: 'Guarda la historia; resume y poda lo que pesa.', en: 'Keeps the history; summarises and prunes the heavy parts.' } },
				{ name: 'Django', text: { es: 'Páginas, gráficas en SVG, CSV y RSS.', en: 'Pages, SVG charts, CSV and RSS.' } },
			],
			decisions: [
				{
					title: { es: 'Coste cero, sin servidor encendido', en: 'Zero cost, no server running' },
					text: {
						es: 'La recogida la hace una GitHub Action programada contra Postgres en Neon, y la web corre en Vercel. Celery y Docker se quedan para trabajar en local. Las lecturas son idempotentes y cada intento queda registrado.',
						en: 'Collection runs as a scheduled GitHub Action against Postgres on Neon, and the site runs on Vercel. Celery and Docker stay for local work. Readings are idempotent and every attempt is logged.',
					},
				},
				{
					title: { es: 'Caber en 0,5 GB', en: 'Fitting in 0.5 GB' },
					text: {
						es: 'Las posiciones de los autobuses se resumen por línea y hora y se borran a los 30 días. De las cuentas se guarda el desglose por políticas solo en Andalucía; para el resto de España, los totales. Todo el histórico nacional ocupa unos 45 MB.',
						en: 'Bus positions are summarised per line and hour and deleted after 30 days. Accounts keep the breakdown by policy only for Andalucía; the rest of Spain keeps totals. The whole national history takes about 45 MB.',
					},
				},
				{
					title: { es: 'Comparar con quien se parece', en: 'Comparing like with like' },
					text: {
						es: 'Lo «típico» es la mediana de los municipios del mismo tamaño en la misma comunidad: las competencias no se reparten igual en todas, y en el País Vasco o Navarra las diputaciones pagan lo que en otras paga el ayuntamiento.',
						en: '“Typical” is the median of councils of the same size in the same region: responsibilities aren’t shared the same way everywhere, and in the Basque Country or Navarre provincial councils pay for what elsewhere the town council does.',
					},
				},
				{
					title: { es: 'Una previsión que se explica y se comprueba', en: 'A forecast you can explain and check' },
					text: {
						es: 'Sin aprendizaje automático: lo habitual para ese día y hora más la diferencia de ahora, que se va apagando. Cada día se repite contra lo que pasó de verdad y la web enseña cuánto acierta.',
						en: 'No machine learning: the usual figure for that day and hour plus today’s difference, fading out. Every day it is replayed against what actually happened, and the site shows how often it’s right.',
					},
				},
				{
					title: { es: 'HTML del servidor, poco JavaScript', en: 'Server-rendered HTML, little JavaScript' },
					text: {
						es: 'Plantillas de Django y gráficas dibujadas en el servidor como SVG, que se ven aunque falle el JavaScript. El único script propio es el de los mapas.',
						en: 'Django templates and charts drawn on the server as SVG, which show even if JavaScript fails. The only script of its own is the one for maps.',
					},
				},
				{
					title: { es: 'Mapas nítidos y que se leen solos', en: 'Sharp maps that read at a glance' },
					text: {
						es: 'Fondo vectorial de OpenFreeMap con MapLibre dentro de Leaflet: gratis, sin clave y nítido en el móvil. Cada aparcamiento muestra sus plazas libres con un color, y las etiquetas que se tocan se separan solas.',
						en: 'An OpenFreeMap vector base map with MapLibre inside Leaflet: free, keyless and sharp on phones. Each car park shows its free spaces in colour, and touching labels move apart by themselves.',
					},
				},
			],
			facts: [
				{ value: { es: '7.000+', en: '7,000+' }, label: { es: 'ayuntamientos con sus cuentas cada año, desde 2014', en: 'town councils with their accounts each year, since 2014' } },
				{ value: '5 min', label: { es: 'entre cada recogida de datos', en: 'between data collections' } },
				{ value: '19', label: { es: 'decisiones documentadas', en: 'documented decisions' } },
			],
			learned: [
				{
					es: 'Los datos públicos rara vez son como dice su documentación: hay que medir antes de diseñar.',
					en: 'Public data rarely matches its documentation: measure before designing.',
				},
			],
		},
		web: {
			tag: { es: 'Datos abiertos', en: 'Open data' },
			hover: { es: 'Explora la web', en: 'Explore the site' },
			action: 'visit',
			mark: '€',
			image: 'malaga-datos',
		},
	},
	{
		name: { es: 'Lupa de contratos', en: 'Public contracts lens' },
		url: 'https://lupa.felixcorcoran.es',
		repo: 'https://github.com/felixcorcoran/lupa-contratos',
		summary: {
			es: 'Busca una empresa o un órgano y mira qué contratos públicos se han adjudicado y con cuántas ofertas.',
			en: 'Search a company or public body and see which public contracts were awarded, and with how many bids.',
		},
		highlights: [
			{
				es: 'ETL en Python de los ZIP de Hacienda a Parquet, consultado con DuckDB-WASM sin servidor.',
				en: 'Python ETL from Treasury ZIPs to Parquet, queried with DuckDB-WASM and no server.',
			},
		],
		stack: ['Python', 'DuckDB', 'TypeScript', 'GitHub Actions'],
		// Sacado de lupa-contratos/README.md
		case: {
			problem: {
				es: 'Todos los contratos que adjudica el sector público en España se publican, pero en ficheros ATOM con formato CODICE dentro de ZIP mensuales, con cada expediente repetido una vez por cada cambio de estado y la misma empresa escrita de cinco maneras. Preguntar algo tan simple como «¿qué le ha adjudicado este ayuntamiento a esta empresa, y compitió alguien más?» exige procesar todo eso.',
				en: 'Every contract the Spanish public sector awards is published, but as ATOM files in CODICE format inside monthly ZIPs, with each record repeated once per status change and the same company spelled five ways. Asking something as simple as “what has this council awarded to this company, and did anyone else bid?” means processing all of that.',
			},
			built: {
				es: 'Una web pública para responder a esa pregunta. Buscas una empresa por nombre o CIF, un órgano o palabras del objeto del contrato, y ves cuánto se le ha adjudicado, quién se lo adjudica, con qué procedimiento y cuántas ofertas hubo y la baja sobre el presupuesto. Cada órgano muestra a quién adjudica y qué parte se lleva su primer proveedor, cada ficha dibuja la red de empresas y órganos con los que comparte mercado y tiene su canal RSS, y la portada señala dónde más se adjudica con una sola oferta. Una página de método explica qué incluye, qué no y cómo leer cada cifra. En español y en inglés.',
				en: 'A public website to answer that question. You search a company by name or tax ID, a public body or words from the contract subject, and see how much was awarded, who awarded it, by which procedure and how many bids there were and the discount on the budget. Each public body shows who it awards to and what share its top supplier takes, each page draws the network of companies and bodies it shares a market with and has its own RSS feed, and the home page points to where single-bid awards are most common. A method page explains what is included, what isn’t and how to read each figure. In Spanish and English.',
			},
			flow: [
				{ name: { es: 'Hacienda', en: 'Treasury' }, text: { es: 'Tres fuentes en ATOM/CODICE: Plataforma, autonómicas y menores.', en: 'Three ATOM/CODICE feeds: national, regional and minor contracts.' } },
				{ name: 'GitHub Actions', text: { es: 'Cada noche baja lo nuevo y lo procesa.', en: 'Every night it fetches what’s new and processes it.' } },
				{ name: 'Parquet', text: { es: 'Última versión de cada expediente, empresas por NIF.', en: 'Latest version of each record, companies by tax ID.' } },
				{ name: 'DuckDB-WASM', text: { es: 'SQL en el navegador de quien busca.', en: 'SQL in the visitor’s browser.' } },
			],
			decisions: [
				{
					title: { es: 'Sin servidor ni base de datos', en: 'No server, no database' },
					text: {
						es: 'Los datos cambian una vez al día y son públicos. DuckDB compilado a WebAssembly consulta los Parquet en el navegador, desde una página estática. Como baja cada fichero entero, las adjudicaciones van en 128 cubos por empresa y 128 por órgano, y la búsqueda usa un índice de palabras que apunta a trozos de 100 filas: cada ficha o búsqueda baja solo lo suyo. Coste cero y nada que se caiga.',
						en: 'The data changes once a day and is public. DuckDB compiled to WebAssembly queries the Parquet files in the browser, from a static page. Since it downloads each file whole, awards are split into 128 buckets by company and 128 by public body, and search uses a word index pointing to 100-row chunks: each page or search fetches only what it needs. Zero cost and nothing to go down.',
					},
				},
				{
					title: { es: 'Una empresa, muchos nombres', en: 'One company, many names' },
					text: {
						es: 'Se agrupa por NIF normalizado, no por nombre. Se muestra el nombre que más se repite y, si hay variantes, la ficha lo dice.',
						en: 'Grouped by normalised tax ID, not by name. The most frequent name is shown and, if there are variants, the page says so.',
					},
				},
				{
					title: { es: 'Solo lo que dice el expediente', en: 'Only what the record says' },
					text: {
						es: 'Los importes son los que publica cada órgano: si hay un error de origen, se ve. Lo que falta queda vacío, los códigos se traducen con las listas oficiales y las fechas imposibles no entran en los gráficos.',
						en: 'Amounts are as each body publishes them: a source error stays visible. Missing fields stay empty, codes are decoded with the official lists and impossible dates stay out of the charts.',
					},
				},
				{
					title: { es: 'Una señal, no una acusación', en: 'A signal, not an accusation' },
					text: {
						es: '«Una sola oferta» tiene motivos legítimos. La web lo dice donde aparece la cifra y lo explica en el método.',
						en: '“Single bid” has legitimate reasons. The site says so wherever the figure appears and explains it in the method page.',
					},
				},
				{
					title: { es: 'Lo que escribes, nunca en el SQL', en: 'What you type never goes into the SQL' },
					text: {
						es: 'Cada búsqueda va como parámetro de una consulta preparada, y los enlaces que vienen de los datos solo se pintan si son https.',
						en: 'Every search goes in as a parameter of a prepared statement, and links coming from the data are only rendered if they are https.',
					},
				},
				{
					title: { es: 'Un ZIP a medias no rompe nada', en: 'A half-downloaded ZIP breaks nothing' },
					text: {
						es: 'El ETL lee las cabeceras del ZIP en orden y el XML con iterparse, en memoria constante: procesa todo lo completo de una descarga cortada.',
						en: 'The ETL reads the ZIP headers in order and the XML with iterparse, in constant memory: it processes everything complete in a cut-off download.',
					},
				},
			],
			facts: [
				{ value: '0 €', label: { es: 'de servidor: GitHub Actions y el navegador', en: 'on servers: GitHub Actions and the browser' } },
				{ value: '11', label: { es: 'nombres distintos para un solo NIF, en parte de un mes de datos', en: 'different names for a single tax ID, in part of one month of data' } },
			],
			learned: [
				{
					es: 'Sumar sin mirar cómo se publica engaña: en un acuerdo marco con varias empresas, cada una lleva el importe total. Con parte de un mes de datos, contar cada importe una vez por expediente y lote bajó el total de 20.070 a 12.524 millones.',
					en: 'Summing without checking how data is published misleads: in a framework agreement with several companies, each one carries the full amount. On part of a month of data, counting each amount once per record and lot cut the total from 20,070 to 12,524 million.',
				},
			],
		},
		web: {
			tag: { es: 'Datos abiertos', en: 'Open data' },
			hover: { es: 'Busca una empresa', en: 'Search a company' },
			action: 'explore',
			mark: '⌕',
			image: 'lupa',
		},
	},
	{
		name: { es: 'Diagnóstico web', en: 'Website check' },
		cv: false,
		url: 'https://diagnostico.felixcorcoran.es',
		repo: 'https://github.com/felixcorcoran/diagnostico',
		summary: {
			es: 'Herramienta pública: escribes una web y dice qué se encuentra un cliente, solo con hechos comprobables.',
			en: 'Public tool: type a website and it shows what a customer finds, using only verifiable facts.',
		},
		highlights: [
			{
				es: 'Funciones serverless con protección SSRF; revisa enlaces, contacto, Google y vista previa.',
				en: 'Serverless functions with SSRF protection; checks links, contact, Google and link previews.',
			},
		],
		stack: ['Astro SSR', 'Node.js', 'TypeScript', 'Vercel'],
		// Sacado de diagnostico/README.md
		case: {
			learned: [{ es: 'Decir solo lo comprobable da más confianza que decirlo todo.', en: 'Saying only what can be checked builds more trust than saying everything.' }],
			problem: {
				es: 'Quien llega a la web de un negocio decide rápido: si el teléfono no se puede pulsar, si no hay forma de contactar o si la vista previa al compartir sale vacía, se va. El dueño casi nunca lo ve desde fuera.',
				en: 'Someone landing on a business’s website decides fast: if the phone can’t be tapped, there’s no way to get in touch or the link preview comes out blank, they leave. The owner rarely sees it from the outside.',
			},
			built: {
				es: 'Una herramienta pública: escribes la dirección de una web y visita la portada como lo haría una persona. Mira si responde y si el HTTPS es válido, si el teléfono se puede pulsar en el móvil, si hay contacto, si los enlaces funcionan, la vista previa al compartir, un copyright antiguo o un enlace de reservas roto. Cada resultado dice el hecho que encontró y por qué importa. En español e inglés, con modo claro y oscuro.',
				en: 'A public tool: you type a website’s address and it visits the home page the way a person would. It checks whether it responds and HTTPS is valid, whether the phone can be tapped on mobile, whether there is a contact route, whether links work, the link preview, an old copyright year or a broken booking link. Each result states the fact it found and why it matters. In Spanish and English, with light and dark mode.',
			},
			decisions: [
				{
					title: { es: '«¿Cómo sé esto?»', en: '“How do I know this?”' },
					text: {
						es: 'Cada frase tiene que responder a esa pregunta. Lo que no se puede saber desde fuera no se dice, y una señal que no esté definida con sus textos no se enseña.',
						en: 'Every sentence has to answer that question. What can’t be known from the outside isn’t said, and a signal without its defined texts isn’t shown.',
					},
				},
				{
					title: { es: 'Nadie la usa contra redes internas', en: 'No one can aim it at internal networks' },
					text: {
						es: 'Solo pide direcciones públicas. La resolución DNS se comprueba en cada conexión y en cada redirección, contra IPs privadas, IPv6, puertos y nombres internos (SSRF).',
						en: 'It only requests public addresses. DNS resolution is checked on every connection and every redirect, against private IPs, IPv6, ports and internal names (SSRF).',
					},
				},
				{
					title: { es: 'Límites y nada guardado', en: 'Limits, and nothing stored' },
					text: {
						es: 'Un máximo de peticiones por IP y caché de 10 minutos en memoria. La dirección que se escribe no se guarda ni sale en los logs.',
						en: 'A cap on requests per IP and a 10-minute in-memory cache. The address you type is neither stored nor logged.',
					},
				},
				{
					title: { es: 'Funciona sin clave', en: 'Works without a key' },
					text: {
						es: 'La velocidad en móvil sale de PageSpeed Insights si hay clave de API. Sin ella, el resto funciona igual.',
						en: 'Mobile speed comes from PageSpeed Insights when there is an API key. Without it, everything else works the same.',
					},
				},
			],
		},
		web: {
			tag: { es: 'Herramienta pública', en: 'Public tool' },
			hover: { es: 'Prueba tu web', en: 'Test your website' },
			action: 'visit',
			url: { es: 'https://diagnostico.felixcorcoran.es', en: 'https://diagnostico.felixcorcoran.es/en' },
			mark: '✓',
			image: 'diagnostico',
		},
	},
	{
		name: 'Spain Trading Cards',
		cv: false,
		status: { es: 'En desarrollo', en: 'In progress' },
		summary: {
			es: 'Tienda Shopify de cartas coleccionables diseñada desde cero, con secciones Liquid a medida.',
			en: 'Shopify store for collectible cards designed from scratch, with custom Liquid sections.',
		},
		highlights: [
			{
				es: 'Alta de productos desde Telegram: Gemini interpreta, n8n orquesta y la API de Shopify publica.',
				en: 'Product onboarding from Telegram: Gemini parses, n8n orchestrates, the Shopify API publishes.',
			},
		],
		stack: ['Shopify Liquid', 'GraphQL', 'n8n', 'Gemini API', 'Telegram'],
		// El mismo caso que cuenta felixcorcoran.es (src/components/Case.astro en
		// felixcorcoran-landing), aquí con la parte técnica. La tienda aún no es
		// pública: el caso es lo único que se enlaza
		case: {
			problem: {
				es: 'Un negocio de cartas coleccionables dando el salto a su propia tienda online. Muchos productos, y en cada uno la misma información que ordenar: entender qué es, clasificarlo y estructurarlo antes de que entre en la tienda.',
				en: 'A trading card business making the leap to its own online store. Lots of products, and in every one the same information to sort out: work out what it is, classify it and structure it before it goes into the store.',
			},
			built: {
				es: 'La tienda en Shopify, diseñada desde cero con secciones Liquid a medida. Y un alta de productos que empieza en el móvil: un mensaje por Telegram, Gemini lo interpreta y escribe la ficha, n8n orquesta los pasos y la API de Shopify crea el producto.',
				en: 'The Shopify store, designed from scratch with custom Liquid sections. And product onboarding that starts on the phone: a Telegram message, Gemini parses it and writes the listing, n8n orchestrates the steps and the Shopify API creates the product.',
			},
			flow: [
				{ name: 'Telegram', text: { es: 'Un mensaje desde el móvil.', en: 'A message from the phone.' } },
				{ name: 'Gemini', text: { es: 'Lo entiende y lo escribe.', en: 'Understands it and writes it up.' } },
				{ name: 'n8n', text: { es: 'Orquesta los pasos.', en: 'Orchestrates the steps.' } },
				{ name: 'Shopify', text: { es: 'El producto, creado en la tienda.', en: 'The product, created in the store.' } },
			],
			decisions: [
				{
					title: { es: 'No todo necesitaba automatizarse', en: 'Not everything needed automating' },
					text: {
						es: 'Lo repetitivo lo hace el sistema: clasifica, genera el título y la descripción, añade las etiquetas y crea el producto.',
						en: 'The system does the repetitive part: it classifies, writes the title and description, adds the tags and creates the product.',
					},
				},
				{
					title: { es: 'Lo que necesita criterio, lo revisa él', en: 'What needs judgement, he reviews' },
					text: {
						es: 'Las fotos, el precio y todo lo que necesita criterio humano se quedan en manos del dueño de la tienda.',
						en: 'The photos, the price and anything that needs human judgement stay with the store owner.',
					},
				},
				{
					title: { es: 'Empezar donde ya está', en: 'Start where he already is' },
					text: {
						es: 'Dar de alta un producto ya no empieza delante del ordenador: empieza con un mensaje desde el móvil.',
						en: 'Adding a product no longer starts at the computer: it starts with a message from the phone.',
					},
				},
			],
			learned: [{ es: 'Automatizar más no siempre significa automatizar mejor.', en: 'Automating more doesn’t always mean automating better.' }],
		},
		web: {
			tag: { es: 'Automatización e IA', en: 'Automation & AI' },
			hover: { es: 'Del móvil a la tienda', en: 'From phone to store' },
			short: {
				es: 'Tienda Shopify de cartas con altas desde el móvil.',
				en: 'Shopify card store with products added by phone.',
			},
			mark: 'TCG',
			image: 'stc',
			client: true,
			wide: true,
		},
	},
	{
		name: { es: 'Radar comercial', en: 'Lead radar' },
		// Fuera del CV desde Inbox Agent: con siete no cabe en una página, y este es
		// el único sin enlace ni repositorio público. Sigue en Mis trabajos
		cv: false,
		status: { es: 'Uso interno', en: 'Internal tool' },
		summary: {
			es: 'Busca cada día negocios locales con un fallo comprobable y prepara a quién contactar.',
			en: 'Finds local businesses with a verifiable issue every day and prepares who to contact.',
		},
		highlights: [
			{
				es: 'El código comprueba los hechos; Gemini solo los interpreta. Cuotas de API bajo control.',
				en: 'Code checks the facts; Gemini only interprets them. API quotas kept under control.',
			},
		],
		stack: ['Node.js', 'GitHub Actions', 'Places API', 'Gemini API'],
		// Repositorio privado: sin enlace. El caso, con lo que ya está publicado
		case: {
			learned: [{ es: 'La IA explica bien los hechos; encontrarlos es trabajo del código.', en: 'AI explains facts well; finding them is the code’s job.' }],
			problem: {
				es: 'Encontrar negocios locales a los que escribir con algo concreto que decirles: un fallo que se pueda comprobar en su web o en su ficha de Google, no una impresión.',
				en: 'Finding local businesses to write to with something concrete to say: an issue that can be verified on their website or their Google listing, not an impression.',
			},
			built: {
				es: 'Una herramienta de uso interno que cada día busca negocios locales con un fallo comprobable y prepara a quién contactar y por qué. Se ejecuta sola con GitHub Actions.',
				en: 'An internal tool that searches for local businesses with a verifiable issue every day and prepares who to contact and why. It runs on its own with GitHub Actions.',
			},
			flow: [
				{ name: 'Places API', text: { es: 'Negocios locales y su ficha.', en: 'Local businesses and their listing.' } },
				{ name: { es: 'Código', en: 'Code' }, text: { es: 'Comprueba los hechos.', en: 'Checks the facts.' } },
				{ name: 'Gemini', text: { es: 'Solo los interpreta.', en: 'Only interprets them.' } },
				{ name: { es: 'Lista', en: 'List' }, text: { es: 'A quién escribir y por qué.', en: 'Who to write to and why.' } },
			],
			decisions: [
				{
					title: { es: 'El código comprueba, la IA interpreta', en: 'Code checks, AI interprets' },
					text: {
						es: 'Los hechos los comprueba el código. Gemini solo los interpreta: nunca decide por su cuenta que algo está mal.',
						en: 'The code checks the facts. Gemini only interprets them: it never decides on its own that something is wrong.',
					},
				},
				{
					title: { es: 'Cuotas bajo control', en: 'Quotas under control' },
					text: {
						es: 'Las llamadas a Places y a Gemini se miden para no salirse de las cuotas de las APIs.',
						en: 'Calls to Places and Gemini are metered to stay within the APIs’ quotas.',
					},
				},
			],
		},
		web: { tag: { es: 'Automatización e IA', en: 'Automation & AI' }, mark: '◎', image: 'radar' },
	},
	{
		name: 'Kalo AI',
		url: 'https://kaloai.infinityfreeapp.com',
		// Fuera del CV para hacer sitio a plazos; sigue en la web
		cv: false,
		repo: 'https://github.com/felixcorcoran/kaloAI',
		summary: {
			es: 'Plataforma de nutrición con recetas generadas por IA según calorías, objetivos e intolerancias.',
			en: 'Nutrition platform with AI-generated recipes based on calories, goals and intolerances.',
		},
		highlights: [
			{
				es: 'Multi-rol (usuario, nutricionista y administración), plan semanal e inventario con lista de la compra.',
				en: 'Multi-role (user, nutritionist and admin), weekly plan and inventory with a shopping list.',
			},
		],
		stack: ['PHP (MVC)', 'MySQL', 'Gemini API', 'JavaScript'],
		// Sacado de kaloAI/README.md
		case: {
			learned: [{ es: 'Las limitaciones del hosting también son requisitos.', en: 'Hosting limits are requirements too.' }],
			problem: {
				es: 'Planificar comidas según calorías, objetivos e intolerancias lleva tiempo, y con alergias no basta con «casi»: una receta que incluya un alimento prohibido no sirve. Y quien acompaña a un paciente, el nutricionista, necesita ver cómo va sin entrar en su cuenta.',
				en: 'Planning meals around calories, goals and intolerances takes time, and with allergies “almost” isn’t enough: a recipe with a forbidden food is useless. And the person supporting a patient, the nutritionist, needs to see how it’s going without logging into their account.',
			},
			built: {
				es: 'Una plataforma de nutrición con tres roles: usuario, nutricionista y administración. Gemini genera recetas a partir del perfil, de lo ya planificado ese día y del inventario, y puede rellenar la semana en una sola llamada sin pasarse del objetivo de calorías. Plan por semanas, lo comido frente a lo planificado, lista de la compra en PDF o compartida con un enlace, y la despensa a partir de una foto del tique. Se instala como app en el móvil.',
				en: 'A nutrition platform with three roles: user, nutritionist and admin. Gemini generates recipes from the profile, what’s already planned that day and the inventory, and can fill the week in a single call without going over the calorie target. Week-by-week plans, what was eaten versus what was planned, a shopping list as a PDF or shared by link, and the pantry from a photo of the receipt. It installs as an app on the phone.',
			},
			decisions: [
				{
					title: { es: 'Las alergias, dos veces', en: 'Allergies, checked twice' },
					text: {
						es: 'Van en el prompt y, además, el servidor revisa la receta que devuelve la IA: si incluye un alimento prohibido, la descarta y pide otra.',
						en: 'They go in the prompt and the server also checks the recipe the AI returns: if it includes a forbidden food, it is discarded and another is requested.',
					},
				},
				{
					title: { es: 'Un hosting sin tareas programadas', en: 'A host with no scheduled jobs' },
					text: {
						es: 'InfinityFree no tiene cron y bloquea las peticiones que no vienen de un navegador. El resumen semanal por correo sale de las visitas: a partir del lunes, cada visita envía unos pocos cuando ya ha respondido.',
						en: 'InfinityFree has no cron and blocks requests that don’t come from a browser. The weekly email summary goes out from visits: from Monday on, each visit sends a few after it has already responded.',
					},
				},
				{
					title: { es: 'Migraciones desde la propia web', en: 'Migrations from the site itself' },
					text: {
						es: 'Como no se puede conectar a MySQL desde fuera, la web aplica las migraciones en la primera visita tras el despliegue. Cada una, una sola vez; si una falla, se registra y la web sigue funcionando.',
						en: 'Since MySQL can’t be reached from outside, the site applies migrations on the first visit after a deploy. Each one runs once; if one fails, it is logged and the site keeps working.',
					},
				},
				{
					title: { es: 'Datos personales fuera de la caché', en: 'Personal data kept out of the cache' },
					text: {
						es: 'El service worker solo guarda estilos, scripts e iconos, nunca páginas con datos personales. La foto del tique se reduce en el navegador y no se guarda.',
						en: 'The service worker only caches styles, scripts and icons, never pages with personal data. The receipt photo is shrunk in the browser and never stored.',
					},
				},
				{
					title: { es: 'Seguridad en un único punto', en: 'Security in a single place' },
					text: {
						es: 'Token CSRF en todo POST, comprobado en un solo sitio; las acciones que cambian datos, solo por POST; y cada consulta filtrada por el usuario dueño de los datos.',
						en: 'A CSRF token on every POST, checked in one place; actions that change data only via POST; and every query filtered by the user who owns the data.',
					},
				},
			],
			facts: [
				{ value: '3', label: { es: 'roles con su propio panel', en: 'roles with their own panel' } },
				{ value: 'PHP 8', label: { es: 'sin framework, con PHPUnit', en: 'no framework, with PHPUnit' } },
			],
		},
		web: {
			tag: { es: 'Full Stack e IA', en: 'Full Stack & AI' },
			hover: { es: 'Plataforma IA', en: 'AI Platform' },
			action: 'explore',
			url: { es: 'https://kaloai.infinityfreeapp.com/?i=1', en: 'https://kaloai.infinityfreeapp.com/?i=1' },
			mark: 'AI',
			image: 'kalo',
		},
	},
	{
		name: 'felixcorcoran.es',
		// Ni en la web ni en el CV
		cv: false,
		url: 'https://felixcorcoran.es',
		repo: 'https://github.com/felixcorcoran/felixcorcoran-landing',
		summary: {
			es: 'Web personal: narrativa guiada por el scroll y una escultura 3D con shaders propios.',
			en: 'Personal website: scroll-driven storytelling and a 3D sculpture with custom shaders.',
		},
		highlights: [
			{
				es: 'Bilingüe, con SEO técnico y datos estructurados; modo claro y oscuro.',
				en: 'Bilingual, with technical SEO and structured data; light and dark mode.',
			},
		],
		stack: ['Astro', 'GSAP', 'Three.js', 'GLSL'],
		// Sin `web`: la web de servicios no sale en el portfolio (el propio
		// portfolio ya enseña el frontend)
	},
	{
		name: 'Portfolio',
		url: 'https://dev.felixcorcoran.es',
		// El CV ya enlaza el portfolio en la cabecera: aquí se queda fuera del CV
		cv: false,
		repo: 'https://github.com/felixcorcoran/Portfolio',
		summary: {
			es: 'Portfolio bilingüe con animaciones y contacto serverless; genera este currículum.',
			en: 'Bilingual portfolio with animations and serverless contact; it generates this resume.',
		},
		highlights: [
			{
				es: 'Arquitectura de islas para rendimiento y SEO; CV en PDF generado desde los datos.',
				en: 'Islands architecture for performance and SEO; PDF resume generated from data.',
			},
		],
		stack: ['Astro', 'Tailwind CSS', 'Resend', 'Vercel'],
		// Sin `web`: no se enseña a sí mismo en Mis trabajos
	},
];

export type SkillGroup = 'ai' | 'backend' | 'frontend' | 'integrations' | 'tools';

export const skills: { id: SkillGroup; label: Text; items: string[] }[] = [
	{
		id: 'ai',
		label: { es: 'IA, datos y automatización', en: 'AI, data & automation' },
		items: ['n8n', 'OpenAI API', 'Claude API', 'Gemini API', 'DuckDB', 'Power BI', 'Pentaho (ETL)', 'JSON', 'REST'],
	},
	{ id: 'backend', label: { es: 'Backend', en: 'Backend' }, items: ['Java', 'Spring Boot', 'Kafka', 'Python', 'Django', 'FastAPI', 'Celery', 'Node.js', 'PHP', 'Laravel', 'PostgreSQL', 'Redis', 'MySQL'] },
	{
		id: 'frontend',
		label: { es: 'Frontend', en: 'Frontend' },
		items: ['TypeScript', 'JavaScript', 'Angular', 'React', 'Next.js', 'Astro', 'Tailwind CSS', 'Three.js', 'GSAP', 'Leaflet', 'Vite', 'HTML', 'CSS/Sass'],
	},
	{
		id: 'integrations',
		label: { es: 'Integraciones', en: 'Integrations' },
		items: ['Shopify (Liquid, GraphQL)', 'Stripe', 'Telegram Bot API', 'Google Places API', 'Resend'],
	},
	{ id: 'tools', label: { es: 'Herramientas', en: 'Tools' }, items: ['Git', 'GitHub Actions', 'Docker', 'Kubernetes', 'AWS', 'Terraform', 'OpenTelemetry', 'Grafana', 'Vercel'] },
];

/**
 * Van en el CV (palabras clave para los ATS) pero no en el Stack de la web:
 * lo obvio (HTML, JSON, REST…) o lo que ningún proyecto respalda, para que la
 * web enseñe solo lo que se ve en Mis trabajos
 */
export const cvOnly = ['JSON', 'REST', 'Vite', 'HTML', 'CSS/Sass', 'Power BI', 'Pentaho (ETL)'];

/** Lo que estoy aprendiendo: sale en el portfolio (New horizons), no en el CV */
export const learning = ['Supabase'];

export const education: {
	title: Text;
	center: string;
	period: Label;
	/** En la web, un título más corto (el CV usa `title`) */
	short?: Text;
	/** En la web, etiquetas bajo el título */
	tags?: Label[];
}[] = [
	// El grado, primero: es la titulación principal (y la del perfil)
	{
		title: {
			es: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
			en: 'Higher Technician in Web Application Development (DAW)',
		},
		center: 'IES Aguadulce',
		/** Terminado en marzo de 2026 */
		period: '2026',
	},
	{
		title: {
			es: 'Programación en Inteligencia Artificial y Big Data (150 h): Java, Python, Power BI y Pentaho',
			en: 'AI and Big Data Programming (150 h): Java, Python, Power BI and Pentaho',
		},
		center: 'Integra Conocimiento · Vodafone',
		// En la web, título corto y lo demás como etiquetas (en el CV, el título entero)
		short: { es: 'Programación en IA y Big Data', en: 'AI and Big Data Programming' },
		tags: ['Java', 'Python', 'Power BI', 'Pentaho', '150 h'],
		/** Curso IFCDGG, del 11 de noviembre al 23 de diciembre de 2026 */
		period: '2026',
	},
];

export const otherExperience: Text = {
	es: 'Atención al cliente: información turística, comercio, hostelería y reparto.',
	en: 'Customer-facing roles: tourist information, retail, hospitality and delivery.',
};

export const languages = [
	{ name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
	{ name: { es: 'Inglés', en: 'English' }, level: { es: 'Nativo', en: 'Native' } },
];

/**
 * Las direcciones /caso/<proyecto> (src/pages/caso/[caso].astro): una por cada
 * proyecto con caso y ficha web; <proyecto> es el nombre de su captura.
 */
export const casePaths = () =>
	projects.filter((p) => p.case && p.web?.image).map((p) => ({ params: { caso: p.web.image } }));
