import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Generate 50+ locations around Fort Hood (lat: 31.08, lng: -97.66)
const locations = [];
const labels = ['Tree Removal', 'Trimming', 'Emergency', 'Stump Grinding', 'Land Clearing', 'General Service'];
for (let i = 0; i < 60; i++) {
  const latOffset = (Math.random() - 0.5) * 0.2;
  const lngOffset = (Math.random() - 0.5) * 0.2;
  const lat = (31.08 + latOffset).toFixed(4);
  const lng = (-97.66 + lngOffset).toFixed(4);
  const label = labels[i % labels.length] + " " + Math.floor(Math.random() * 100);
  locations.push("  { lat: " + lat + ", lng: " + lng + ", label: '" + label + "' }");
}

const newLocationsStr = "const texasLocations = [\n" + locations.join(',\n') + "\n];";

const mapFile = path.join(__dirname, 'src', 'components', 'SuccessMap.tsx');
let mapContent = fs.readFileSync(mapFile, 'utf8');

mapContent = mapContent.replace(/const texasLocations = \[[\\s\\S]*?\];/, newLocationsStr);
mapContent = mapContent.replace(/center=\{\[32\.8, -97\.6\]\}/g, 'center={[31.08, -97.66]}');
mapContent = mapContent.replace(/zoom=\{9\}/g, 'zoom={11}');
fs.writeFileSync(mapFile, mapContent, 'utf8');

console.log('SuccessMap.tsx updated with 50+ addresses.');

const servicesFile = path.join(__dirname, 'src', 'components', 'Services.tsx');
let servicesContent = fs.readFileSync(servicesFile, 'utf8');

const newServices = `export const servicesData = [
  {
    slug: "tree-removal",
    title: "Tree Removal",
    carouselTitle: "Our Approach to Tree Removal",
    description: "Removal of variety of trees.",
    highlights: ["Safety focused", "Improves Curb Appeal", "Eliminates hazards"],
    image: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before2/800/600",
    after: "https://picsum.photos/seed/after2/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">EXPERT TREE REMOVAL – SAFE, PRECISE</p>
        <p>At Ford Tree Service, we specialize in professional tree removal for residential and commercial properties.</p>
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=500&fit=crop",
        title: "Thorough Assessment",
        text: "Before initiating any tree removal project, our certified arborists conduct a comprehensive assessment."
      }
    ]
  },
  {
    slug: "tree-trimming",
    title: "Tree Trimming",
    carouselTitle: "Our Approach to Tree Trimming",
    description: "Attention to Detail",
    highlights: ["Improves Health", "Safety focused", "Improves Curb Appeal"],
    image: "https://images.unsplash.com/photo-1598902108854-d6f02e9f3e95?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before1/800/600",
    after: "https://picsum.photos/seed/after1/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">TREE TRIMMING DONE RIGHT</p>
        <p>Our skilled team uses precise, professional techniques to improve tree health, balance growth.</p>
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1598902108854-d6f02e9f3e95?w=800&h=500&fit=crop",
        title: "Precision Techniques",
        text: "Using industry-leading tools and techniques, our skilled technicians perform precise tree trimming."
      }
    ]
  },
  {
    slug: "stump-removal",
    title: "Stump Removal",
    carouselTitle: "Our Approach to Stump Removal",
    description: "Removal and clean up",
    highlights: ["Below-grade grinding", "Eliminates hazards", "Promotes Growth"],
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before3/800/600",
    after: "https://picsum.photos/seed/after3/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">STUMP REMOVAL SERVICES</p>
        <p>We provide fast, efficient stump removal service that leaves your yard clean, safe, and ready to enjoy.</p>
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop",
        title: "Clean up & Restoration",
        text: "Once stump removal is complete, we meticulously clean up the work area."
      }
    ]
  },
  {
    slug: "land-clearing",
    title: "Land Clearing",
    carouselTitle: "Our Approach to Land Clearing",
    description: "No job to big, or to small",
    highlights: ["Fast and Efficient", "Eco-Friendly", "Improves Safety"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before4/800/600",
    after: "https://picsum.photos/seed/after4/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">LAND CLEARING – EFFICIENT AND FAST</p>
        <p>We clear clutter fast and prepare your land for future improvements or construction.</p>
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop",
        title: "Complete Clearing",
        text: "We can quickly and safely process large volumes of brush, debris, and trees."
      }
    ]
  },
  {
    slug: "emergency-service",
    title: "24/7 Emergency Tree Service",
    carouselTitle: "Emergency Situations",
    description: "For those job that just can't wait.",
    highlights: ["Rapid Response", "Complete Emergency", "Equipped"],
    image: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before5/800/600",
    after: "https://picsum.photos/seed/after5/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">EMERGENCY TREE SERVICES</p>
        <p>Whether it’s a fallen tree blocking your driveway, our team provides fast, reliable services.</p>
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=500&fit=crop",
        title: "Extreme Situations",
        text: "For extreme emergencies our team responds with urgency to mitigate hazards and restore safety."
      }
    ]
  },
  {
    slug: "fire-wood",
    title: "Fire Wood",
    carouselTitle: "Premium Fire Wood",
    description: "Quarter to a Cord, we have a variety of seasoned wood options.",
    highlights: ["Seasoned Wood", "Delivery Available", "High Quality"],
    image: "https://images.unsplash.com/photo-1582294474706-9ab500cbe908?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before6/800/600",
    after: "https://picsum.photos/seed/after6/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">HIGH QUALITY SEASONED FIRE WOOD</p>
        <p>Quarter to a Cord, we have a variety of seasoned wood options ready to keep you warm.</p>
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1582294474706-9ab500cbe908?w=800&h=500&fit=crop",
        title: "Delivery & Drop-off",
        text: "We prepare, stack, and can supply fire wood straight to your location."
      }
    ]
  }
];`;

servicesContent = servicesContent.replace(/export const servicesData = \[(.|\n)*?\];\n/, newServices + '\n');
fs.writeFileSync(servicesFile, servicesContent, 'utf8');

console.log('Services.tsx updated.');
