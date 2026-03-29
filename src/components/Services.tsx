import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MoveHorizontal, ShieldCheck, Home, Sprout, Star, AlertTriangle, Lock, Layout, Palette, Footprints, Flower2, TrendingUp, Zap, Leaf, Eye, Recycle, Clock, Hammer, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ServiceFeatures } from './ServiceFeatures';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

export const servicesData = [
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
];

const ComparisonSlider = ({ before, after }: { before: string; after: string }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pos)));
  };

  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ minWidth: `${100 / (sliderPos / 100)}%` }} referrerPolicy="no-referrer" loading="lazy" />
      </div>
      <div className="absolute top-0 bottom-0" style={{ left: `${sliderPos}%` }}>
        <div className="absolute top-0 bottom-0 w-0.5 bg-amber -translate-x-1/2" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-amber flex items-center justify-center shadow-lg shadow-amber/30">
          <MoveHorizontal className="w-5 h-5 text-charcoal" />
        </div>
      </div>
      <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">Before</div>
      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">After</div>
    </div>
  );
};

export const Services = () => {
  return (
    <section id="services" className="py-24 px-4 max-w-7xl mx-auto space-y-12">
      <motion.div
        className="text-center space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
      >
        <motion.h2
          className="text-4xl md:text-6xl font-black uppercase tracking-tight"
          variants={fadeInUp}
        >
          <span className="text-white">Our</span>{' '}
          <span className="text-amber">Services</span>
        </motion.h2>
        <motion.p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase" variants={fadeInUp}>
          Proven results across every vertical of arboreal management.
        </motion.p>
      </motion.div>

      <div className="space-y-6">
        {servicesData.map((service, i) => (
          <motion.div
            key={i}
            id={service.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 0.86, 0.39, 0.96] }}
            className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/[0.15] p-6 md:p-10 flex flex-col md:flex-row gap-10 items-center"
          >
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold uppercase tracking-tight">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">{service.description}</p>
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {service.highlights.map((h, j) => (
                  <div key={j} className="flex items-center gap-1.5 bg-white/[0.05] border border-white/[0.1] rounded-full px-3 py-1">
                    <CheckCircle2 className="w-3 h-3 text-amber" aria-hidden="true" />
                    <span className="text-[11px] font-medium text-white/70">{h}</span>
                  </div>
                ))}
              </div>

              <Link
                to={`/services/${service.slug}`}
                className="text-amber font-bold uppercase text-sm tracking-widest flex items-center gap-2 group cursor-pointer hover:text-white transition-colors duration-200"
              >
                View Service Details
                <div className="w-8 h-[1px] bg-amber group-hover:w-12 transition-all duration-200" aria-hidden="true" />
              </Link>
            </div>

            <div className="w-full md:w-1/2">
              <ComparisonSlider before={service.before} after={service.after} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
