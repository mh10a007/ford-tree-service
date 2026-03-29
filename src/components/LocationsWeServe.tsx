import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const servedLocations = [
  { lat: 31.1353, lng: -97.7797, label: "Fort Hood" },
  { lat: 31.0772, lng: -97.6681, label: "Heritage Heights" },
  { lat: 31.0835, lng: -97.6258, label: "Harker Heights" },
  { lat: 31.0824, lng: -97.5961, label: "NollanVille" },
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

export const LocationsWeServe = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-[20%] right-[10%] w-72 h-72 bg-amber/5 rounded-full blur-[100px]"
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[20%] left-[10%] w-80 h-80 bg-forest/5 rounded-full blur-[100px]"
          animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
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
            <span className="text-white">Locations We</span>{' '}
            <span className="text-amber">Serve</span>
          </h2>
          <p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase">Proudly serving Fort Worth and surrounding areas.</p>

          {/* Location pill list */}
          <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-4xl mx-auto">
            {["Fort Hood", "Heritage Heights", "Harker Heights", "NollanVille"].map((city) => (
              <span key={city} className="bg-[#0ed145]/10 border border-[#0ed145]/40 rounded-full px-3 py-1 text-xs font-bold text-[#0ed145]/90 hover:bg-[#0ed145]/20 hover:border-[#0ed145]/70 hover:text-[#0ed145] transition-all duration-200">
                {city}
              </span>
            ))}
          </div>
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
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {servedLocations.map((loc, idx) => (
              <Marker
                key={idx}
                position={[loc.lat, loc.lng]}
                icon={customIcon}
              >
                <Popup>{loc.label}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </motion.div>
      </motion.div>
    </section>
  );
};
