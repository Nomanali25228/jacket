"use client";

import React, { useState } from 'react';
import { Send, MessageSquare, Phone, Inbox, Info, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSubmitted(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-paper">
      
      {/* Header Banner */}
      <section className="w-full p-6 md:p-12 lg:p-16 border-b border-ink bg-paper-dark flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-3">
          <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase block">SHOWROOM INQUIRY</span>
          <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-ink uppercase leading-none">
            CONTACT OFFICES
          </h1>
          <p className="font-serif italic text-sm md:text-base text-ink/75 max-w-lg mt-2">
            Submit custom size inquiries, request showroom appointments, or communicate directly with our Florence tailoring floor.
          </p>
        </div>
        <div className="text-[10px] font-display font-bold tracking-widest text-ink/40 uppercase">
          RESPONSE THRESHOLD: &lt; 24 HOURS
        </div>
      </section>

      {/* Main Grid: Info vs Form */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-ink">
        {/* Left Column: Coordinates */}
        <div className="lg:col-span-5 p-6 md:p-8 lg:p-12 space-y-12 border-b lg:border-b-0 lg:border-r border-ink bg-paper">
          
          {/* Showrooms */}
          <div className="space-y-6">
            <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase block">
              PHYSICAL REGISTERS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <span className="text-xs font-display font-extrabold text-ink uppercase tracking-wide flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-accent-red" />
                  <span>SHOWROOM I / MILAN</span>
                </span>
                <p className="text-xs text-ink/75 font-sans leading-relaxed">
                  Corso Venezia, 12<br />
                  20121 Milano, Italy<br />
                  <span className="font-semibold text-ink block mt-1">milan@maison-archive.com</span>
                </p>
              </div>
              <div className="space-y-2">
                <span className="text-xs font-display font-extrabold text-ink uppercase tracking-wide flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-accent-red" />
                  <span>SHOWROOM II / FLORENCE</span>
                </span>
                <p className="text-xs text-ink/75 font-sans leading-relaxed">
                  Via dei Fossi, 4r<br />
                  50123 Firenze, Italy<br />
                  <span className="font-semibold text-ink block mt-1">studio@maison-archive.com</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Channels */}
          <div className="space-y-6 pt-8 border-t border-ink/10">
            <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase block">
              IMMEDIATE PROTOCOLS
            </span>
            <div className="space-y-4">
              <a
                href="https://wa.me/+447490344639?text=Hello%20Maison%20Archive,%20I'm%20inquiring%20about%20your%20limited%20edition%20jackets."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border-2 border-green-600 bg-green-500/5 hover:bg-green-500/10 text-green-700 transition-all font-display font-bold text-xs tracking-wider uppercase group"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                  <span>CHAT VIA WHATSAPP SECTOR</span>
                </div>
                <span className="text-[10px] bg-green-600 text-paper px-2 py-0.5 font-sans font-semibold">ONLINE</span>
              </a>

              <div className="grid grid-cols-2 gap-2 text-xs font-display font-bold text-ink uppercase">
                <div className="border border-ink/15 p-4 flex flex-col justify-between h-24">
                  <Phone className="w-4.5 h-4.5 text-accent-red" />
                  <span className="text-[10px] tracking-wider mt-2 font-black">+39 02 8493012</span>
                </div>
                <div className="border border-ink/15 p-4 flex flex-col justify-between h-24">
                  <Inbox className="w-4.5 h-4.5 text-accent-red" />
                  <span className="text-[10px] tracking-wider mt-2 font-black">SUPPORT@MAISON.COM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Grid Map Placeholder */}
          <div className="border border-ink p-6 bg-paper-dark space-y-4 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-24 h-24 rounded-full border border-ink/10 -translate-y-6 translate-x-6 shrink-0" />
            <h3 className="font-display font-extrabold text-[10px] tracking-widest text-accent-red uppercase">CARTOGRAPHIC MATRIX</h3>
            <div className="grid grid-cols-6 gap-1.5 h-20 opacity-30 select-none">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="border border-ink/20 flex items-center justify-center text-[7px]" />
              ))}
            </div>
            <span className="text-[9px] font-serif italic text-ink/75 block">
              * Showrooms operate under dedicated client allocations. Walk-ins are registered depending on daily studio pattern capacity.
            </span>
          </div>

        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7 p-6 md:p-8 lg:p-12 space-y-8 bg-paper">
          <div className="border-b border-ink pb-4">
            <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">FORM ENVELOPE</span>
            <h2 className="text-2xl font-display font-extrabold uppercase text-ink mt-1">SUBMIT VERBAL TRANSMISSION</h2>
          </div>

          {submitted ? (
            <div className="border-2 border-accent-red p-8 text-center text-accent-red font-display text-xs font-bold tracking-widest uppercase bg-accent-red/5 space-y-2">
              <span className="text-2xl block">✦</span>
              <span>MESSAGE LOGGED IN SYSTEM DIRECTORY. OUR SCRIBES WILL RESPOND SHORTLY.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">FULL NAME</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                    placeholder="E.G. ALEXANDER VANE"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none"
                    placeholder="E.G. ALEX@MAISON.COM"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">TOPIC INQUIRY</label>
                <select
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase font-display cursor-pointer"
                >
                  <option value="">SELECT DISPATCH CONTEXT</option>
                  <option value="showroom">SHOWROOM RETOUCH APPOINTMENT</option>
                  <option value="size">CUSTOM PATTERN MEASUREMENTS</option>
                  <option value="press">PRESS & JOURNAL RELATIONS</option>
                  <option value="other">GENERAL MATRICES QUERIES</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">MESSAGE LOG</label>
                <textarea
                  required
                  rows={6}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase resize-none"
                  placeholder="EXPLAIN SPECIFIC FITTING PARAMETERS OR DESIRED APPOINTMENT DATES..."
                />
              </div>

              <button
                type="submit"
                className="btn-brutalist w-full py-4 text-xs font-extrabold tracking-wider flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>COMPILE AND DISPATCH</span>
              </button>
            </form>
          )}

          <div className="p-4 bg-paper-dark border border-ink/10 flex items-start gap-3">
            <Info className="w-4 h-4 text-accent-red shrink-0 mt-0.5" />
            <span className="text-[10px] text-ink/60 font-sans leading-relaxed">
              We certify that credentials mapped on transcripts are encrypted under personal safety databases. Your contacts are not sold to third-party marketing firms.
            </span>
          </div>

        </div>
      </section>

    </div>
  );
}
