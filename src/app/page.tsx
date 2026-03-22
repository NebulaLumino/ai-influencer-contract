"use client"; import { useState } from "react";
const DELIVERABLES = ["Sponsored Post (Feed)", "Sponsored Reel/Short-form Video", "Story Series", "Long-form Video (YouTube)", "Blog Post / Review", "Multi-post Campaign", "Live Stream / Takeover"];
const COMPENSATION_TYPES = ["Flat fee", "Fee + Product", "Product only", "Revenue share", "Affiliate-based", "Monthly retainer"];
const RIGHTS_OPTIONS = ["No usage rights", "Social media only (30 days)", "Social media only (6 months)", "Social + paid ads (30 days)", "Social + paid ads (6 months)", "Full buyout (perpetual)"];
function renderMarkdown(text: string) { return text.split("\n").map((line, i) => { const t = line.trim(); if (t.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{t.replace("## ","")}</h2>; if (t.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-rose-300 mt-4 mb-2">{t.replace("### ","")}</h3>; if (t.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{t.replace("- ","")}</li>; if (/^\d+\.\s/.test(t)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{t.replace(/^\d+\.\s/,"")}</li>; if (t === "") return <div key={i} className="h-2" />; return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{t}</p>; }); }
export default function Home() {
  const [brandName, setBrandName] = useState(""); const [influencerName, setInfluencerName] = useState("");
  const [platform, setPlatform] = useState("Instagram"); const [deliverableType, setDeliverableType] = useState(DELIVERABLES[0]);
  const [compensation, setCompensation] = useState(""); const [usageRights, setUsageRights] = useState(RIGHTS_OPTIONS[2]);
  const [exclusivityPeriod, setExclusivityPeriod] = useState("No exclusivity"); const [campaignDuration, setCampaignDuration] = useState("4 weeks");
  const [result, setResult] = useState(""); const [loading, setLoading] = useState(false); const [error, setError] = useState(""); const [done, setDone] = useState(false);
  const generate = async () => { if (!brandName.trim() || !influencerName.trim()) { setError("Brand name and influencer name are required."); return; } setLoading(true); setError(""); setResult(""); setDone(false); try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ brandName, influencerName, platform, deliverableType, compensation, usageRights, exclusivityPeriod, campaignDuration, FTCCompliant: "Yes" }) }); const data = await res.json(); if (!res.ok) { setError(data.error || "Generation failed."); return; } setResult(data.result); setDone(true); } catch { setError("Failed to connect."); } finally { setLoading(false); } };
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur"><div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3"><span className="text-3xl">📝</span><div><h1 className="text-xl font-bold text-white">AI Influencer Contract Generator</h1><p className="text-xs text-slate-400">Contracts · FTC · Usage rights · DeepSeek</p></div></div></header>
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center"><h2 className="text-3xl font-extrabold text-white">Draft Professional Influencer Contracts 📝</h2><p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Enter partnership details → get a complete influencer contract with deliverables, payment terms, and legal clauses.</p></div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-white font-semibold text-sm block mb-2">🏢 Brand Name *</label><input value={brandName} onChange={(e)=>setBrandName(e.target.value)} placeholder="e.g. GlowBar Cosmetics" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">🌟 Influencer Name *</label><input value={influencerName} onChange={(e)=>setInfluencerName(e.target.value)} placeholder="e.g. SarahFit Lifestyle" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-400"/></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-white font-semibold text-sm block mb-2">📱 Platform</label><input value={platform} onChange={(e)=>setPlatform(e.target.value)} placeholder="e.g. Instagram, TikTok, YouTube" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">📦 Deliverable Type</label><select value={deliverableType} onChange={(e)=>setDeliverableType(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400">{DELIVERABLES.map(d=><option key={d} value={d}>{d}</option>)}</select></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-white font-semibold text-sm block mb-2">💰 Compensation</label><input value={compensation} onChange={(e)=>setCompensation(e.target.value)} placeholder="e.g. $2,500 + free products" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">📜 Usage Rights</label><select value={usageRights} onChange={(e)=>setUsageRights(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400">{RIGHTS_OPTIONS.map(r=><option key={r} value={r}>{r}</option>)}</select></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-white font-semibold text-sm block mb-2">🔒 Exclusivity</label><input value={exclusivityPeriod} onChange={(e)=>setExclusivityPeriod(e.target.value)} placeholder="e.g. No exclusivity / 30 days in category" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-400"/></div>
            <div><label className="text-white font-semibold text-sm block mb-2">⏱️ Campaign Duration</label><input value={campaignDuration} onChange={(e)=>setCampaignDuration(e.target.value)} placeholder="e.g. 4 weeks" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-400"/></div>
          </div>
          <button onClick={generate} disabled={loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">{loading ? <><span className="animate-spin text-xl">⚙️</span> Drafting contract...</> : <><span>📝</span> Generate Influencer Contract</>}</button>
        </div>
        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}
        {done && result && (<div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"><div className="flex items-center justify-between px-5 py-4 bg-rose-500/10 border-b border-rose-500/20"><div className="flex items-center gap-3"><span className="text-2xl">📝</span><p className="text-rose-300 font-bold text-sm">Influencer Partnership Contract</p></div><button onClick={()=>navigator.clipboard?.writeText(result)} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">📋 Copy</button></div><div className="px-6 py-5">{renderMarkdown(result)}</div></div>)}
        <p className="text-center text-xs text-slate-600">AI Influencer Contract Generator · {new Date().getFullYear()} · DeepSeek</p>
      </div>
    </main>
  );
}
