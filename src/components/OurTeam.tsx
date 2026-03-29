import { motion } from 'framer-motion';
import { Facebook } from 'lucide-react';

const teamMembers = [
  {
    name: "George Ford",
    role: "Owner, Founder",
    experience: "30+ years Experience",
    avatar: "https://picsum.photos/seed/george/400/400",
    fb: "https://www.facebook.com/george.ford.12"
  },
  {
    name: "Alex Oleshko",
    role: "Partner",
    experience: "5+ years Experience",
    avatar: "https://picsum.photos/seed/alex/400/400",
    fb: "https://www.facebook.com/alex.oleshko.7"
  },
  {
    name: "Skyler Karcher",
    role: "Partner",
    experience: "5+ Years Experience",
    avatar: "https://picsum.photos/seed/skyler/400/400",
    fb: "https://www.facebook.com/KarcherS/"
  }
];

export function OurTeam() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 0.86, 0.39, 0.96]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  return (
    <section id="our-team" className="relative pt-20 pb-20 md:pt-28 md:pb-28 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 right-[10%] w-72 h-72 bg-amber/5 rounded-full blur-[120px]"
          animate={{
            x: [0, -100, 0],
            y: [0, 80, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 md:px-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Header */}
        <motion.div className="text-center mb-12 md:mb-16" variants={fadeInUp}>
          <motion.h2
            className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight"
            variants={fadeInUp}
          >
            <span className="text-white">Our</span>{' '}
            <span className="text-amber">Team</span>
          </motion.h2>
          <motion.p className="text-white/60 text-sm md:text-base tracking-[0.2em] font-bold uppercase mt-4">
            Meet the experts behind our success.
          </motion.p>
        </motion.div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/[0.15] p-8 text-center group flex flex-col items-center hover:border-amber/30 transition-all duration-300"
            >
              <div className="w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-amber/30 relative">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1 uppercase tracking-wider">{member.name}</h3>
              <p className="text-amber text-sm font-bold uppercase tracking-widest mb-3">{member.role}</p>
              <div className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
                <span className="text-xs text-white/70 font-medium">{member.experience}</span>
              </div>

              <a
                href={member.fb}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center gap-2 text-white/50 hover:text-amber transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Connect</span>
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
