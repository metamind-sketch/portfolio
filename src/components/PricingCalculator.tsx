import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, Check, ArrowRight, HelpCircle, Sparkles, MessageSquare, ShieldCheck, Clock } from 'lucide-react';

interface PricingCalculatorProps {
  onBookWithPackage: (packageDetails: string) => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({ onBookWithPackage }) => {
  const [format, setFormat] = useState<'shorts' | 'long' | 'mix'>('shorts');
  const [volume, setVolume] = useState<number>(8); // monthly videos count

  // Add-ons checkboxes
  const [includeThumbnails, setIncludeThumbnails] = useState(true);
  const [includeMetadata, setIncludeMetadata] = useState(false);
  const [includeScripts, setIncludeScripts] = useState(false);
  const [priorityTurnaround, setPriorityTurnaround] = useState(false);

  // Computed rates
  const [basePricePerVideo, setBasePricePerVideo] = useState(120);
  const [totalPrice, setTotalPrice] = useState(0);

  // Recalculate base rate and total whenever inputs change
  useEffect(() => {
    let rate = 120; // default Shorts
    if (format === 'long') rate = 280;
    if (format === 'mix') rate = 360;

    setBasePricePerVideo(rate);

    let videoAddonCost = 0;
    if (includeThumbnails) videoAddonCost += 40; // $40 per thumbnail
    if (includeMetadata) videoAddonCost += 20;   // $20 per SEO metadata
    if (includeScripts) videoAddonCost += 50;    // $50 per hook/scriptwriting

    let subTotal = (rate + videoAddonCost) * volume;

    if (priorityTurnaround) {
      subTotal = subTotal * 1.15; // 15% priority speed markup
    }

    setTotalPrice(Math.round(subTotal));
  }, [format, volume, includeThumbnails, includeMetadata, includeScripts, priorityTurnaround]);

  const handleBookNow = () => {
    const formattedAddons = [];
    if (includeThumbnails) formattedAddons.push('Custom Thumbnails');
    if (includeMetadata) formattedAddons.push('SEO Copywriting');
    if (includeScripts) formattedAddons.push('Hook Scriptwriting');
    if (priorityTurnaround) formattedAddons.push('24h Expedited Turnaround');

    const formatLabel = format === 'shorts' ? 'Shorts & Reels' : format === 'long' ? 'YouTube Widescreen Longs' : 'Hybrid Mix Bundle';
    const configSummary = `Interested in the ${formatLabel} package. Vol: ${volume} videos/mo. Addons: ${formattedAddons.join(', ') || 'None'}. Estimated cost: $${totalPrice}/mo.`;
    
    onBookWithPackage(configSummary);
  };

  return (
    <section id="pricing" className="py-24 bg-neutral-100 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0066CC]/10 text-[#0066CC] rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" /> Pricing Estimator
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-neutral-900">
            Design your custom monthly
            <br />
            <span className="font-serif italic font-normal text-[#66CC00] lowercase">editing retainer</span>
          </h2>
          <p className="text-neutral-500 text-sm md:text-base mt-4 max-w-xl mx-auto">
            No long term contracts. Adjust your format, video quantity, and premium add-ons to calculate your custom subscription instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Settings (Lg: 7cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200/60 p-6 sm:p-8 flex flex-col gap-8 shadow-xs">
            
            {/* 1. Format Selection */}
            <div>
              <h3 className="text-sm font-extrabold text-neutral-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <span className="text-neutral-300">01.</span> Select Video Format
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setFormat('shorts')}
                  className={`border p-4 rounded-xl text-left transition-all cursor-pointer ${format === 'shorts' ? 'border-[#0066CC] bg-[#0066CC]/5 shadow-[0_4px_15px_rgba(0,102,204,0.08)]' : 'border-neutral-200 hover:border-neutral-300'}`}
                >
                  <span className="block font-sans font-extrabold text-neutral-800 text-sm">Shorts & Reels</span>
                  <span className="block text-neutral-400 text-[10px] mt-1">Portrait (9:16) • Under 60s</span>
                  <span className="block font-mono font-bold text-xs text-[#0066CC] mt-3">$120 / video</span>
                </button>

                <button
                  onClick={() => setFormat('long')}
                  className={`border p-4 rounded-xl text-left transition-all cursor-pointer ${format === 'long' ? 'border-[#0066CC] bg-[#0066CC]/5 shadow-[0_4px_15px_rgba(0,102,204,0.08)]' : 'border-neutral-200 hover:border-neutral-300'}`}
                >
                  <span className="block font-sans font-extrabold text-neutral-800 text-sm">YouTube Long</span>
                  <span className="block text-neutral-400 text-[10px] mt-1">Landscape (16:9) • Under 15m</span>
                  <span className="block font-mono font-bold text-xs text-[#0066CC] mt-3">$280 / video</span>
                </button>

                <button
                  onClick={() => setFormat('mix')}
                  className={`border p-4 rounded-xl text-left transition-all cursor-pointer ${format === 'mix' ? 'border-[#0066CC] bg-[#0066CC]/5 shadow-[0_4px_15px_rgba(0,102,204,0.08)]' : 'border-neutral-200 hover:border-neutral-300'}`}
                >
                  <span className="block font-sans font-extrabold text-neutral-800 text-sm">Hybrid Mix</span>
                  <span className="block text-neutral-400 text-[10px] mt-1">Shorts + Widescreen Bundles</span>
                  <span className="block font-mono font-bold text-xs text-[#0066CC] mt-3">$360 / pack</span>
                </button>
              </div>
            </div>

            {/* 2. Volume Slide Bar */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-extrabold text-neutral-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="text-neutral-300">02.</span> Monthly Video Volume
                </h3>
                <span className="bg-[#0066CC] text-white text-xs font-bold px-3 py-1 rounded-full font-mono">
                  {volume} Videos / month
                </span>
              </div>
              
              {/* Custom styled range slider */}
              <div className="relative mt-2">
                <input
                  type="range"
                  min="4"
                  max="30"
                  step="2"
                  value={volume}
                  onChange={(e) => setVolume(parseInt(e.target.value))}
                  className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-ew-resize accent-[#0066CC] border border-neutral-200"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-mono font-bold mt-3 px-1">
                  <span>4 Videos (Starter)</span>
                  <span>12 Videos (Regular)</span>
                  <span>20 Videos (Professional)</span>
                  <span>30 Videos (Daily Grind)</span>
                </div>
              </div>
            </div>

            {/* 3. Premium Addons */}
            <div>
              <h3 className="text-sm font-extrabold text-neutral-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <span className="text-neutral-300">03.</span> Premium Add-ons
              </h3>
              
              <div className="space-y-3">
                {/* Addon 1 */}
                <label className="flex items-center justify-between border border-neutral-150 p-3.5 rounded-xl cursor-pointer hover:bg-neutral-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={includeThumbnails}
                      onChange={(e) => setIncludeThumbnails(e.target.checked)}
                      className="w-4 h-4 rounded text-[#0066CC] accent-[#0066CC] mt-1 cursor-pointer"
                    />
                    <div>
                      <span className="block font-bold text-neutral-800 text-xs sm:text-sm">High-CTR Clickable Thumbnails</span>
                      <span className="block text-neutral-400 text-[10px] sm:text-xs">Custom visual mockups with high text readability</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-neutral-500 whitespace-nowrap ml-4">+$40 / vid</span>
                </label>

                {/* Addon 2 */}
                <label className="flex items-center justify-between border border-neutral-150 p-3.5 rounded-xl cursor-pointer hover:bg-neutral-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={includeMetadata}
                      onChange={(e) => setIncludeMetadata(e.target.checked)}
                      className="w-4 h-4 rounded text-[#0066CC] accent-[#0066CC] mt-1 cursor-pointer"
                    />
                    <div>
                      <span className="block font-bold text-neutral-800 text-xs sm:text-sm">SEO Copywriting & Descriptions</span>
                      <span className="block text-neutral-400 text-[10px] sm:text-xs">Optimized descriptions, smart tags, and chapter links</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-neutral-500 whitespace-nowrap ml-4">+$20 / vid</span>
                </label>

                {/* Addon 3 */}
                <label className="flex items-center justify-between border border-neutral-150 p-3.5 rounded-xl cursor-pointer hover:bg-neutral-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={includeScripts}
                      onChange={(e) => setIncludeScripts(e.target.checked)}
                      className="w-4 h-4 rounded text-[#0066CC] accent-[#0066CC] mt-1 cursor-pointer"
                    />
                    <div>
                      <span className="block font-bold text-neutral-800 text-xs sm:text-sm">Hook Optimization & Scriptwriting</span>
                      <span className="block text-neutral-400 text-[10px] sm:text-xs">We analyze your raw idea and rewrite the hook for maximum retention</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-neutral-500 whitespace-nowrap ml-4">+$50 / vid</span>
                </label>

                {/* Addon 4 */}
                <label className="flex items-center justify-between border border-neutral-150 p-3.5 rounded-xl cursor-pointer hover:bg-neutral-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={priorityTurnaround}
                      onChange={(e) => setPriorityTurnaround(e.target.checked)}
                      className="w-4 h-4 rounded text-[#0066CC] accent-[#0066CC] mt-1 cursor-pointer"
                    />
                    <div>
                      <span className="block font-bold text-neutral-800 text-xs sm:text-sm">Expedited 24h Turnaround Priority</span>
                      <span className="block text-neutral-400 text-[10px] sm:text-xs">Bypasses editing queue for ultra-fast deliveries</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#66CC00] whitespace-nowrap ml-4">+15% total</span>
                </label>
              </div>
            </div>

          </div>

          {/* Right Column: Invoice Summary Card (Lg: 5cols) */}
          <div className="lg:col-span-5 bg-charcoal text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-neutral-800 relative shadow-lg overflow-hidden">
            
            {/* Tech grid decoration */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-5 mb-6">
                <div>
                  <h4 className="font-sans font-extrabold text-neutral-100 text-base">Retainer Summary</h4>
                  <p className="text-neutral-400 text-[11px] mt-0.5">ESTIMATED INVESTMENT SHEET</p>
                </div>
                <div className="bg-[#0066CC]/10 text-[#0066CC] font-bold text-xs px-2.5 py-1 rounded-md border border-[#0066CC]/20 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> NO CONTRACTS
                </div>
              </div>

              {/* Invoice breakdown list */}
              <div className="space-y-4 text-xs font-mono text-neutral-400 mb-8">
                <div className="flex justify-between items-center">
                  <span>BASE {format.toUpperCase()} RATE:</span>
                  <span className="text-neutral-100 font-bold">${basePricePerVideo} / video</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span>MONTHLY QUANTITY:</span>
                  <span className="text-neutral-100 font-bold">{volume} videos</span>
                </div>

                {includeThumbnails && (
                  <div className="flex justify-between items-center text-neutral-500">
                    <span>+ HIGH-CTR THUMBNAILS:</span>
                    <span className="text-neutral-300 font-bold">$40 x {volume}</span>
                  </div>
                )}

                {includeMetadata && (
                  <div className="flex justify-between items-center text-neutral-500">
                    <span>+ SEO METADATA:</span>
                    <span className="text-neutral-300 font-bold">$20 x {volume}</span>
                  </div>
                )}

                {includeScripts && (
                  <div className="flex justify-between items-center text-neutral-500">
                    <span>+ HOOK SCRIPTWRITING:</span>
                    <span className="text-neutral-300 font-bold">$50 x {volume}</span>
                  </div>
                )}

                {priorityTurnaround && (
                  <div className="flex justify-between items-center text-neutral-500">
                    <span>+ 24H PRIORITY QUEUE:</span>
                    <span className="text-neutral-300 font-bold">+15% Total</span>
                  </div>
                )}

                {/* Retainer Perks checklist */}
                <div className="border-t border-neutral-800 pt-5 mt-6 space-y-3 font-sans text-neutral-300">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#66CC00] shrink-0 mt-0.5" />
                    <span className="text-xs">Dedicated Account Manager & Senior Editor</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#66CC00] shrink-0 mt-0.5" />
                    <span className="text-xs">Unlimited Revisions & Comments Portal</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#66CC00] shrink-0 mt-0.5" />
                    <span className="text-xs">Continuous Sync (Slack/Discord channels)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Output */}
            <div className="relative z-10 border-t border-neutral-800 pt-6 mt-6">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase font-mono font-bold tracking-wider">TOTAL ESTIMATED RETAINER</div>
                  <div className="text-xs text-neutral-400 font-bold mt-0.5">Flexible monthly subscription</div>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-sans font-black text-[#66CC00]">${totalPrice}</span>
                  <span className="text-xs text-neutral-500 font-bold block mt-0.5">/ month</span>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full bg-[#0066CC] hover:bg-[#0066CC]/90 text-white font-extrabold text-sm py-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_20px_rgba(0,102,204,0.3)] active:scale-98"
              >
                <span>Secure This Configuration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default PricingCalculator;
