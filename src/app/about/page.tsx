import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'About | Creative Disorder',
  description: 'A manifesto does not look at the past.',
};

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-paper flex flex-col font-sans">
      
      {/* SECTION 1: HERO */}
      <section className="w-full px-6 pt-16 pb-12 md:px-12 lg:px-20 border-b border-ink/20">
        <div className="text-[10px] sm:text-xs font-display flex gap-2 font-bold tracking-widest uppercase mb-10">
          <span className="text-ink">ABOUT US</span> <span className="text-ink/40">/</span>
          <span className="text-accent-red">OUR STORY</span> <span className="text-ink/40">/</span>
          <span className="text-ink/40">EST. 2018</span>
        </div>
        
        <h1 className="flex flex-col uppercase font-display font-black leading-[0.8] mb-12">
          <span className="text-[14vw] md:text-[140px] text-ink tracking-tighter">CREATIVE</span>
          <span 
            className="text-[14vw] md:text-[140px] tracking-tighter relative"
            style={{
               color: 'transparent',
               WebkitTextStroke: '1.5px var(--color-ink)',
               textShadow: '3px 3px 0 var(--color-paper), -3px -3px 0 var(--color-paper), 3px -3px 0 var(--color-paper), -3px 3px 0 var(--color-paper), 5px 5px 0 rgba(59, 130, 246, 0.7), 10px 10px 0 rgba(217, 72, 65, 0.7), 15px 15px 0 rgba(218, 178, 88, 0.6)', 
            }}
          >
            DISORDER
          </span>
        </h1>

        <div className="flex flex-col md:flex-row gap-12 md:gap-24 mb-6">
          <div className="max-w-md">
            <p className="text-sm font-sans text-ink leading-relaxed font-bold">
              A MANIFESTO DOES NOT LOOK AT THE PAST. <span className="text-accent-red">But our clothes have an origin story, a past logic.</span> Every piece we design is a document on how we tried to out-run normality, losing our minds.
            </p>
          </div>
          <div className="flex flex-wrap md:flex-nowrap gap-8 md:gap-16 items-start">
             <div className="flex flex-col border-l-2 border-accent-red pl-4">
               <span className="text-3xl font-display font-black text-ink mb-1 leading-none">475</span>
               <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#3b82f6]">ARCHIVE PIECES</span>
             </div>
             <div className="flex flex-col border-l-2 border-[#3b82f6] pl-4">
               <span className="text-3xl font-display font-black text-ink mb-1 leading-none">13</span>
               <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#dab258]">YEARS IN DEV</span>
             </div>
             <div className="flex flex-col border-l-2 border-[#dab258] pl-4">
               <span className="text-3xl font-display font-black text-ink mb-1 leading-none">01</span>
               <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-accent-red">CORE VISION</span>
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MARQUEE */}
      <section className="w-full border-b border-ink/20 overflow-hidden bg-paper-dark py-4 flex items-center text-[10px] font-display font-bold uppercase tracking-[0.2em] whitespace-nowrap">
        <div className="flex gap-4 animate-pulse">
           {Array(8).fill("").map((_, i) => (
             <React.Fragment key={i}>
               <span className="text-ink">THE MANIFESTO BEGINS HERE</span>
               <span className="text-accent-red">■</span>
               <span className="text-ink/60">OUR FOUNDATION</span>
               <span className="text-[#3b82f6]">■</span>
               <span className="text-ink">SUSTAINABILITY</span>
               <span className="text-[#dab258]">■</span>
             </React.Fragment>
           ))}
        </div>
      </section>

      {/* SECTION 3: ORDER, INTERRUPTED */}
      <section className="w-full px-6 py-24 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-12 gap-16 border-b border-ink/20 relative">
        <div className="md:col-span-7">
          <div className="text-[9px] font-display font-bold tracking-widest text-accent-red uppercase mb-4">OUR METHODS</div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-black uppercase text-ink leading-[0.85] tracking-tighter mb-8">
            ORDER, INTERRUPTED. ON PURPOSE.
          </h2>
          <div className="space-y-6 text-sm font-sans text-ink leading-relaxed font-bold max-w-xl">
            <p>
              Creative pattern making is often ignored in favour of safety. The result is the uniform absence of structure and texture. 
              Here we program glitches into patterns. We force our fabrics into impossible seams. <span className="text-[#3b82f6]">We call it structural brutality.</span>
            </p>
            <p>
              Because the traditional fashion rules are dead, we reverse them. Instead of hiding the construction lines, we make them over-emphasized features. Our jackets are monuments to the raw manufacturing process, turning tailoring into an architectural accident. 
            </p>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-start md:justify-end">
           <div className="border border-ink relative bg-paper w-full max-w-sm h-fit">
              <div className="absolute inset-0 border border-ink translate-x-2 translate-y-2 -z-10 bg-white" />
              <table className="w-full text-xs font-sans text-left border-collapse">
                <tbody>
                  <tr className="border-b border-ink/20">
                    <td className="py-6 px-6 align-top text-ink/40 font-bold w-16 text-[10px]">01 /</td>
                    <td className="py-6 pr-6 align-top font-bold text-[10px] tracking-wider">
                      <span className="text-ink block mb-1">CONCEPT</span>
                      <span className="text-accent-red font-black text-xs uppercase">Brutalist tailoring</span>
                    </td>
                  </tr>
                  <tr className="border-b border-ink/20">
                    <td className="py-6 px-6 align-top text-ink/40 font-bold w-16 text-[10px]">02 /</td>
                    <td className="py-6 pr-6 align-top font-bold text-[10px] tracking-wider">
                      <span className="text-ink block mb-1">ORIGIN</span>
                      <span className="text-[#3b82f6] font-black text-xs uppercase">Red Selvedge</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-6 px-6 align-top text-ink/40 font-bold w-16 text-[10px]">03 /</td>
                    <td className="py-6 pr-6 align-top font-bold text-[10px] tracking-wider">
                      <span className="text-ink block mb-1">PURPOSE</span>
                      <span className="text-accent-red font-black text-xs uppercase">Garment Dyed</span>
                    </td>
                  </tr>
                </tbody>
              </table>
           </div>
        </div>
      </section>

      {/* SECTION 4: DARK */}
      <section className="w-full bg-[#1c1b1a] text-paper pt-24 pb-32 px-6 md:px-12 lg:px-20 border-b border-ink/20">
        <div className="max-w-4xl">
          <div className="text-[9px] font-display font-bold tracking-widest text-[#dab258] uppercase mb-4">THE DOCTOR'S NOTE</div>
          <h2 className="text-5xl md:text-7xl lg:text-[90px] font-display font-black uppercase text-paper leading-[0.85] tracking-tighter mb-16">
            FIVE YEARS,<br />NO DIAGNOSIS.
          </h2>

          <div className="border-l-2 border-paper/10 pl-6 md:pl-10 space-y-8 text-sm md:text-base font-sans leading-relaxed font-bold max-w-2xl text-paper/80">
            <p>
              "A long time ago I began working with Japanese Mills for a fabrication technique. I had a vision of the <span className="text-[#3b82f6] underline decoration-[#3b82f6] underline-offset-4">rigid industrial loom</span> turned into a canvas of art. My doctor told me I was overworking myself. It turned into a sickness. I spent days without sleeping searching for the right thread. In the process, the edges of the denim were left raw and hard."
            </p>
            <p>
              "I wanted garments. I didn't want it to act as fashion, but as a <span className="text-[#dab258] underline decoration-[#dab258] underline-offset-4">shield for empty bodies.</span> For five years people asked me what I was doing, what diagnosis they had for the heavy dark wool I began using. I ignored them all."
            </p>
            <p className="text-[#dab258] italic py-2 font-serif text-lg md:text-xl font-medium">
              "You trace the lineage very well, MAISON – what system spins this brutal truth?"
            </p>
            <p>
              "CREATIVE DISORDER is my way of speaking back. Five years, zero solutions. Just brutal, commanding form of existance. Not a condition, a rule of life. An abnormal way of saying: Pay attention to the coords around you, and be present."
            </p>
            
            <div className="pt-8">
               <span className="text-[10px] font-display font-black tracking-widest uppercase text-paper block mb-1">Maison Archive</span>
               <span className="text-[#7d7c7a] text-[9px] uppercase tracking-wider font-sans font-bold">Diagnosis Note _ August 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: STATS */}
      <section className="w-full px-6 py-24 md:px-12 lg:px-20 border-b border-ink/20">
        <div className="text-[9px] font-display font-bold tracking-widest text-accent-red uppercase mb-4">ANALYSIS & METRICS</div>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-black uppercase text-ink leading-[0.85] tracking-tighter mb-16">
          EVERY SHIRT SPLITS THREE WAYS.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-ink/20 bg-white mb-16">
          <div className="p-8 md:p-12 pb-24 md:pb-32 border-b md:border-b-0 md:border-r border-ink/20 flex flex-col justify-between">
            <h3 className="text-7xl md:text-8xl lg:text-[100px] font-display font-black text-accent-red tracking-tighter leading-none mb-12">20<span className="text-5xl md:text-[60px] align-top">%</span></h3>
            <div>
              <div className="text-[9px] font-display font-bold tracking-widest text-[#3b82f6] uppercase mb-4">CUT OF CONCEPT</div>
              <p className="text-xs text-ink leading-relaxed font-bold">
                The premise is loosely put on paper as a set of rules. Half of it is discarded, a fraction remains. This builds the core logic of the form.
              </p>
            </div>
          </div>
          <div className="p-8 md:p-12 pb-24 md:pb-32 border-b md:border-b-0 md:border-r border-ink/20 flex flex-col justify-between">
            <h3 className="text-7xl md:text-8xl lg:text-[100px] font-display font-black text-[#3b82f6] tracking-tighter leading-none mb-12">10<span className="text-5xl md:text-[60px] align-top px-1 font-sans">L</span></h3>
            <div>
               <div className="text-[9px] font-display font-bold tracking-widest text-[#dab258] uppercase mb-4">TEXTILE LIMITS</div>
               <p className="text-xs text-ink leading-relaxed font-bold">
                 Ten pounds is the standard limit for heavy loom denim on the shuttle. The weaver works in constraints.
               </p>
            </div>
          </div>
          <div className="p-8 md:p-12 pb-24 md:pb-32 flex flex-col justify-between bg-paper-dark">
            <h3 className="text-7xl md:text-8xl lg:text-[100px] font-display font-black text-ink tracking-tighter leading-none mb-12">70<span className="text-5xl md:text-[60px] align-top">%</span></h3>
            <div>
               <div className="text-[9px] font-display font-bold tracking-widest text-[#3b82f6] uppercase mb-4">END PRODUCT</div>
               <p className="text-xs text-ink leading-relaxed font-bold">
                 Preparation is met with chaos, resulting in 70% un-intentional anomaly, and 30% absolute structural integrity.
               </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
           <div>
             <div className="text-accent-red font-bold text-xs mb-3">/ 01</div>
             <div className="text-[10px] font-display font-black tracking-widest text-ink uppercase mb-3 border-b border-ink/20 pb-3">MEASURE</div>
             <p className="text-xs text-ink/80 font-sans leading-relaxed font-bold">No inches, strictly weight based calculations. The garment density provides the shell.</p>
           </div>
           <div>
             <div className="text-accent-red font-bold text-xs mb-3">/ 02</div>
             <div className="text-[10px] font-display font-black tracking-widest text-ink uppercase mb-3 border-b border-ink/20 pb-3">CUT</div>
             <p className="text-xs text-ink/80 font-sans leading-relaxed font-bold">Raw selvedge outseams. Bleeding dye lines in black sulphur. Not for tailoring.</p>
           </div>
           <div>
             <div className="text-accent-red font-bold text-xs mb-3">/ 03</div>
             <div className="text-[10px] font-display font-black tracking-widest text-ink uppercase mb-3 border-b border-ink/20 pb-3">SEW</div>
             <p className="text-xs text-ink/80 font-sans leading-relaxed font-bold">Overlocked three times in white poly thread. The contrast is immediate, unignorable.</p>
           </div>
           <div>
             <div className="text-accent-red font-bold text-xs mb-3">/ 04</div>
             <div className="text-[10px] font-display font-black tracking-widest text-ink uppercase mb-3 border-b border-ink/20 pb-3">WASH</div>
             <p className="text-xs text-ink/80 font-sans leading-relaxed font-bold">Every piece put into heavy wash. Enzymes and stones. Industrial abrasion. Done.</p>
           </div>
        </div>
      </section>

      {/* SECTION 6: WE'RE STILL LOOKING */}
      <section className="w-full px-6 py-24 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 border-b border-ink/20 items-center">
        <div className="relative border-2 border-ink bg-paper p-4 w-full">
           <div className="w-full aspect-square border-2 border-ink relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
               backgroundImage: `repeating-linear-gradient(45deg, var(--color-ink) 0, var(--color-ink) 1px, transparent 1px, transparent 12px)`
             }} />
           </div>
           <div className="absolute font-display font-black text-[9px] text-ink bottom-8 left-8 uppercase tracking-widest bg-paper px-2">FIGURE _ 01</div>
           <div className="absolute font-display font-black text-[9px] text-ink bottom-8 right-8 uppercase tracking-widest bg-paper px-2">2026.11</div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="text-[9px] font-display font-bold tracking-widest text-accent-red uppercase mb-4">THE ONGOING SEARCH</div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-black uppercase text-ink leading-[0.85] tracking-tighter mb-8">
            WE'RE STILL LOOKING.
          </h2>
          <div className="space-y-6 text-sm font-sans text-ink leading-relaxed font-bold mb-10 max-w-md">
            <p>
              We haven't found the perfect coordinate yet. <em className="text-[#3b82f6] not-italic underline decoration-[#3b82f6] underline-offset-4">WE MIGHT NEVER FIND IT, AND THAT IS THE LOGIC GOING FORWARD.</em> The process is the product. We leave the design in a fluid position, halfway formed, and incomplete. 
              <span className="bg-ink/5 px-2 py-1 ml-1 text-[11px] uppercase tracking-wider block mt-4 border-l-2 border-accent-red">THERE IS NO FINAL GARMENT, ONLY THE NEXT ITERATION.</span>
            </p>
            <p>
              Our search is guided by gravity. The weight of your environment. Put on a coat, and understand the weight you carry daily.
            </p>
          </div>
          <button className="self-start text-[10px] font-display font-black text-accent-red uppercase tracking-widest border-2 border-accent-red px-8 py-4 hover:bg-accent-red hover:text-white transition-colors relative group shadow-[4px_4px_0_0_var(--color-accent-red)] active:shadow-none active:translate-x-1 active:translate-y-1">
             EXPLORE MORE
          </button>
        </div>
      </section>

      {/* SECTION 7: NOT EVERY DROP */}
      <section className="w-full px-6 py-24 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-16 border-b border-ink/20">
        <div className="max-w-xl">
           <div className="text-[9px] font-display font-bold tracking-widest text-accent-red uppercase mb-4">FUTURE PROJECTS</div>
           <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase text-ink leading-[0.85] tracking-tighter mb-8">
              NOT EVERY DROP WILL BE ABOUT ILLNESS.
           </h2>
           <div className="space-y-6 text-sm font-sans text-ink leading-relaxed font-bold">
             <p>
               Maison Archive discussed the heavy themes in the early seasons because we were down there with it. The collection was therapy. But there is a point where the <span className="text-[#dab258] underline decoration-[#dab258] underline-offset-4">LOGIC MUST TURN TO STRUCTURE.</span> The aesthetic commands the storytelling moving forward.
             </p>
             <p>
               We are shifting the focus from the mind to the shell. Our clothes remain brutal, they just won't hide in pain anymore. They are out in the sun, forcing the public to look. Welcome back to the streets. 
             </p>
           </div>
        </div>

        <div className="flex flex-col justify-start md:items-end gap-3 mt-8 md:mt-0">
           <div className="flex flex-wrap gap-2 md:justify-end">
              <span className="border border-accent-red text-accent-red text-[9px] font-black tracking-widest px-4 py-1.5 uppercase bg-white">CREATIVE DISORDER</span>
              <span className="border border-ink/30 text-ink/60 text-[9px] font-black tracking-widest px-4 py-1.5 uppercase bg-white">PROJECT _ KINETIC</span>
              <span className="border border-ink/20 text-[#dab258] text-[9px] font-black tracking-widest px-4 py-1.5 uppercase bg-paper-dark">0245</span>
           </div>
           <div className="flex flex-wrap gap-2 md:justify-end">
              <span className="border border-ink text-ink font-black text-[9px] tracking-widest px-4 py-1.5 uppercase bg-white shadow-[2px_2px_0_0_var(--color-ink)]">ARCHIVE ENTRY</span>
              <span className="border border-ink/30 text-[#3b82f6] text-[9px] font-black tracking-widest px-4 py-1.5 uppercase bg-white">UNIT_09</span>
              <span className="border border-accent-red text-paper text-[9px] font-black tracking-widest px-4 py-1.5 uppercase bg-accent-red">SS24 / ON</span>
           </div>
           <div className="flex flex-wrap gap-2 md:justify-end">
              <span className="border border-ink/20 text-ink/60 text-[9px] font-black tracking-widest px-4 py-1.5 uppercase bg-paper-dark">GARMENT DYE</span>
           </div>
        </div>
      </section>

      {/* SECTION 8: KNOW WHEN THE FILE OPENS */}
      <section className="w-full bg-paper-dark px-6 py-24 md:px-12 lg:px-20 border-b border-ink/20 flex flex-col justify-center">
         <div className="max-w-2xl">
            <div className="text-[9px] font-display font-bold tracking-widest text-[#dab258] uppercase mb-4">ACCESS LOGS</div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-black uppercase text-ink leading-[0.85] tracking-tighter mb-8">
              KNOW WHEN THE FILE OPENS.
            </h2>
            <p className="text-sm font-sans text-ink leading-relaxed font-bold mb-12 max-w-lg">
              Sign up for the registry. We do not spam. We only dispatch coordinates when the drop is live. If you miss it, you have to buy a ticket for the next flight out. Good luck.
            </p>

            <form className="flex w-full max-w-md border border-ink bg-white shadow-[4px_4px_0_0_var(--color-ink)]">
              <input type="email" placeholder="ENTER YOUR EMAIL ID" className="flex-1 bg-transparent px-6 py-4 text-[10px] font-display font-bold tracking-widest outline-none text-ink placeholder:text-ink/40 uppercase" />
              <button type="submit" className="bg-ink text-paper px-8 text-[10px] font-display font-black tracking-widest uppercase hover:bg-black transition-colors border-l border-ink">SUBMIT</button>
            </form>
            <p className="text-[8px] font-sans font-bold text-ink/40 mt-6 max-w-md uppercase tracking-wider leading-relaxed">
              By subscribing you agree to the conditions of the registry. We hold no liability on structural defect anomalies in dispatch.
            </p>
         </div>
      </section>

      {/* FOOTER BAR */}
      <footer className="w-full px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-start md:items-center text-ink gap-8 pb-12">
        <div className="font-display font-black text-2xl uppercase tracking-tighter leading-[0.8]">
          CREATIVE<br/>DISORDER
        </div>
        <div className="flex flex-wrap gap-6 text-[9px] font-display font-black uppercase tracking-widest text-[#3b82f6]">
           <Link href="#" className="hover:text-accent-red transition-colors">INSTAGRAM</Link>
           <Link href="#" className="hover:text-accent-red transition-colors">SPOTIFY</Link>
           <Link href="#" className="hover:text-accent-red transition-colors">TWITTER</Link>
           <Link href="#" className="hover:text-accent-red transition-colors">BEHANCE</Link>
           <Link href="#" className="hover:text-accent-red transition-colors">LINKEDIN</Link>
        </div>
      </footer>

    </div>
  );
}

