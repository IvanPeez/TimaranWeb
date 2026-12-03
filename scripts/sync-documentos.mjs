// Publica la documentación técnica de las esencias (FT, HDS, CA) en el Blob de
// Vercel y genera src/services/documentos.js, el índice que usa el catálogo.
//
// El original vive en OneDrive ("Documentacion Esencias Timaran"); este script
// lee la copia sincronizada en el PC. Estructura esperada:
//
//   Paquete N/NOMBRE HM|DM (código)/{FT|HDS|CA} código NOMBRE HM|DM.pdf
//
// Uso:
//   npm run docs:sync -- --dry-run   # solo empareja y escribe el reporte
//   npm run docs:sync                # además sube y regenera el índice
//
// Variables (.env):
//   BLOB_READ_WRITE_TOKEN  token del Blob (Vercel → Storage → el store → .env.local)
//   DOCS_DIR               carpeta de origen (por defecto, la de OneDrive)
//
// Solo sube lo que cambió: guarda el hash de cada PDF publicado en
// scripts/documentos-estado.json. El código del proveedor no se publica: los
// archivos se renombran a "ficha-tecnica-<esencia>.pdf", etc.

import process from 'node:process';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { perfumes } from '../src/services/esenciasBack.js';

const dryRun = process.argv.includes('--dry-run');
const root = new URL('../', import.meta.url);
const DOCS_DIR =
  process.env.DOCS_DIR ||
  path.join(os.homedir(), 'OneDrive - Distribuciones Timaran', 'Documentacion Esencias Timaran');

const TIPOS = {
  FT: { clave: 'ft', archivo: 'ficha-tecnica' },
  HDS: { clave: 'hds', archivo: 'hoja-de-seguridad' },
  CA: { clave: 'ca', archivo: 'certificado-de-analisis' },
};
// Sufijo final del nombre de carpeta → género del catálogo. Algunos ("GOLD
// WOMAN") pueden ser parte del nombre, así que primero se prueba sin quitarlo.
const SUFIJOS = { HM: 'Hombre', MEN: 'Hombre', DM: 'Mujer', WOMAN: 'Mujer', UNISEX: 'Unisex', HD: null, NEOPET: null, FINAL: null };

// Carpetas cuyo nombre no coincide con el del catálogo: nombre de la carpeta
// sin el código (como aparece en OneDrive) → id del producto.
const EQUIVALENCIAS = {
  'NEALE HM': 430, // NEALE MAN
  'EARTLY SOUL UNISEX': 669, // EARTHLY SOUL
  'MADAGASCAR TRESURE UNISEX': 510, // MADAGASCAN TREASURE
  'CANELA UNISEX': 714, // CANELA PICANTE (confirmado: es la misma esencia)
  'PASSION FRUIT DM': 221, // MARACUYA (insp. V.S Passion Fruit)
  'BHARARA ONIX HM': 515, // ONIX BRAVIU (insp. Bharara Onyx)
  'VERSATIL BEAUTI UNISEX': 677, // BEAUTIFUL VERSATILITY
};

