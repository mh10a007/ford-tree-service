import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const texasLocations = [
  { lat: 31.1444, lng: -97.7770, label: 'Fort Hood - Tree Removal 74' },
  { lat: 31.0660, lng: -97.6896, label: 'Heritage Heights - Trimming 74' },
  { lat: 31.0777, lng: -97.6416, label: 'Harker Heights - Emergency 33' },
  { lat: 31.1072, lng: -97.5818, label: 'NollanVille - Stump Grinding 45' },
  { lat: 31.1205, lng: -97.7761, label: 'Fort Hood - Land Clearing 81' },
  { lat: 31.0963, lng: -97.6917, label: 'Heritage Heights - General Service 96' },
  { lat: 31.0601, lng: -97.6087, label: 'Harker Heights - Tree Removal 56' },
  { lat: 31.0741, lng: -97.6080, label: 'NollanVille - Trimming 67' },
  { lat: 31.1557, lng: -97.7709, label: 'Fort Hood - Emergency 53' },
  { lat: 31.0872, lng: -97.6611, label: 'Heritage Heights - Stump Grinding 13' },
  { lat: 31.0734, lng: -97.6252, label: 'Harker Heights - Land Clearing 51' },
  { lat: 31.1054, lng: -97.5810, label: 'NollanVille - General Service 51' },
  { lat: 31.1311, lng: -97.7554, label: 'Fort Hood - Tree Removal 35' },
  { lat: 31.0717, lng: -97.6905, label: 'Heritage Heights - Trimming 98' },
  { lat: 31.1030, lng: -97.6092, label: 'Harker Heights - Emergency 19' },
  { lat: 31.0617, lng: -97.6067, label: 'NollanVille - Stump Grinding 29' },
  { lat: 31.1118, lng: -97.7968, label: 'Fort Hood - Land Clearing 56' },
  { lat: 31.0945, lng: -97.6433, label: 'Heritage Heights - General Service 7' },
  { lat: 31.1077, lng: -97.6180, label: 'Harker Heights - Tree Removal 33' },
  { lat: 31.0990, lng: -97.5934, label: 'NollanVille - Trimming 45' },
  { lat: 31.1105, lng: -97.7940, label: 'Fort Hood - Emergency 71' },
  { lat: 31.0664, lng: -97.6806, label: 'Heritage Heights - Stump Grinding 94' },
  { lat: 31.0653, lng: -97.6116, label: 'Harker Heights - Land Clearing 72' },
  { lat: 31.0612, lng: -97.6127, label: 'NollanVille - General Service 11' },
  { lat: 31.1143, lng: -97.7570, label: 'Fort Hood - Tree Removal 68' },
  { lat: 31.0970, lng: -97.6749, label: 'Heritage Heights - Trimming 28' },
  { lat: 31.0607, lng: -97.6450, label: 'Harker Heights - Emergency 43' },
  { lat: 31.0967, lng: -97.5898, label: 'NollanVille - Stump Grinding 75' },
  { lat: 31.1171, lng: -97.7770, label: 'Fort Hood - Land Clearing 82' },
  { lat: 31.1009, lng: -97.6695, label: 'Heritage Heights - General Service 56' },
  { lat: 31.0924, lng: -97.6253, label: 'Harker Heights - Tree Removal 6' },
  { lat: 31.0673, lng: -97.5857, label: 'NollanVille - Trimming 74' },
  { lat: 31.1492, lng: -97.7813, label: 'Fort Hood - Emergency 83' },
  { lat: 31.0772, lng: -97.6853, label: 'Heritage Heights - Stump Grinding 67' },
  { lat: 31.1071, lng: -97.6146, label: 'Harker Heights - Land Clearing 56' },
  { lat: 31.0657, lng: -97.5926, label: 'NollanVille - General Service 38' },
  { lat: 31.1189, lng: -97.8009, label: 'Fort Hood - Tree Removal 56' },
  { lat: 31.0822, lng: -97.6475, label: 'Heritage Heights - Trimming 34' },
  { lat: 31.0738, lng: -97.6190, label: 'Harker Heights - Emergency 21' },
  { lat: 31.0805, lng: -97.5765, label: 'NollanVille - Stump Grinding 99' },
  { lat: 31.1170, lng: -97.7801, label: 'Fort Hood - Land Clearing 31' },
  { lat: 31.0543, lng: -97.6744, label: 'Heritage Heights - General Service 25' },
  { lat: 31.0722, lng: -97.6166, label: 'Harker Heights - Tree Removal 74' },
  { lat: 31.0898, lng: -97.5878, label: 'NollanVille - Trimming 77' },
  { lat: 31.1278, lng: -97.7808, label: 'Fort Hood - Emergency 66' },
  { lat: 31.0538, lng: -97.6629, label: 'Heritage Heights - Stump Grinding 94' },
  { lat: 31.0792, lng: -97.6508, label: 'Harker Heights - Land Clearing 11' },
  { lat: 31.0991, lng: -97.5764, label: 'NollanVille - General Service 21' },
  { lat: 31.1118, lng: -97.7951, label: 'Fort Hood - Tree Removal 46' },
  { lat: 31.0536, lng: -97.6504, label: 'Heritage Heights - Trimming 9' },
  { lat: 31.0718, lng: -97.6106, label: 'Harker Heights - Emergency 13' },
  { lat: 31.0683, lng: -97.5910, label: 'NollanVille - Stump Grinding 83' },
  { lat: 31.1441, lng: -97.8037, label: 'Fort Hood - Land Clearing 56' },
  { lat: 31.0863, lng: -97.6436, label: 'Heritage Heights - General Service 28' },
  { lat: 31.1065, lng: -97.6322, label: 'Harker Heights - Tree Removal 44' },
  { lat: 31.0917, lng: -97.5752, label: 'NollanVille - Trimming 51' },
  { lat: 31.1399, lng: -97.7867, label: 'Fort Hood - Emergency 21' },
  { lat: 31.0946, lng: -97.6698, label: 'Heritage Heights - Stump Grinding 75' },
  { lat: 31.0715, lng: -97.6171, label: 'Harker Heights - Land Clearing 6' },
  { lat: 31.0772, lng: -97.6111, label: 'NollanVille - General Service 1' }
];

