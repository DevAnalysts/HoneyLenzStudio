import { motion } from 'motion/react';
import { Camera, Heart, Briefcase, Cake, Sparkles, Package, Globe, Users, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data';
import { Service } from '../types';

interface ServicesBarProps {
  onSelectService: (serviceId: string) => void;
}

export default function ServicesBar({ onSelectService }: ServicesBarProps) {
  // Map icon strings to Lucide icon components
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Camera':
        return <Camera className="w-6 h-6 text-amber-500" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-rose-500" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-blue-500" />;
      case 'Cake':
        return <Cake className="w-6 h-6 text-amber-500" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-purple-500" />;
      case 'Package':
        return <Package className="w-6 h-6 text-indigo-500" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-teal-500" />;
      case 'Users':
        return <Users className="w-6 h-6 text-rose-500" />;
      default:
        return <Camera className="w-6 h-6 text-amber-500" />;
    }
  };

  return (
    <div className="py-20 bg-white dark:bg-zinc-900 transition-colors duration-300" id="services-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            OUR BRAND SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            We Specialise in Capturing Moments
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Professional high-end, commercial-grade equipment coupled with rich lighting theory to immortalize your events, weddings, fashion shoots, or product lists.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="services-grid-list">
          {SERVICES_DATA.map((service: Service, idx: number) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="group flex flex-col bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-900 overflow-hidden shadow-sm hover:shadow-xl hover:border-amber-500/20 transition-all duration-300"
              id={`service-card-${service.id}`}
            >
              {/* Photo Banner with Icon Overlay */}
              <div className="h-44 relative overflow-hidden shrink-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 p-2 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md rounded-xl border border-zinc-200/50 dark:border-zinc-800 shadow-md">
                  {renderIcon(service.icon)}
                </div>
              </div>

              {/* Core Descriptions */}
              <div className="p-6 flex-1 flex flex-col space-y-4">
                <div className="space-y-1">
                  <h3 className="text-base font-bold font-sans text-zinc-900 dark:text-white uppercase transition-colors">
                    {service.title}
                  </h3>
                  <div className="flex items-baseline space-x-1.5 pt-0.5">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider font-semibold">starting at</span>
                    <span className="text-sm font-bold text-amber-500 font-sans">${service.startingPrice}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans line-clamp-3">
                  {service.description}
                </p>

                {/* Service Features Bullets */}
                <div className="border-t border-zinc-200/40 dark:border-zinc-800/40 pt-4 flex-1">
                  <ul className="space-y-1.5">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center text-[11px] text-zinc-600 dark:text-zinc-400 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 shrink-0 animate-pulse" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Action */}
                <button
                  onClick={() => onSelectService(service.id)}
                  className="w-full py-3 bg-zinc-900 hover:bg-amber-500 dark:bg-zinc-950 hover:text-zinc-950 dark:hover:bg-amber-500 text-white font-mono text-xs uppercase tracking-wider font-bold rounded-xl flex items-center justify-center space-x-1.5 group-hover:bg-zinc-800 transition-all duration-300 pointer-events-auto"
                >
                  <span>Select & Inquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
