import { motion } from 'motion/react';
import { Trophy, ShieldCheck, HeartPulse, UserCheck, Star, Sparkles } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  specialty: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Julien Mark',
    role: 'Co-Founder & Principal Wedding Artist',
    bio: 'With over a decade tracking international destination hitches, Julien masterfully blends candid emotional storytelling with fine-art portrait symmetry.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    specialty: 'Weddings & Environments'
  },
  {
    name: 'Sophia Sterling',
    role: 'Editorial Director & Lead Fashion Artist',
    bio: 'Sophia\'s background in Paris fashion modeling allows her to direct poses with unparalleled comfort, resulting in high-contrast cover designs.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    specialty: 'Fashion & Editorials'
  },
  {
    name: 'Marcus Vance',
    role: 'Technical Lead & Elite Drone Pilot',
    bio: 'Marcus manages commercial product configurations and FAA-certified drone landscapes, capturing unique geographical heights.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    specialty: 'Aviation & Corporate'
  }
];

const REWARDS = [
  { year: '2024', name: 'Lens Award: Best Global Wedding Photography Retouching' },
  { year: '2025', name: 'Vogue Editorial Feature: Outstanding Spring Cover Styling' },
  { year: '2026', name: 'Excellence in Commerce: Top Tech Summit Media Coverage' }
];

export default function About() {
  return (
    <div className="py-20 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300" id="about-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Block Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
            id="about-bio-panel"
          >
            <div className="inline-flex items-center space-x-2 text-zinc-500 dark:text-zinc-400 font-mono tracking-widest text-xs uppercase font-extrabold">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Who We Are</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
              Sensing Light, Shaping Memories, Chronologizing Epochs
            </h2>
            
            <p className="text-zinc-600 dark:text-zinc-300 font-sans leading-relaxed text-sm">
              Honey Lenz Studio was established under a singular, high-converting design philosophy: that photography is not merely recording a physical event, but preserving the exact warmth, gravity, and emotion of a fleeting second. 
            </p>
            
            <p className="text-zinc-600 dark:text-zinc-300 font-sans leading-relaxed text-sm">
              Whether conducting an intimate oceanfront sunset vow, mapping a 5000-guest tech expo in Silicon Valley, or editing an editorial spread for prime-time marketing, our master team implements advanced color theories, state-of-the-art dual digital formats, and custom artistic directing to ensure absolute visual mastery.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4" id="about-perks-bullets">
              <div className="flex items-start space-x-2">
                <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold font-sans text-zinc-900 dark:text-white uppercase tracking-wider">Dual Card Backups</h4>
                  <p className="text-xs text-zinc-400">Zero file losses ever</p>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Trophy className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold font-sans text-zinc-900 dark:text-white uppercase tracking-wider">Multi-Award Winners</h4>
                  <p className="text-xs text-zinc-400">Recognized globally</p>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <HeartPulse className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold font-sans text-zinc-900 dark:text-white uppercase tracking-wider">Pose Comfort</h4>
                  <p className="text-xs text-zinc-400">Candid, stress-free flows</p>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <UserCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold font-sans text-zinc-900 dark:text-white uppercase tracking-wider">Certified Experts</h4>
                  <p className="text-xs text-zinc-400">12+ years of operations</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Intro Side Collage */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative lg:h-[500px]"
            id="about-visual-collage"
          >
            <div className="absolute inset-0 bg-amber-500/10 rounded-3xl -rotate-2" />
            <img 
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000" 
              alt="Photographer holding professional equipment" 
              className="w-full h-full object-cover rounded-3xl shadow-xl border border-zinc-200/50 dark:border-zinc-800 relative z-10"
              referrerPolicy="no-referrer"
            />
            {/* Overlay Banner */}
            <div className="absolute bottom-6 left-6 z-20 bg-zinc-900/90 backdrop-blur-md text-white rounded-2xl p-4 border border-zinc-800 shadow-2xl max-w-xs">
              <div className="flex items-center space-x-2 text-amber-400 mb-1">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-xs font-mono font-bold">LUMINA GUARANTEE</span>
              </div>
              <p className="text-xs text-zinc-300 font-light leading-snug">
                "We secure every frame instantly on physical tapes and cloud archives, assuring perfect preservation."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Studio Artists Section */}
        <div className="mt-28 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-black">THE CORE ENSEMBLE</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">Our Master Photographers</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              Each artist features distinct specializations and artistic guidelines, ensuring we pair the ideal lens with your physical timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="about-team-grid">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-900 shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
                id={`team-card-${idx}`}
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-zinc-950/80 text-amber-400 font-mono text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-full border border-zinc-800">
                    {member.specialty}
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <h4 className="text-lg font-bold font-sans text-zinc-900 dark:text-white uppercase transition-colors">{member.name}</h4>
                  <p className="text-xs font-mono font-bold text-amber-500 uppercase">{member.role}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed pt-2">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Awards Timetable */}
        <div className="mt-28 bg-zinc-900 dark:bg-zinc-900/40 rounded-3xl p-8 md:p-12 border border-zinc-800" id="about-awards-panel">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-amber-400 font-extrabold">HALL OF FAMERS</span>
              <h4 className="text-xl sm:text-2xl font-extrabold uppercase font-sans tracking-tight text-white mt-1">
                Distinctions & Accolades
              </h4>
              <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                Celebrating critical acclaim across national portrait commissions, international destination portals, and lifestyle photography publications.
              </p>
            </div>
            
            <div className="lg:col-span-2 space-y-4">
              {REWARDS.map((reward) => (
                <div 
                  key={reward.name} 
                  className="flex items-center space-x-6 py-4 border-b border-zinc-800 last:border-0"
                >
                  <span className="text-lg font-mono font-bold text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-lg">
                    {reward.year}
                  </span>
                  <p className="text-zinc-300 font-sans text-sm font-semibold uppercase tracking-wide">
                    {reward.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