const normalizar = (s = '') =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/\s+/g, ' ').trim();
// Clave de comparación: solo letras y números ("SILVER Y&C." = "SILVER Y&C").
const clave = (s) => normalizar(s).replace(/[^A-Z0-9]/g, '');
const slug = (s) => normalizar(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// --- 1. Leer carpetas ---------------------------------------------------------
const carpetas = [];
const noReconocidas = [];
for (const paquete of (await readdir(DOCS_DIR, { withFileTypes: true })).filter((d) => d.isDirectory())) {
  const dirPaquete = path.join(DOCS_DIR, paquete.name);
  for (const d of await readdir(dirPaquete, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    const m = d.name.match(/^(.+?)\s*\((\d+)\)\s*$/);
    if (!m) { noReconocidas.push(`${paquete.name}/${d.name}`); continue; }
    const completo = m[1].trim();
    const s = completo.match(/^(.+?)\s+(\S+)$/);
    const sufijo = s && s[2].toUpperCase() in SUFIJOS ? s[2].toUpperCase() : null;
    const dir = path.join(dirPaquete, d.name);
    const archivos = {};
    for (const f of await readdir(dir)) {
      const t = f.match(/^(FT|HDS|CA)\s/i);
      if (t && /\.pdf$/i.test(f)) archivos[t[1].toUpperCase()] = path.join(dir, f);
      else noReconocidas.push(`${paquete.name}/${d.name}/${f}`);
    }
    carpetas.push({
      ruta: `${paquete.name}/${d.name}`,
      completo,
      nombre: sufijo ? s[1] : completo,
      genero: sufijo ? SUFIJOS[sufijo] : null,
      archivos,
    });
  }
}

// --- 2. Emparejar con el catálogo --------------------------------------------
const porNombre = new Map();
for (const p of perfumes) {
  const k = clave(p.newName);
  if (!k) continue;
  if (!porNombre.has(k)) porNombre.set(k, []);
  porNombre.get(k).push(p);
}

const asignados = new Map(); // id -> carpeta
const sinProducto = [];
const ambiguas = [];
const duplicadas = [];
for (const c of carpetas) {
  const equivalente = Object.entries(EQUIVALENCIAS).find(([n]) => clave(n) === clave(c.completo));
  let candidatos = equivalente
    ? perfumes.filter((p) => p.id === equivalente[1])
    : porNombre.get(clave(c.completo)) || porNombre.get(clave(c.nombre)) || [];
  if (candidatos.length > 1 && c.genero) {
    const mismoGenero = candidatos.filter((p) => p.gender === c.genero);
    if (mismoGenero.length) candidatos = mismoGenero;
  }
  if (candidatos.length === 0) { sinProducto.push(c); continue; }
  if (candidatos.length > 1) { ambiguas.push(`${c.ruta} → ids ${candidatos.map((p) => p.id).join(', ')}`); continue; }
  const p = candidatos[0];
  if (asignados.has(p.id)) {
    // Dos carpetas para un producto (p. ej. "CASPER DM" y "CASPER NEOPET"):
    // gana la que tiene el género del producto, sin depender del orden de lectura.
    const previa = asignados.get(p.id);
    const gana = c.genero === p.gender && previa.genero !== p.gender ? c : previa;
    const pierde = gana === c ? previa : c;
    asignados.set(p.id, gana);
    duplicadas.push(`${pierde.ruta} se ignora; se usa ${gana.ruta} → id ${p.id}`);
    continue;
  }
  asignados.set(p.id, c);
}

const conCarpeta = new Set(asignados.keys());
const productosSinDocs = perfumes.filter(
  (p) => !conCarpeta.has(p.id) && ['Diseñador', 'Nicho'].includes(p.category)
);

// Sugerencia simple para las carpetas sin producto: nombres que se contienen.
const sugerir = (nombre) => {
  const n = clave(nombre);
  return perfumes
    .filter((p) => { const k = clave(p.newName); return k.length > 3 && (k.includes(n) || n.includes(k)); })
    .slice(0, 3)
    .map((p) => `${p.newName.trim()} (id ${p.id}, ${p.gender})`);
};

const lineas = [
  `Reporte de documentación — ${new Date().toISOString().slice(0, 10)}`,
  `Origen: ${DOCS_DIR}`,
  '',
  `Carpetas leídas: ${carpetas.length}`,
  `Emparejadas con un producto: ${asignados.size}`,
  `Documentos a publicar: ${[...asignados.values()].reduce((n, c) => n + Object.keys(c.archivos).length, 0)}`,
  '',
  `## Carpetas sin producto en el catálogo (${sinProducto.length})`,
  ...sinProducto.map((c) => { const s = sugerir(c.nombre); return `- ${c.ruta}${s.length ? `   ¿quizá? ${s.join(' | ')}` : ''}`; }),
  '',
  `## Carpetas con varios productos posibles (${ambiguas.length})`,
  ...ambiguas.map((l) => `- ${l}`),
  '',
  `## Dos carpetas para el mismo producto — resueltas por género (${duplicadas.length})`,
  ...duplicadas.map((l) => `- ${l}`),
  '',
  ...(() => {
    const distintos = [...asignados].filter(([id, c]) => c.genero && perfumes.find((p) => p.id === id).gender !== c.genero);
    return [
      `## Emparejadas con género distinto al del catálogo — revisar (${distintos.length})`,
      ...distintos.map(([id, c]) => { const p = perfumes.find((x) => x.id === id); return `- ${c.ruta} → ${p.newName.trim()} (id ${id}, ${p.gender})`; }),
      '',
    ];
  })(),
  `## Nombres de carpeta o archivo no reconocidos (${noReconocidas.length})`,
  ...noReconocidas.map((l) => `- ${l}`),
  '',
  `## Esencias (Diseñador/Nicho) sin documentación (${productosSinDocs.length})`,
  ...productosSinDocs.map((p) => `- ${p.newName.trim()} (id ${p.id}, ${p.gender})`),
];
await writeFile(new URL('documentos-reporte.txt', root), lineas.join('\n') + '\n');

console.log(`Carpetas: ${carpetas.length} · emparejadas: ${asignados.size} · sin producto: ${sinProducto.length} · ambiguas: ${ambiguas.length} · duplicadas: ${duplicadas.length}`);
console.log(`Esencias sin documentación: ${productosSinDocs.length}. Detalle en documentos-reporte.txt`);
if (dryRun) process.exit(0);

// --- 3. Subir al Blob ---------------------------------------------------------
if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error('Falta BLOB_READ_WRITE_TOKEN en .env (ver comentario al inicio del script).');
  process.exit(1);
}
const { put } = await import('@vercel/blob');

const estadoUrl = new URL('scripts/documentos-estado.json', root);
let estado = {};
try { estado = JSON.parse(await readFile(estadoUrl, 'utf8')); } catch { /* primera vez */ }

const indice = {};
const pendientes = [];
for (const [id, c] of [...asignados].sort((a, b) => a[0] - b[0])) {
  const base = slug(c.completo);
  indice[id] = {};
  for (const [sigla, ruta] of Object.entries(c.archivos)) {
    const { clave, archivo } = TIPOS[sigla];
    const pathname = `documentos/${base}/${archivo}-${slug(c.nombre)}.pdf`;
    pendientes.push({ id, clave, ruta, pathname });
  }
}

let subidos = 0;
let sinCambios = 0;
const errores = [];
const CONCURRENCIA = 6;
const cola = [...pendientes];
await Promise.all(Array.from({ length: CONCURRENCIA }, async () => {
  while (cola.length) {
    const { id, clave, ruta, pathname } = cola.shift();
    try {
      const buffer = await readFile(ruta); // OneDrive descarga el archivo si solo estaba en la nube
      if (!buffer.subarray(0, 5).equals(Buffer.from('%PDF-'))) throw new Error('no es un PDF');
      const hash = createHash('sha256').update(buffer).digest('hex');
      const previo = estado[pathname];
      if (previo?.hash === hash) {
        sinCambios++;
      } else {
        const blob = await put(pathname, buffer, {
          access: 'public',
          addRandomSuffix: false,
          allowOverwrite: true,
          contentType: 'application/pdf',
          cacheControlMaxAge: 86400,
        });
        estado[pathname] = { hash, url: blob.url, downloadUrl: blob.downloadUrl };
        subidos++;
        if (subidos % 50 === 0) console.log(`  subidos ${subidos}…`);
      }
      indice[id][clave] = estado[pathname].downloadUrl;
    } catch (error) {
      errores.push(`${pathname}: ${error.message}`);
    }
  }
}));

await writeFile(estadoUrl, JSON.stringify(estado, null, 2) + '\n');

// --- 4. Índice para la web ----------------------------------------------------
const cuerpo = Object.entries(indice)
  .filter(([, docs]) => Object.keys(docs).length)
  .map(([id, docs]) => `  ${id}: ${JSON.stringify(docs)},`)
  .join('\n');
await writeFile(
  new URL('src/services/documentos.js', root),
  `// GENERADO por scripts/sync-documentos.mjs — no editar a mano.\n` +
    `// Documentación técnica por id de producto: { ft, hds, ca } → URL de descarga.\n\n` +
    `export const documentos = {\n${cuerpo}\n};\n`
);

console.log(`Subidos: ${subidos} · sin cambios: ${sinCambios} · errores: ${errores.length}`);
if (errores.length) { console.error(errores.join('\n')); process.exitCode = 1; }
