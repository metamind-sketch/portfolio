import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Video, ArrowRight, CheckCircle, Mail, Globe, Sparkles } from 'lucide-react';
import { BookingDetails } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  prepopulatedDetails?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, prepopulatedDetails }) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channelLink, setChannelLink] = useState('');
  const [niche, setNiche] = useState('Tech');
  const [videoStyle, setVideoStyle] = useState('Captions');
  const [additionalInfo, setAdditionalInfo] = useState(prepopulatedDetails || '');

  // Calendar parameters for July 2026 (since current time is July 3, 2026)
  const currentMonthName = 'July 2026';
  const startOffsetDays = 3; // July 1, 2026 starts on Wednesday (0=Sun, 1=Mon, 2=Tue, 3=Wed)
  const daysInMonth = 31;

  const availableTimeSlots = [
    '10:00 AM',
    '11:30 AM',
    '1:00 PM',
    '2:30 PM',
    '4:00 PM',
    '5:30 PM'
  ];

  const handleDateClick = (day: number) => {
    // Disable past dates (today is July 3rd, 2026 in the workspace environment)
    if (day < 3) return;
    setSelectedDate(day);
  };

  const handleNextStep = () => {
    if (step === 1 && selectedDate && selectedTime) {
      setStep(2);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && channelLink) {
      setStep(3);
    }
  };

  const handleClose = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedTime(null);
    setName('');
    setEmail('');
    setChannelLink('');
    setAdditionalInfo('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Dark blur overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 bg-neutral-950/80 backdrop-blur-xs"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white rounded-2xl w-full max-w-2xl shadow-[0_24px_60px_rgba(0,0,0,0.3)] border border-neutral-150 overflow-hidden z-50 text-neutral-800"
      >
        {/* Top Header */}
        <div className="bg-charcoal text-white px-6 py-5 flex items-center justify-between border-b border-neutral-800 relative">
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 text-[#0066CC]" />
            <div>
              <h3 className="font-sans font-extrabold text-sm sm:text-base">Book Your Growth Consultation</h3>
              <p className="text-neutral-400 text-[10px] sm:text-xs font-mono">FREE • 30 MINUTE VIDEO CALL</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-neutral-400 hover:text-white p-1 rounded-full hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Step Contents */}
        <div className="p-6 sm:p-8">
          
          {/* STEP 1: Date & Time Selector */}
          {step === 1 && (
            <div className="animate-in fade-in duration-200">
              <div className="mb-6">
                <h4 className="font-sans font-extrabold text-neutral-900 text-base flex items-center gap-1.5">
                  <span className="bg-[#0066CC] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">1</span>
                  Select Date & Time Slot
                </h4>
                <p className="text-neutral-500 text-xs mt-1">
                  Pick a convenient available date. Green dates represent open schedule slots.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Visual Calendar (md: 7cols) */}
                <div className="md:col-span-7 bg-neutral-50 p-4 rounded-xl border border-neutral-200/50">
                  <div className="flex justify-between items-center mb-3 font-bold text-xs uppercase text-neutral-600 px-1 font-mono">
                    <span>{currentMonthName}</span>
                    <span className="text-[#0066CC] text-[10px]">JULY TIMEZONE (EST)</span>
                  </div>

                  {/* Calendar Grid Header */}
                  <div className="grid grid-cols-7 text-center text-[10px] font-extrabold text-neutral-400 uppercase mb-2">
                    <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                  </div>

                  {/* Calendar Grid Body */}
                  <div className="grid grid-cols-7 gap-1 text-center font-semibold text-xs">
                    {/* Empty padding blocks */}
                    {[...Array(startOffsetDays)].map((_, i) => (
                      <div key={`empty-${i}`} className="h-8" />
                    ))}

                    {/* Active Days */}
                    {[...Array(daysInMonth)].map((_, i) => {
                      const day = i + 1;
                      const isPast = day < 3; // Since today is July 3rd
                      const isSelected = selectedDate === day;

                      return (
                        <button
                          key={`day-${day}`}
                          disabled={isPast}
                          onClick={() => handleDateClick(day)}
                          className={`h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                            isPast 
                              ? 'text-neutral-300 cursor-not-allowed bg-transparent' 
                              : isSelected
                                ? 'bg-[#0066CC] text-white font-black shadow-[0_4px_12px_rgba(0,102,204,0.3)]'
                                : 'bg-emerald-500/5 text-emerald-800 hover:bg-[#0066CC]/15 hover:text-charcoal border border-emerald-500/10'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Visual Time slots (md: 5cols) */}
                <div className="md:col-span-5 flex flex-col gap-2">
                  <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">AVAILABLE SLOTS:</div>
                  
                  {selectedDate ? (
                    <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                      {availableTimeSlots.map((time, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold border text-center transition-all cursor-pointer ${
                            selectedTime === time
                              ? 'border-[#0066CC] bg-[#0066CC] text-white shadow-sm'
                              : 'border-neutral-200 hover:border-neutral-300 bg-white text-neutral-700'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="h-32 border border-dashed border-neutral-200 rounded-xl flex items-center justify-center text-center p-4 bg-neutral-50">
                      <p className="text-neutral-400 text-xs">
                        Select a green date on the calendar to reveal available time slots.
                      </p>
                    </div>
                  )}
                </div>

              </div>

              {/* Action row */}
              <div className="border-t border-neutral-100 mt-8 pt-5 flex items-center justify-between">
                <div className="text-left">
                  {selectedDate && selectedTime ? (
                    <div className="text-xs font-bold text-neutral-800 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#0066CC]" /> July {selectedDate}th at {selectedTime}
                    </div>
                  ) : (
                    <div className="text-xs font-medium text-neutral-400">
                      Please pick both date and time to continue.
                    </div>
                  )}
                </div>

                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={handleNextStep}
                  className={`px-5 py-3 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                    selectedDate && selectedTime
                      ? 'bg-charcoal hover:bg-[#0066CC] text-white'
                      : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                  }`}
                >
                  Next Step <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Channel & Creator Details */}
          {step === 2 && (
            <form onSubmit={handleFormSubmit} className="animate-in fade-in duration-200">
              <div className="mb-6">
                <h4 className="font-sans font-extrabold text-neutral-900 text-base flex items-center gap-1.5">
                  <span className="bg-[#0066CC] text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">2</span>
                  Share Your Social Niche
                </h4>
                <p className="text-neutral-500 text-xs mt-1">
                  Tell us about your channels so we can review your existing videos beforehand.
                </p>
              </div>

              <div className="space-y-4">
                {/* Row 1: Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wide text-neutral-400 mb-1">Your Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-neutral-200 rounded-lg p-3 text-xs focus:border-[#0066CC] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wide text-neutral-400 mb-1">Creator Email Address</label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. alex@techvibe.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-neutral-200 rounded-lg p-3 text-xs focus:border-[#0066CC] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 2: Social media link */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wide text-neutral-400 mb-1">YouTube Channel or Instagram Link</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. youtube.com/@techvibe or @sierra_explores"
                    value={channelLink}
                    onChange={(e) => setChannelLink(e.target.value)}
                    className="w-full border border-neutral-200 rounded-lg p-3 text-xs focus:border-[#0066CC] focus:outline-none"
                  />
                </div>

                {/* Row 3: Niche & Preferred Style dropdowns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wide text-neutral-400 mb-1">Your Content Niche</label>
                    <select
                      value={niche}
                      onChange={(e) => setNiche(e.target.value)}
                      className="w-full border border-neutral-200 rounded-lg p-3 text-xs bg-white focus:border-[#0066CC] focus:outline-none cursor-pointer"
                    >
                      <option value="Tech">Tech & Gadgets</option>
                      <option value="Finance">Finance & Business</option>
                      <option value="Fitness">Fitness & Athletic</option>
                      <option value="Podcast">Podcast Highlights</option>
                      <option value="Travel">Travel & Vlogs</option>
                      <option value="SaaS">SaaS Brand Explainer</option>
                      <option value="Lifestyle">General Lifestyle</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold uppercase tracking-wide text-neutral-400 mb-1">Target Editing Theme</label>
                    <select
                      value={videoStyle}
                      onChange={(e) => setVideoStyle(e.target.value)}
                      className="w-full border border-neutral-200 rounded-lg p-3 text-xs bg-white focus:border-[#0066CC] focus:outline-none cursor-pointer"
                    >
                      <option value="Captions">Dynamic Kinetic Captions</option>
                      <option value="Doc">Documentary High-Authority Style</option>
                      <option value="Energetic">Energetic Custom SFX Outline</option>
                      <option value="Minimal">Minimal Modern Clean Cuts</option>
                    </select>
                  </div>
                </div>

                {/* Row 4: Additional details / package estimate notes */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wide text-neutral-400 mb-1">Additional Project Specifications / Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what you want to achieve with your videos..."
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="w-full border border-neutral-200 rounded-lg p-3 text-xs focus:border-[#0066CC] focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="border-t border-neutral-100 mt-8 pt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-neutral-500 hover:text-charcoal font-semibold text-xs uppercase"
                >
                  Back To Calendar
                </button>

                <button
                  type="submit"
                  className="bg-[#0066CC] hover:bg-[#0066CC]/90 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md active:scale-98"
                >
                  Confirm Appointment <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Success Confirmation Screen */}
          {step === 3 && (
            <div className="text-center py-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <CheckCircle className="w-10 h-10" />
              </div>

              <h4 className="text-2xl font-sans font-black tracking-tight text-neutral-900 mb-2">
                Consultation Secured!
              </h4>
              <p className="text-neutral-500 text-sm max-w-md mx-auto leading-relaxed">
                Awesome, {name}! We have officially blocked out your session. A senior editor is already auditing your channel niches.
              </p>

              {/* Visual Ticket Summary */}
              <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-6 max-w-sm mx-auto my-8 text-left space-y-4 font-mono text-xs relative overflow-hidden shadow-xs">
                {/* Tech bar design */}
                <div className="absolute top-0 inset-x-0 h-1 bg-[#0066CC]" />

                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#0066CC] shrink-0" />
                  <div>
                    <div className="text-[9px] text-neutral-400 uppercase">DATE SCHEDULED</div>
                    <div className="text-neutral-800 font-bold font-sans">July {selectedDate}, 2026</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0066CC] shrink-0" />
                  <div>
                    <div className="text-[9px] text-neutral-400 uppercase">SESSION TIME</div>
                    <div className="text-neutral-800 font-bold font-sans">{selectedTime} EST (30m Session)</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0066CC] shrink-0" />
                  <div>
                    <div className="text-[9px] text-neutral-400 uppercase">MEETING INVITE</div>
                    <div className="text-neutral-800 font-bold font-sans truncate max-w-[200px]">{email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#0066CC] shrink-0" />
                  <div>
                    <div className="text-[9px] text-neutral-400 uppercase">PLATFORM CHANNEL</div>
                    <div className="text-neutral-800 font-bold font-sans truncate max-w-[200px]">{channelLink}</div>
                  </div>
                </div>
              </div>

              <p className="text-neutral-400 text-[10px] uppercase font-mono tracking-widest flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-[#66CC00]" /> Video conference link dispatched to inbox
              </p>

              <button
                onClick={handleClose}
                className="mt-8 bg-charcoal hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl cursor-pointer"
              >
                Close Window
              </button>
            </div>
          )}

        </div>
      </motion.div>
    </div>
  );
};
export default BookingModal;
