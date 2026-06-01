import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Twitter, MessageSquare, CheckSquare, Send, Heart } from 'lucide-react';

export default function ContactSection() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [msgSent, setMsgSent] = useState(false);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    // Collate and save as a custom contact inquiry in local storage
    const newInqry = {
      id: `inq-${Date.now()}`,
      name: formName,
      email: formEmail,
      subject: formSubject || 'Creative Photography Inquiry',
      message: formMessage,
      createdAt: new Date().toLocaleDateString()
    };

    const savedInqries = [];
    const saved = localStorage.getItem('lumina_inquiries');
    if (saved) {
      try {
        savedInqries.push(...JSON.parse(saved));
      } catch {}
    }
    savedInqries.push(newInqry);
    localStorage.setItem('lumina_inquiries', JSON.stringify(savedInqries));

    setMsgSent(true);
    setFormName('');
    setFormEmail('');
    setFormSubject('');
    setFormMessage('');

    setTimeout(() => {
      setMsgSent(false);
    }, 4000);
  };

  return (
    <div className="py-20 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300" id="contact-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            Connect With Our Studio
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm font-sans">
            Ready to convert your milestones into fine art heirloom files? Talk with our directors to lock calendar dates, select backdrops, or request a customized proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contacts Information & Coordinates Column */}
          <div className="lg:col-span-5 space-y-8" id="contacts-coordinates-grid">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="text-base font-extrabold uppercase tracking-tight text-zinc-950 dark:text-white">
                Studio Directory
              </h3>

              <div className="space-y-4.5">
                <div className="flex items-start space-x-3.5">
                  <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Headquarters Location</h4>
                    <p className="text-xs text-zinc-700 dark:text-zinc-250 font-sans font-medium mt-0.5">COLABS - 50-N Gurumangat Rd, Block N Gulberg 2, Lhr, PK</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-3 bg-teal-500/10 text-teal-500 rounded-xl shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Direct Telephone & WhatsApp</h4>
                    <p className="text-xs text-zinc-700 dark:text-zinc-250 font-sans font-medium mt-0.5">0320-8048625 / +92 320 8048625</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Electronic Mailbox</h4>
                    <p className="text-xs text-zinc-700 dark:text-zinc-250 font-sans font-medium mt-0.5">honeylenzstudio@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Studio Working Hours</h4>
                    <p className="text-xs text-zinc-700 dark:text-zinc-250 font-sans font-medium mt-0.5">Monday &mdash; Saturday: 10:00 &mdash; 20:00 PKT</p>
                  </div>
                </div>
              </div>

              {/* Social Channels row */}
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-3" id="contact-social-icons-bar">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Connect Socially</h4>
                <div className="flex space-x-2.5">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2.5 bg-zinc-50 hover:bg-amber-500 dark:bg-zinc-950 dark:hover:bg-amber-500 text-zinc-500 hover:text-zinc-950 border border-zinc-200/50 dark:border-zinc-850 rounded-full transition-all">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2.5 bg-zinc-50 hover:bg-amber-500 dark:bg-zinc-950 dark:hover:bg-amber-500 text-zinc-500 hover:text-zinc-950 border border-zinc-200/50 dark:border-zinc-850 rounded-full transition-all">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.5 bg-zinc-50 hover:bg-amber-500 dark:bg-zinc-950 dark:hover:bg-amber-500 text-zinc-500 hover:text-zinc-950 border border-zinc-200/50 dark:border-zinc-850 rounded-full transition-all">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href="https://wa.me/923208048625" target="_blank" rel="noreferrer" className="p-2.5 bg-zinc-50 hover:bg-emerald-500 dark:bg-zinc-950 dark:hover:bg-emerald-500 text-zinc-500 hover:text-white border border-zinc-200/50 dark:border-zinc-850 rounded-full transition-all">
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Interactive Map Mockup element */}
            <div className="rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-850 h-56 relative group shadow-sm" id="google-maps-box">
              {/* Creative Map Background */}
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=700"
                alt="Aesthetic map blueprint"
                className="w-full h-full object-cover grayscale brightness-90 saturate-50 dark:brightness-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/30 to-transparent" />
              {/* Overlay stats marker */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md rounded-2xl p-4 border border-zinc-200/40 dark:border-zinc-800 shadow-xl text-zinc-900 dark:text-white flex items-center space-x-3.5">
                <div className="p-2.5 bg-red-500/10 text-red-500 rounded-xl">
                  <MapPin className="w-5 h-5 fill-red-500" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-sans uppercase">Honey Lenz Studio</h4>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">COLABS, Gulberg 2, Lahore, PK</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Messaging Column Form */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-850 rounded-3xl p-6 sm:p-8 shadow-sm" id="contact-inquiry-box shadow-sm">
            <h3 className="text-base font-extrabold uppercase tracking-tight text-zinc-950 dark:text-white mb-2">
              Write An Electronic Inquiry
            </h3>
            <p className="text-xs text-zinc-500 font-sans mb-6">
              Drop us general notes about custom projects, travel schedules, or photographer availabilities. Our desks reply within 1 hour.
            </p>

            {msgSent && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl flex items-center space-x-2" id="inquiry-success-notif">
                <CheckSquare className="w-5 h-5 shrink-0 animate-bounce" />
                <p>
                  <strong>Form Inquiry Transmitted!</strong> We saved your query locally. Expect an email confirmation soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmitInquiry} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">FullName</label>
                  <input
                    type="text"
                    required
                    placeholder="Richard Hendricks"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="richard@piedpiper.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">Inquiry Subject (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Wedding photoshoot timeline, bespoke clothing styling"
                  value={formSubject}
                  onChange={(e) => setFormSubject(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500">Your Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Draft your query details here..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-zinc-900 hover:bg-amber-500 dark:bg-zinc-950 dark:hover:bg-amber-500 hover:text-zinc-900 text-white font-mono text-xs uppercase tracking-wider font-extrabold rounded-xl flex items-center justify-center space-x-2 shadow-md transition-colors"
                id="contact-send-btn"
              >
                <Send className="w-4 h-4" />
                <span>Submit General Inquiry</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