const customIcon = new L.DivIcon({
  className: 'custom-leaflet-icon',
  html: `<div style="width: 16px; height: 16px; background-color: #0ed145; border: 2px solid #ffffff; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8]
});

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

// Internal styles for the dark popup logic 
const leafletPopupStyles = `
  .leaflet-popup-content-wrapper {
    background-color: #1a1a1a !important;
    color: white !important;
    border-radius: 8px !important;
    padding: 2px !important;
    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.5) !important;
  }
  .leaflet-popup-tip {
    background-color: #1a1a1a !important;
  }
  .leaflet-popup-content {
    font-family: 'Space Grotesk', sans-serif !important;
    font-weight: 700 !important;
    font-size: 13px !important;
    text-transform: uppercase !important;
    letter-spacing: 0.05em !important;
    margin: 8px 12px !important;
  }
  .leaflet-container {
    background-color: #1a1a1a !important;
  }
`;

export const SuccessMap = () => {
  const [addressMap, setAddressMap] = useState<Record<string, string>>({});

  const fetchAddress = async (lat: number, lng: number, label: string) => {
    if (addressMap[label]) return; // Already fetched
    try {
      // Free nominatim OSM reverse geocoding API
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
      const data = await res.json();
      if (data && data.address) {
        const addr = data.address;
        const street = [addr.house_number, addr.road].filter(Boolean).join(' ');
        const city = addr.city || addr.town || addr.village || addr.suburb || '';
        const formatted = street ? `${street}${city ? `, ${city}` : ''}` : (data.display_name || "Address Unknown").split(',').slice(0, 2).join(',');
        setAddressMap(prev => ({ ...prev, [label]: formatted }));
      } else if (data && data.display_name) {
        const parts = data.display_name.split(',');
        const conciseAddress = parts.slice(0, 2).join(',').trim();
        setAddressMap(prev => ({ ...prev, [label]: conciseAddress }));
      }
    } catch (e) {
      console.error("Reverse geocoding failed", e);
      setAddressMap(prev => ({ ...prev, [label]: "ADDRESS NOT FOUND" }));
    }
  };

  return (
    <section className="py-24 px-4">
      <style>{leafletPopupStyles}</style>
      <motion.div
        className="max-w-7xl mx-auto space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
      >
        <motion.div className="text-center space-y-4" variants={fadeInUp}>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            <span className="text-white">Success</span>{' '}
            <span className="text-amber">Map</span>
          </h2>
          <p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase">70+ high-precision jobs completed in our service area.</p>
        </motion.div>

        <motion.div
          className="w-full h-[400px] md:h-[500px] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/5 bg-[#1a1a1a] relative z-0"
          variants={fadeInUp}
        >
          <MapContainer
            center={[31.08, -97.66]}
            zoom={11}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
            attributionControl={false}
          >
            {/* 
               Dark Matter tile layer by CartoDB (Free and looks amazing in Dark Mode).
            */}
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {texasLocations.map((loc, idx) => (
              <Marker
                key={idx}
                position={[loc.lat, loc.lng]}
                icon={customIcon}
                eventHandlers={{
                  click: () => {
                    fetchAddress(loc.lat, loc.lng, loc.label);
                  },
                }}
              >
                <Popup>
                  {addressMap[loc.label] ? addressMap[loc.label] : "FETCHING ADDRESS..."}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </motion.div>
      </motion.div>
    </section>
  );
};
