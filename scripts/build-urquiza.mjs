// node scripts/build-urquiza.mjs [callejero.geojson]. No network at build or visit time.
import { readFile, writeFile } from "node:fs/promises";

const source = "https://cdn.buenosaires.gob.ar/datosabiertos/datasets/jefatura-de-gabinete-de-ministros/calles/callejero.geojson";
const { features } = process.argv[2]
  ? JSON.parse(await readFile(process.argv[2], "utf8"))
  : await (await fetch(source)).json();

const bounds = { west: -58.49725, north: -34.56325, dx: 46000, dy: 55800, width: 526, height: 442 };
const project = ([lon, lat]) => [
  Math.round((lon - bounds.west) * bounds.dx),
  Math.round((bounds.north - lat) * bounds.dy),
];
const lines = { calles: [], avenidas: [] };
for (const { properties, geometry } of features) {
  if (geometry?.type !== "LineString") continue;
  const points = geometry.coordinates.map(project);
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  if (Math.max(...xs) < 0 || Math.min(...xs) > bounds.width || Math.max(...ys) < 0 || Math.min(...ys) > bounds.height) continue;
  const group = properties.nom_mapa?.startsWith("AV.") ? lines.avenidas : lines.calles;
  group.push("M" + points.map(p => p.join(" ")).join("L"));
}
if (!lines.calles.length || !lines.avenidas.length) throw Error("Falta el trazado de las calles.");
const data = { ...bounds, calles: lines.calles.join(""), avenidas: lines.avenidas.join("") };
await writeFile(new URL("../src/content/urquiza.ts", import.meta.url),
  "// Recorte del Callejero de Buenos Aires Data. Generado por scripts/build-urquiza.mjs.\nexport const plano = " +
  JSON.stringify(data, null, 2) + ";\n");
