import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JOIN THE DROP | CREATIVE DISORDER',
  description: 'Gain access to the archive drops.',
};

export default function JoinPage() {
  return (
    <div className="w-full min-h-[90vh] bg-paper flex flex-col items-center justify-center py-24 px-8 md:px-12 relative overflow-hidden">
      
      {/* Background typographic noise */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none overflow-hidden">
        <div className="text-[15rem] md:text-[25rem] font-display font-black leading-none whitespace-nowrap -rotate-12 translate-y-12">
          ACCESS
        </div>
      </div>

      <div className="relative z-10 w-full max-w-xl text-center flex flex-col items-center">
        <div className="border border-ink/30 px-3 py-1.5 text-[10px] uppercase font-mono tracking-[0.2em] text-ink/70 bg-paper mb-8 inline-block">
          ENCRYPTED COMMS
        </div>
        
        <h1 className="text-[4rem] md:text-[6rem] font-display font-black uppercase text-ink leading-[0.85] tracking-tight mb-8">
          JOIN THE <span className="text-transparent [-webkit-text-stroke:1px_#111111] md:[-webkit-text-stroke:2px_#111111]">DROP</span>
        </h1>
        
        <p className="font-mono text-sm text-ink max-w-md leading-relaxed mb-12">
          Creative Disorder pieces are strictly allocated. Production runs are bound to 50 garments globally per artist integration. Provide your endpoint to enter the acquisition queue.
        </p>

        <form className="w-full flex flex-col gap-6">
          <input 
            type="email" 
            placeholder="ENTER TRANSMISSION ADDRESS (EMAIL)" 
            className="w-full bg-paper border border-ink px-6 py-5 font-mono text-xs uppercase tracking-widest outline-none focus:bg-ink focus:text-paper transition-colors placeholder:text-ink/40"
            required
          />
          <button 
            type="button" 
            className="w-full bg-[#c13824] hover:bg-ink text-paper px-6 py-5 font-mono font-bold text-xs uppercase tracking-[0.2em] transition-colors border border-transparent hover:border-ink cursor-pointer"
          >
            REQUEST INITIALIZATION
          </button>
        </form>

        <div className="mt-12 text-[9px] font-mono uppercase tracking-widest text-ink/50 block text-center max-w-[280px]">
          By proceeding, you verify comprehension of our final sale allocation protocol.
        </div>
      </div>
    </div>
  );
}
