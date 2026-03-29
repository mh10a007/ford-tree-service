import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseLocations = [
  { lat: 31.1353, lng: -97.7797, name: 'Fort Hood' },
  { lat: 31.0772, lng: -97.6681, name: 'Heritage Heights' },
  { lat: 31.0835, lng: -97.6258, name: 'Harker Heights' },
  { lat: 31.0824, lng: -97.5961, name: 'NollanVille' },
];

const locations = [];
const labels = ['Tree Removal', 'Trimming', 'Emergency', 'Stump Grinding', 'Land Clearing', 'General Service'];

// Generate about 60 locations distributed around these zones
for (let i = 0; i < 60; i++) {
  const base = baseLocations[i % baseLocations.length];
  // Small variations around the base lat/lng
  const latOffset = (Math.random() - 0.5) * 0.05;
  const lngOffset = (Math.random() - 0.5) * 0.05;
  const lat = (base.lat + latOffset).toFixed(4);
  const lng = (base.lng + lngOffset).toFixed(4);
  const label = `${base.name} - ${labels[i % labels.length]} ${Math.floor(Math.random() * 100)}`;
  locations.push(`  { lat: ${lat}, lng: ${lng}, label: '${label}' }`);
}

const newLocationsStr = "const texasLocations = [\n" + locations.join(',\n') + "\n];";

const mapFile = path.join(__dirname, 'src', 'components', 'SuccessMap.tsx');
let mapContent = fs.readFileSync(mapFile, 'utf8');

mapContent = mapContent.replace(/const texasLocations = \[\s*[\s\S]*?\];/, newLocationsStr);
// Update the map center to average of Harker Heights / Killeen area
mapContent = mapContent.replace(/center=\{\[.*?\]\}/g, 'center={[31.08, -97.66]}');
mapContent = mapContent.replace(/zoom=\{.*?\}/g, 'zoom={11}');
fs.writeFileSync(mapFile, mapContent, 'utf8');

console.log('SuccessMap.tsx updated with 50+ addresses across Fort Hood, Heritage Heights, Harker Heights, and NollanVille.');
