import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, PRICING_PACKAGES } from '../data';
import { Booking } from '../types';
import { Calendar, Users, MapPin, ClipboardList, CheckCircle, Trash2, Send, PhoneCall, Sparkles } from 'lucide-react';

interface InteractiveBookingProps {
  preselectedServiceId?: string;
  preselectedPackageId?: string;
  onClearPreselections?: () => void;
}

export default function InteractiveBooking({
  preselectedServiceId = '',
  preselectedPackageId = '',
  onClearPreselections
}: InteractiveBookingProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [successMsg, setSuccessMsg] = useState(false);

  // Form input states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(preselectedServiceId || 'wedding');
  const [packageId, setPackageId] = useState(preselectedPackageId || 'pkg-premium');
  const [bookingDate, setBookingDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [guestCount, setGuestCount] = useState(50);
  const [specialRequests, setSpecialRequests] = useState('');

  // Synchronise preselected states from other sections
  useEffect(() => {
    if (preselectedServiceId) setServiceId(preselectedServiceId);
    if (preselectedPackageId) setPackageId(preselectedPackageId);
  }, [preselectedServiceId, preselectedPackageId]);

  // Load bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem('lumina_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch {
        setBookings([]);
      }
    }
  }, []);

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !bookingDate) return;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      fullName,
      email,
      phone: phone || 'Not provided',
      serviceId,
      packageId,
      bookingDate,
      eventLocation: eventLocation || 'Undisclosed Location',
      guestCount,
      specialRequests: specialRequests || 'None',
      status: 'pending',
      createdAt: new Date().toLocaleDateString()
    };

    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('lumina_bookings', JSON.stringify(updated));

    // Display confirmation
    setSuccessMsg(true);
    if (onClearPreselections) onClearPreselections();

    // Reset fields
    setFullName('');
    setEmail('');
    setPhone('');
    setBookingDate('');
    setEventLocation('');
    setGuestCount(50);
    setSpecialRequests('');

    setTimeout(() => {
      setSuccessMsg(false);
    }, 4500);
  };

  const handleDeleteBooking = (id: string) => {
    const filt = bookings.filter(b => b.id !== id);
    setBookings(filt);
    localStorage.setItem('lumina_bookings', JSON.stringify(filt));
  };

  // Compile formatted WhatsApp link integration
  const getWhatsAppURL = () => {
    const serviceName = SERVICES_DATA.find(s => s.id === serviceId)?.title || 'Photography';
    const packageName = PRICING_PACKAGES.find(p => p.id === packageId)?.name || 'Custom';
    const text = `Hello Honey Lenz Studio! I would like to inquire about booking a ${serviceName} session (${packageName} Package) on ${bookingDate || 'my preferred date'}. My name is ${fullName || 'Guest'}. Let me know your availability!`;
    return `https://wa.me/923208048625?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-20 bg-white dark:bg-zinc-900 transition-colors duration-300" id="booking-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500 font-extrabold bg-amber-500/10 px-3 py-1.5 rounded-full">
            INSTANT SCHEDULING
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase font-sans tracking-tight text-zinc-900 dark:text-white">
            Secure Your Session Date
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Configure your photographic services, choose target event dates, and submit your requests directly. Our coordination desk will confirm timelines within 1 business hour.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Calendar reservation form block */}
          <div className="lg:col-span-7 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-800 rounded-3xl p-6 sm:p-8" id="inquiry-form-card">
            <h3 className="text-lg font-bold font-sans tracking-tight text-zinc-950 dark:text-white uppercase mb-6 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              <span>Interactive Scheduling Form</span>
            </h3>

            {successMsg && (
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl flex items-center space-x-3" id="booking-success-indicator">
                <CheckCircle className="w-5 h-5 shrink-0 animate-bounce" />
                <p>
                  <strong>Form Reservation Submitted!</strong> Your temporary date is secured on local archives. Read your options below or trigger the WhatsApp gateway to chat with a director.
                </p>
              </div>
            )}

            <form onSubmit={handleCreateBooking} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Richard Hendricks"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="richard@piedpiper.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">Phone Code (WhatsApp enabled preferred)</label>
                  <input
                    type="tel"
                    placeholder="e.g. +1 (555) 0123"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">Select Target Event Date</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">What Service fits best?</label>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  >
                    {SERVICES_DATA.map(srv => (
                      <option key={srv.id} value={srv.id}>{srv.title} (starts ${srv.startingPrice})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">What Tier Package fits best?</label>
                  <select
                    value={packageId}
                    onChange={(e) => setPackageId(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  >
                    {PRICING_PACKAGES.map(pkg => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name} Tier {pkg.price > 0 ? `($${pkg.price})` : '(Custom Proposal)'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">Target Location or Venue address</label>
                  <input
                    type="text"
                    placeholder="e.g. Ritz Carlton Ballrooms, NY"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400">
                    <span>Expected Guest Count</span>
                    <span className="text-amber-500">{guestCount} guests</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="500"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full accent-amber-500 h-2 bg-zinc-200 dark:bg-zinc-850 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-zinc-500 dark:text-zinc-400 font-extrabold">Special Requests & Schedule specifics</label>
                <textarea
                  rows={4}
                  placeholder="Detail sunset countdown formulas, specific props, lightning conditions, family photo directives, etc..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-zinc-900 dark:text-white resize-none"
                />
              </div>

              {/* Submit Buttons Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4" id="booking-submit-actions-panel">
                <button
                  type="submit"
                  className="py-4 bg-zinc-950 hover:bg-zinc-850 dark:bg-white dark:text-zinc-950 text-white font-mono text-xs uppercase tracking-wider font-bold rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Reserve on Studio Desk</span>
                </button>

                <a
                  href={getWhatsAppURL()}
                  target="_blank"
                  rel="noreferrer"
                  className="py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-mono text-xs uppercase tracking-wider font-bold rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md text-center"
                  id="booking-whatsapp-cta"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Chat via WhatsApp</span>
                </a>
              </div>
            </form>
          </div>

          {/* Reserved list block */}
          <div className="lg:col-span-5 space-y-6" id="bookings-cart-pannel">
            <div className="bg-zinc-900/5 dark:bg-zinc-900/30 rounded-3xl p-6 border border-zinc-150 dark:border-zinc-800">
              <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4 flex items-center space-x-2">
                <ClipboardList className="w-4 h-4 text-emerald-500" />
                <span>My Local Reservations ({bookings.length})</span>
              </h3>

              {bookings.length === 0 ? (
                <div className="text-center py-10 space-y-2 text-zinc-400 dark:text-zinc-500" id="bookings-cart-empty">
                  <p className="text-xs">No active scheduled dates yet.</p>
                  <p className="text-[10px] leading-tight">Your scheduled bookings will accumulate here so you can securely delete or monitor them.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1" id="active-bookings-list-scroll">
                  {bookings.map((bk) => {
                    const matchSrvName = SERVICES_DATA.find(s => s.id === bk.serviceId)?.title || 'Photography';
                    const matchPkgName = PRICING_PACKAGES.find(p => p.id === bk.packageId)?.name || 'Custom';

                    return (
                      <div
                        key={bk.id}
                        className="p-4 bg-white dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-2xl flex items-start justify-between gap-3 shadow-sm"
                        id={`active-booking-item-${bk.id}`}
                      >
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-bold font-mono px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded-full">
                              Pending Review
                            </span>
                            <span className="text-[10px] text-zinc-400 font-mono">
                              {bk.createdAt}
                            </span>
                          </div>

                          <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase transition-colors pt-1">
                            {bk.fullName}
                          </h4>

                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight">
                            {matchSrvName} &bull; <strong className="text-amber-500">{matchPkgName}</strong>
                          </p>

                          <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-2 border-t border-zinc-100 dark:border-zinc-900 text-[10px] text-zinc-400">
                            <span className="flex items-center">
                              <Calendar className="w-3.5 h-3.5 mr-1 text-zinc-400" />
                              {bk.bookingDate}
                            </span>
                            <span className="flex items-center">
                              <MapPin className="w-3.5 h-3.5 mr-1 text-zinc-400" />
                              {bk.eventLocation}
                            </span>
                            <span className="flex items-center col-span-2">
                              <Users className="w-3.5 h-3.5 mr-1 text-zinc-400" />
                              {bk.guestCount} Guests
                            </span>
                          </div>
                        </div>

                        {/* Action delete */}
                        <button
                          onClick={() => handleDeleteBooking(bk.id)}
                          className="p-2 text-zinc-400 hover:text-rose-500 hover:bg-rose-500/5 rounded-lg transition-colors cursor-pointer"
                          title="Cancel/delete date booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Customer advice card */}
            <div className="bg-gradient-to-br from-amber-500/10 to-teal-500/10 rounded-3xl p-6 border border-amber-500/10 space-y-3">
              <span className="inline-flex items-center space-x-1.5 font-mono text-[9px] uppercase tracking-widest text-amber-500 font-black">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Need immediate guidance?</span>
              </span>
              <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-snug">
                You can chat with our senior artist on-fly! When you choose WhatsApp, your full form parameters are structured into a clean paragraph message so we can quote you on-fly.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
