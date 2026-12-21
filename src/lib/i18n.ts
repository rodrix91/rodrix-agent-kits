export type Lang = 'en' | 'es';
export const LANGS: Lang[] = ['en', 'es'];
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Build a base-aware, localized URL. path like '/kits/' */
export function url(path: string, lang: Lang = 'en') {
  const p = path.startsWith('/') ? path : '/' + path;
  return BASE + (lang === 'es' ? '/es' : '') + p;
}
/** Base-aware asset URL (no language prefix). */
export const asset = (p: string) => BASE + (p.startsWith('/') ? p : '/' + p);

export const t = {
  en: {
    nav: { kits: 'Kits', guides: 'Guides', pricing: 'Pricing', sponsors: 'Sponsors', about: 'About', changelog: 'Changelog' },
    skip: 'Skip to content', switchLang: 'Español', switchLangCode: 'es', theme: 'Toggle color theme', menu: 'Menu',
    cta: { browse: 'Browse free kits', club: 'Join Kit Club', soon: 'Coming soon · get notified', buy: 'Buy bundle', copy: 'Copy file', copied: 'Copied', download: 'Download', view: 'View kit' },
    hero: {
      eyebrow: 'Open library · EN / ES',
      title: ['Agent kits that', 'actually ship.'],
      sub: 'Tested rules, CLAUDE.md / AGENTS.md files, agent skills and n8n flows. Copy one in 10 seconds and stop re-explaining your stack to your AI.',
    },
    finder: { title: 'Kit finder', label: 'Describe what you are building', placeholder: 'e.g. a SaaS with Next.js and Supabase auth', go: 'Find kits', note: 'Runs in your browser with local keyword + synonym matching. No AI API, nothing is sent anywhere.', none: 'No close match yet. Try naming your tools (Next.js, Python, Godot, n8n…).', results: 'Best matches', error: 'Kit catalog unavailable. Please try again.' },
    how: { title: 'How it works', steps: [
      ['Pick a kit', 'Search by tool, stack or language. Every kit says exactly what it covers and how it was checked.'],
      ['Drop it in your repo', 'Copy the file to the path shown (e.g. .cursor/rules/ or AGENTS.md). No installs, no lock-in.'],
      ['Your agent levels up', 'Fewer deprecated APIs, fewer leaked keys, fewer "please use pnpm" reminders.'],
    ]},
    featured: 'Featured kits', allKits: 'See all kits',
    proof: { title: 'Built in public, honestly', items: [
      ['Every kit is real', 'Open the file and read it before you use it. Free kits are complete, not teasers.'],
      ['Checked, not hyped', 'Each kit lists how it was verified: which docs, which versions.'],
      ['Bilingual from day one', 'English and Spanish, written by a data science manager who uses these daily.'],
    ], note: 'We just launched, so there are no testimonials yet. We will not invent any.' },
    library: { title: 'Kit library', sub: 'Search every kit. Filter by tool, category and language.', search: 'Search kits', all: 'All', tool: 'Tool', category: 'Category', language: 'Language', tier: 'Access', free: 'Free', paid: 'Bundle', count: (n: number) => `${n} kit${n === 1 ? '' : 's'}`, empty: 'No kits match. Clear a filter or request a kit via the newsletter.' },
    kit: { inside: "What's inside", file: 'File preview', install: 'Install path', tested: 'How it was checked', updated: 'Added', related: 'Related kits', freeLabel: 'Free · MIT', paidLabel: 'Bundle preview', paidNote: 'This preview is usable on its own. The full bundle adds the files listed above.', back: 'All kits' },
    news: { title: 'One useful kit, every week.', sub: 'New kits, changelog and agent-workflow notes. No spam, unsubscribe anytime.', email: 'Email address', submit: 'Subscribe', soon: 'Newsletter opens soon. Follow on X for launch.', ok: 'Check your inbox to confirm.', sent: 'Opened Buttondown in a new tab. Confirm there, then check your inbox.', privacy: 'Handled by Buttondown. We only use your email for this newsletter; unsubscribe from any issue.', alt: 'Or subscribe on Buttondown', also: 'Also:', pending: 'Request submitted, but the provider has not confirmed signup. Please check your inbox.', err: 'Something went wrong. Try again later.' },
    footer: { tagline: 'Tested AI agent kits for builders.', product: 'Product', company: 'Company', legal: 'Legal', privacy: 'Privacy', terms: 'Terms', rss: 'RSS', made: 'Static site · no tracking cookies' },
    palette: { open: 'Search or jump to a page', placeholder: 'Search kits or jump to a page…', empty: 'No matches', pages: 'Pages', kits: 'Kits', hint: 'Press Escape to close' },
    compare: { add: 'Compare', added: 'In compare', open: 'Compare selected kits', clear: 'Clear', max: 'You can compare up to 3 kits.', need: 'Select 2 or 3 kits to compare.', title: 'Compare kits', tool: 'Tool', price: 'Price', category: 'Category', languages: 'Languages', tier: 'Access', inside: "What's inside", openKit: 'Open kit' },
    quick: { view: 'Quick view', close: 'Close', openFull: 'Open kit page' },
    lead: { kicker: 'Talk to us', title: 'Questions, kit requests or feedback.', sub: 'We only use this to answer you about Rodrix Agent Kits. No mailing list is added unless you also subscribe above.', name: 'Name (optional)', email: 'Email', interest: 'Kit or topic (optional)', message: 'Message', consent: 'I agree that Rodrix Agent Kits stores this message and my email (encrypted) to reply. I can ask for deletion anytime.', submit: 'Send', ok: 'Received. We will reply by email. Nothing is published.', err: 'Could not send. Email us instead, or try again.', required: 'Please enter a valid email and agree to the privacy note.' },
    share: { copy: 'Copy link', copied: 'Link copied' },
  },
  es: {
    nav: { kits: 'Kits', guides: 'Guías', pricing: 'Precios', sponsors: 'Patrocinio', about: 'Nosotros', changelog: 'Novedades' },
    skip: 'Saltar al contenido', switchLang: 'English', switchLangCode: 'en', theme: 'Cambiar tema de color', menu: 'Menú',
    cta: { browse: 'Ver kits gratis', club: 'Unirme al Kit Club', soon: 'Muy pronto · avísame', buy: 'Comprar bundle', copy: 'Copiar archivo', copied: 'Copiado', download: 'Descargar', view: 'Ver kit' },
    hero: {
      eyebrow: 'Biblioteca abierta · EN / ES',
      title: ['Kits para agentes', 'que sí funcionan.'],
      sub: 'Reglas probadas, archivos CLAUDE.md / AGENTS.md, skills para agentes y flujos n8n. Cópialos en 10 segundos y deja de explicarle tu stack a tu IA.',
    },
    finder: { title: 'Buscador de kits', label: 'Describe lo que estás construyendo', placeholder: 'ej. un SaaS con Next.js y auth de Supabase', go: 'Buscar kits', note: 'Funciona en tu navegador con coincidencia local de palabras y sinónimos. Sin API de IA, no se envía nada.', none: 'Aún no hay coincidencias. Prueba nombrando tus herramientas (Next.js, Python, Godot, n8n…).', results: 'Mejores coincidencias', error: 'No se pudo cargar el catálogo de kits. Inténtalo de nuevo.' },
    how: { title: 'Cómo funciona', steps: [
      ['Elige un kit', 'Busca por herramienta, stack o idioma. Cada kit dice qué cubre y cómo se verificó.'],
      ['Ponlo en tu repo', 'Copia el archivo a la ruta indicada (ej. .cursor/rules/ o AGENTS.md). Sin instalar nada.'],
      ['Tu agente mejora', 'Menos APIs obsoletas, menos claves filtradas, menos "usa pnpm, por favor".'],
    ]},
    featured: 'Kits destacados', allKits: 'Ver todos los kits',
    proof: { title: 'Construido en público, con honestidad', items: [
      ['Cada kit es real', 'Abre el archivo y léelo antes de usarlo. Los kits gratis están completos.'],
      ['Verificado, no inflado', 'Cada kit indica cómo se comprobó: qué docs y qué versiones.'],
      ['Bilingüe desde el día uno', 'Inglés y español, escrito por un gerente de ciencia de datos que los usa a diario.'],
    ], note: 'Acabamos de lanzar, así que aún no hay testimonios. No vamos a inventarlos.' },
    library: { title: 'Biblioteca de kits', sub: 'Busca entre todos los kits. Filtra por herramienta, categoría e idioma.', search: 'Buscar kits', all: 'Todos', tool: 'Herramienta', category: 'Categoría', language: 'Idioma', tier: 'Acceso', free: 'Gratis', paid: 'Bundle', count: (n: number) => `${n} kit${n === 1 ? '' : 's'}`, empty: 'Ningún kit coincide. Quita un filtro o pide un kit en el newsletter.' },
    kit: { inside: 'Qué incluye', file: 'Vista previa del archivo', install: 'Ruta de instalación', tested: 'Cómo se verificó', updated: 'Agregado', related: 'Kits relacionados', freeLabel: 'Gratis · MIT', paidLabel: 'Vista previa del bundle', paidNote: 'Esta vista previa ya sirve por sí sola. El bundle completo agrega los archivos de arriba.', back: 'Todos los kits' },
    news: { title: 'Un kit útil, cada semana.', sub: 'Kits nuevos, novedades y notas sobre flujos con agentes. Sin spam, date de baja cuando quieras.', email: 'Correo electrónico', submit: 'Suscribirme', soon: 'El newsletter abre pronto. Síguenos en X para el lanzamiento.', ok: 'Revisa tu correo para confirmar.', sent: 'Abrimos Buttondown en una pestaña nueva. Confirma allí y revisa tu correo.', privacy: 'Lo gestiona Buttondown. Solo usamos tu correo para este newsletter; date de baja desde cualquier envío.', alt: 'O suscríbete en Buttondown', also: 'También:', pending: 'Solicitud enviada, pero el proveedor no confirmó la suscripción. Revisa tu correo.', err: 'Algo salió mal. Inténtalo más tarde.' },
    footer: { tagline: 'Kits probados para agentes de IA.', product: 'Producto', company: 'Empresa', legal: 'Legal', privacy: 'Privacidad', terms: 'Términos', rss: 'RSS', made: 'Sitio estático · sin cookies de rastreo' },
    palette: { open: 'Buscar o ir a una página', placeholder: 'Busca kits o salta a una página…', empty: 'Sin coincidencias', pages: 'Páginas', kits: 'Kits', hint: 'Pulsa Escape para cerrar' },
    compare: { add: 'Comparar', added: 'En la comparativa', open: 'Comparar kits seleccionados', clear: 'Limpiar', max: 'Puedes comparar hasta 3 kits.', need: 'Elige 2 o 3 kits para comparar.', title: 'Comparar kits', tool: 'Herramienta', price: 'Precio', category: 'Categoría', languages: 'Idiomas', tier: 'Acceso', inside: 'Qué incluye', openKit: 'Abrir kit' },
    quick: { view: 'Vista rápida', close: 'Cerrar', openFull: 'Abrir ficha del kit' },
    lead: { kicker: 'Escríbenos', title: 'Preguntas, pedidos de kits o comentarios.', sub: 'Solo lo usamos para responderte sobre Rodrix Agent Kits. No te apuntamos al newsletter salvo que te suscribas arriba.', name: 'Nombre (opcional)', email: 'Correo', interest: 'Kit o tema (opcional)', message: 'Mensaje', consent: 'Acepto que Rodrix Agent Kits guarde este mensaje y mi correo (cifrado) para responder. Puedo pedir el borrado cuando quiera.', submit: 'Enviar', ok: 'Recibido. Te responderemos por correo. No se publica nada.', err: 'No se pudo enviar. Escríbenos por correo o inténtalo de nuevo.', required: 'Introduce un correo válido y acepta la nota de privacidad.' },
    share: { copy: 'Copiar enlace', copied: 'Enlace copiado' },
  },
} as const;
