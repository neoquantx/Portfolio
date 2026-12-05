import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { X, Play, RefreshCw, AlertTriangle, CheckCircle2, Sparkles, ShoppingCart, Flame, ChefHat, Megaphone } from 'lucide-react';
import { terminalSound } from '../../utils/terminalSound';
import { negotiateDecision, paymentDecision } from '../../lib/checkoutSim';

const INGREDIENTS = ['Rice', 'Dal', 'Onion', 'Egg', 'Roti', 'Potato', 'Tomato', 'Milk', 'Bread', 'Paneer'];
const MEALS = ['Breakfast', 'Lunch', 'Snacks', 'Dinner'];

const RECIPES = [
  { name: 'Masala Egg Rice', time: '15 min', needs: ['Rice', 'Egg', 'Onion'], buy: ['Garam masala'], tag: 'One-pot' },
  { name: 'Dal Tadka + Roti', time: '25 min', needs: ['Dal', 'Roti', 'Onion', 'Tomato'], buy: ['Ghee'], tag: 'High-protein' },
  { name: 'Aloo Paratha', time: '20 min', needs: ['Potato', 'Roti'], buy: ['Curd'], tag: 'Crowd-pleaser' },
  { name: 'Paneer Bhurji + Bread', time: '12 min', needs: ['Paneer', 'Bread', 'Onion'], buy: ['Capsicum'], tag: '15-min' },
  { name: 'Tomato Rice', time: '18 min', needs: ['Rice', 'Tomato', 'Onion'], buy: ['Peanuts'], tag: 'Leftover magic' },
  { name: 'Milk Daliya', time: '15 min', needs: ['Milk'], buy: ['Daliya', 'Jaggery'], tag: 'Light' },
];

const ROASTS = [
  '“Full-stack developer” with one TODO-app and a copied navbar? Bold.',
  'This bullet says “led team” but the verbs say “watched tutorial”.',
  '“Proficient in 12 languages” — recruiter reads: fluent in none.',
  'Numbers or it did not happen. “Improved performance” by how much, bestie?',
];

export default function ProjectSimulatorModal({ project, isOpen, onClose }) {

  // --- SIM 1: SYNCSOCIO autonomous marketing ---
  const [bizType, setBizType] = useState('Cafe');
  const [bizGoal, setBizGoal] = useState('Leads');
  const [campRunning, setCampRunning] = useState(false);
  const [campaign, setCampaign] = useState(null);
  const BIZTYPES = ['Cafe', 'Salon', 'Gym', 'Boutique'];

  // --- SIM 2: payment checkout agent ---
  const PRODUCTS = [
    { id: 'p1', name: 'Aurora Hoodie', price: 899, floor: 809 },
    { id: 'p2', name: 'Neon Keyboard', price: 1499, floor: 1349 },
    { id: 'p3', name: 'Pixel Mug', price: 349, floor: 314 },
  ];
  const [cart, setCart] = useState(['p1']);
  const [offer, setOffer] = useState('');
  const [audit, setAudit] = useState(['LEDGER online · cap Rs.2000 · confirm Rs.500+ · MCP ready']);
  const [revoked, setRevoked] = useState(false);
  const [payState, setPayState] = useState('idle'); // idle|confirm|done|blocked|failed
  const cartTotal = cart.reduce((s, id) => s + (PRODUCTS.find((p) => p.id === id)?.price || 0), 0);

  // --- SIM 3: simmer ---
  const [pantry, setPantry] = useState(['Rice', 'Egg', 'Onion']);
  const [meal, setMeal] = useState('Dinner');
  const [recipes, setRecipes] = useState([]);
  const [freeLeft, setFreeLeft] = useState(3);

  // --- SIM 4: roast my resume ---
  const [bullet, setBullet] = useState('Built full-stack app using React and Node which improved performance.');
  const [jdRole, setJdRole] = useState('SDE Intern');
  const [roast, setRoast] = useState(null);

  const closeRef = useRef(null);
  const campTimerRef = useRef(null);
  useEffect(() => {
    if (isOpen) terminalSound.playCommandEnter();
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && campTimerRef.current) {
      clearTimeout(campTimerRef.current);
      campTimerRef.current = null;
      setCampRunning(false);
    }
  }, [isOpen]);
  useEffect(() => () => {
    if (campTimerRef.current) clearTimeout(campTimerRef.current);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  const pushAudit = (msg) => setAudit((p) => [...p.slice(-30), `${new Date().toLocaleTimeString()} · ${msg}`]);

  // --- sim actions ---
  const runCampaign = () => {
    terminalSound.init();
    terminalSound.playTransmissionBeep();
    setCampRunning(true);
    setCampaign(null);
    campTimerRef.current = setTimeout(() => {
      campTimerRef.current = null;
      const hooks = {
        Cafe: ['Monsoon menu drop', 'Latte-art reel', 'Weekend brunch rush'],
        Salon: ['Bridal glow package', 'Hair-spa reel', 'Festive offer rush'],
        Gym: ['Transformation story', 'Free-trial reel', 'Referral sprint'],
        Boutique: ['New drop teaser', 'Styling reel', 'Festive edit'],
      };
      const posts = (hooks[bizType] || hooks.Cafe).map((h, i) => ({
        hook: h,
        platform: i % 2 === 0 ? 'Instagram' : 'Facebook',
        slot: ['Today 6pm', 'Tomorrow 11am', 'Fri 7pm'][i],
      }));
      setCampaign({ posts, dms: 40 + bizGoal.length * 7, leads: 12 + BIZTYPES.indexOf(bizType) * 3 });
      setCampRunning(false);
      terminalSound.playSuccessChime();
    }, 1100);
  };

  const toggleCart = (id) => {
    terminalSound.init();
    terminalSound.playKeyClick();
    setCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
    setPayState('idle');
  };

  const negotiate = () => {
    terminalSound.init();
    const item = PRODUCTS.find((p) => cart.includes(p.id)) || PRODUCTS[0];
    const d = negotiateDecision({ offer, floor: item.floor, price: item.price, revoked });
    if (d.kind === 'invalid') { pushAudit('NEGOTIATE blocked \u2014 enter an offer amount first'); return; }
    if (d.kind === 'denied') { pushAudit('NEGOTIATE denied \u2014 access revoked'); terminalSound.playAccessDeniedBuzzer(); return; }
    if (d.kind === 'accepted') { pushAudit(`NEGOTIATE accepted \u2014 ${item.name} at Rs.${d.value} (floor Rs.${item.floor})`); terminalSound.playBootBleep(2); return; }
    if (d.kind === 'counter') { pushAudit(`NEGOTIATE counter \u2014 ${d.reason}`); terminalSound.playKeyClick(); return; }
    pushAudit(`NEGOTIATE note \u2014 ${d.reason}`);
  };

  const buy = () => {
    terminalSound.init();
    const d = paymentDecision({ total: cartTotal, revoked, failRequested: /faildemo/i.test(offer), confirmed: payState === 'confirm' });
    if (d.kind === 'blocked') { setPayState('blocked'); pushAudit(`PAYMENT blocked \u2014 ${d.reason}`); terminalSound.playAccessDeniedBuzzer(); return; }
    if (d.kind === 'failed') { setPayState('failed'); pushAudit(`PAYMENT failed (simulated gateway error) \u2014 ${d.reason}`); terminalSound.playAccessDeniedBuzzer(); return; }
    if (d.kind === 'invalid') { pushAudit('PAYMENT blocked \u2014 cart is empty'); return; }
    if (d.kind === 'confirm') { setPayState('confirm'); pushAudit(`GATE \u2014 ${d.reason}`); terminalSound.playBootBleep(3); return; }
    setPayState('done');
    pushAudit(`PAYMENT success \u2014 ${d.reason}`);
    terminalSound.playSuccessChime();
  };

  const resetDemo = () => {
    setCart(['p1']); setOffer(''); setRevoked(false); setPayState('idle');
    setAudit(['LEDGER online \u00b7 cap Rs.2000 \u00b7 confirm Rs.500+ \u00b7 MCP ready']);
    setCampaign(null); setCampRunning(false);
    setRecipes([]); setFreeLeft(3); setRoast(null);
    terminalSound.playKeyClick();
  };

  const cook = () => {
    terminalSound.init();
    terminalSound.playTransmissionBeep();
    const scored = RECIPES.map((r) => ({
      ...r,
      have: r.needs.filter((n) => pantry.includes(n)).length,
      miss: r.needs.filter((n) => !pantry.includes(n)),
    })).sort((a, b) => b.have - a.have).slice(0, 3);
    setRecipes(scored);
    if (freeLeft > 0) setFreeLeft((f) => f - 1);
    terminalSound.playSuccessChime();
  };

  const doRoast = () => {
    terminalSound.init();
    const words = bullet.trim().split(/\s+/).length;
    const hasNumbers = /\d/.test(bullet);
    const hasLed = /led|built|shipped|cut|grew|improved/i.test(bullet);
    let score = 72;
    if (hasNumbers) score -= 22;
    if (hasLed) score -= 10;
    if (words < 12) score += 8;
    score = Math.max(4, Math.min(98, score));
    setRoast({
      line: ROASTS[(bullet.length + jdRole.length) % ROASTS.length],
      score,
      missing: ['metrics (%)', 'action verb', jdRole === 'SDE Intern' ? 'DSA / REST keyword' : 'ownership keyword'].filter(() => true).slice(0, 3),
      rewrite: `Shipped feature with React + Node serving 200+ users; cut load time ${hasNumbers ? 'further ' : ''}35% (Lighthouse) — ${jdRole} fit.`,
      interview: '“Walk me through the hardest bug in this project — what did you measure?”',
    });
    terminalSound.playSuccessChime();
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 md:p-10 bg-black/75 backdrop-blur-xl pointer-events-auto select-none"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 25 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 25 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        role="dialog" aria-modal="true" aria-label={`${project.title} interactive demo`} className="relative w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-xl border border-white/10 shadow-2xl overflow-hidden bg-[#070b14] text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-nano-cyan/20">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <div>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold">Interactive demo — runs in your browser</span>
              <h3 className="text-lg md:text-xl font-space font-bold text-white tracking-tight">{project.title}</h3>
            </div>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close demo" className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-colors border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nano-cyan" data-hoverable="true"><X size={18} /></button>
        </div>

        <div className="p-5 md:p-8 overflow-y-auto custom-scrollbar scroll-zone flex-1 min-h-0 flex flex-col gap-6">

          {project.id === 1 && (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-space font-bold text-nano-cyan uppercase tracking-wider flex items-center gap-2"><Megaphone size={15} /> Autonomous campaign launcher</h4>
                  <p className="text-xs text-slate-400 font-mono mt-1">Pick a business + goal — agents plan, create, publish + DM</p>
                </div>
                <a href="https://syncsocio.com" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-nano-cyan/15 border border-nano-cyan/40 text-nano-cyan font-mono text-[11px] font-bold hover:bg-nano-cyan/25 transition-all" data-hoverable="true">OPEN LIVE APP →</a>
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                {BIZTYPES.map((b) => (
                  <button key={b} onClick={() => { setBizType(b); setCampaign(null); terminalSound.playKeyClick(); }}
                    className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold border transition-all ${bizType === b ? 'bg-nano-purple/30 border-nano-purple text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'}`} data-hoverable="true">{b}</button>
                ))}
                <span className="text-slate-500 font-mono text-xs mx-1">goal →</span>
                {['Followers', 'Leads', 'Sales'].map((g) => (
                  <button key={g} onClick={() => { setBizGoal(g); setCampaign(null); terminalSound.playKeyClick(); }}
                    className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold border transition-all ${bizGoal === g ? 'bg-nano-cyan/20 border-nano-cyan text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'}`} data-hoverable="true">{g}</button>
                ))}
              </div>
              <button onClick={runCampaign} disabled={campRunning}
                className="w-full py-2.5 rounded-lg bg-nano-cyan text-slate-950 font-bold font-mono text-xs hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50" data-hoverable="true">
                {campRunning ? <><RefreshCw size={14} className="animate-spin" /> AGENTS WORKING — PLANNING + CREATIVES…</> : <><Sparkles size={14} /> LAUNCH AUTONOMOUS CAMPAIGN →</>}
              </button>
              {campaign && (
                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-nano-cyan/10 border border-nano-cyan/30 text-center"><div className="font-bold text-white text-lg">{campaign.posts.length}</div><div className="text-[10px] text-slate-400">POSTS QUEUED</div></div>
                    <div className="p-3 rounded-xl bg-nano-purple/10 border border-nano-purple/30 text-center"><div className="font-bold text-white text-lg">{campaign.dms}</div><div className="text-[10px] text-slate-400">DMS AUTOMATED</div></div>
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center"><div className="font-bold text-emerald-300 text-lg">+{campaign.leads}</div><div className="text-[10px] text-slate-400">LEADS THIS WEEK</div></div>
                  </div>
                  {campaign.posts.map((ps, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-xs flex items-center justify-between gap-2">
                      <div><span className="font-bold text-white font-space text-sm">{ps.hook}</span><div className="text-[10px] text-slate-400 mt-0.5">AI creative · {ps.platform} · {ps.slot} · goal: {bizGoal}</div></div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold whitespace-nowrap">SCHEDULED ✓</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {project.id === 2 && (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <h4 className="text-sm font-space font-bold text-nano-cyan uppercase tracking-wider flex items-center gap-2"><ShoppingCart size={15} /> Bounded checkout · cap Rs.2000</h4>
                <div className="mt-1 h-2 rounded bg-white/10 overflow-hidden">
                  <div className={`h-full transition-all ${cartTotal > 2000 ? 'bg-rose-500' : 'bg-nano-cyan'}`} style={{ width: `${Math.min(100, (cartTotal / 2000) * 100)}%` }} />
                </div>
                <p className="text-[11px] font-mono text-slate-400 mt-1">Cart Rs.{cartTotal} / Rs.2000 {revoked && '· REVOKED'}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {PRODUCTS.map((pd) => (
                  <button key={pd.id} onClick={() => toggleCart(pd.id)}
                    className={`p-3 rounded-xl border text-left font-mono text-xs transition-all ${cart.includes(pd.id) ? 'bg-nano-cyan/15 border-nano-cyan text-white' : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'}`} data-hoverable="true">
                    <div className="font-bold">{pd.name}</div>
                    <div className="text-[11px] opacity-80">Rs.{pd.price} · floor Rs.{pd.floor}</div>
                    <div className="text-[10px] mt-1 font-bold">{cart.includes(pd.id) ? '✓ IN CART' : '+ ADD'}</div>
                  </button>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="Offer Rs… or type faildemo to test failure"
                  className="flex-1 px-3 py-2 rounded-lg bg-black/50 border border-white/15 font-mono text-xs text-white outline-none focus:border-nano-cyan" />
                <button onClick={negotiate} className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-xs font-bold transition-all" data-hoverable="true">NEGOTIATE</button>
                <button onClick={buy} className="px-4 py-2 rounded-lg bg-nano-cyan text-slate-950 font-mono text-xs font-bold hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all" data-hoverable="true">
                  {payState === 'confirm' ? 'CONFIRM Rs.' + cartTotal : 'BUY NOW →'}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <button onClick={() => { setRevoked((r) => !r); pushAudit(revoked ? 'Access restored by user' : 'Access REVOKED — further payments blocked'); }} className={`px-3 py-1.5 rounded-lg font-bold ${revoked ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}`} data-hoverable="true">
                  {revoked ? 'RESTORE ACCESS' : 'REVOKE ACCESS'}
                </button>
                {payState === 'done' && <span className="text-emerald-400 font-bold flex items-center gap-1"><CheckCircle2 size={13} /> SEALED ✓</span>}
                {payState === 'blocked' && <span className="text-rose-400 font-bold flex items-center gap-1"><AlertTriangle size={13} /> BLOCKED — see audit</span>}
                {payState === 'failed' && <span className="text-amber-300 font-bold">GATEWAY FAIL (simulated) — calm retry, no trace leaked</span>}
              </div>
              <div className="p-3 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] max-h-32 overflow-y-auto space-y-1 custom-scrollbar">
                {audit.map((a, i) => <div key={i} className="text-slate-300">{a}</div>)}
              </div>
            </div>
          )}
          {project.id === 3 && (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-sm font-space font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2"><ChefHat size={15} /> What is in your fridge? (Simulated recognition \u2014 pick ingredients)</h4>
                <span className="font-mono text-[11px] px-2 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-200 font-bold">{freeLeft > 0 ? `${freeLeft} free meals left` : 'Rs.99/year after trial'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {INGREDIENTS.map((ing) => (
                  <button key={ing} onClick={() => setPantry((p) => (p.includes(ing) ? p.filter((x) => x !== ing) : [...p, ing]))}
                    className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold border transition-all ${pantry.includes(ing) ? 'bg-amber-500/25 border-amber-400 text-amber-100' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'}`} data-hoverable="true">
                    {pantry.includes(ing) ? '✓ ' : '+ '}{ing}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                {MEALS.map((m) => (
                  <button key={m} onClick={() => setMeal(m)} className={`px-3 py-1 rounded-lg font-mono text-[11px] font-bold ${meal === m ? 'bg-nano-cyan text-slate-950' : 'bg-white/5 text-slate-400'}`} data-hoverable="true">{m}</button>
                ))}
                <button onClick={cook} className="ml-auto px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-mono text-xs font-bold hover:shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all flex items-center gap-2" data-hoverable="true"><Play size={13} /> COOK 3 IDEAS →</button>
              </div>
              {recipes.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {recipes.map((r, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-xs">
                      <div className="text-[10px] text-amber-300 font-bold">#{i + 1} FEWEST EXTRAS · {r.time}</div>
                      <div className="font-bold text-white text-sm font-space mt-0.5">{r.name}</div>
                      <div className="text-[10px] text-slate-400 mt-1">Have: {r.needs.filter((n) => pantry.includes(n)).join(', ') || '—'}</div>
                      <div className="text-[10px] text-rose-300">Buy: {r.miss.join(', ') || 'nothing 🎉'}</div>
                      <div className="mt-1 inline-block text-[10px] px-2 py-0.5 rounded bg-nano-cyan/15 border border-nano-cyan/30 text-nano-cyan font-bold">{r.tag} · {meal}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {project.id === 4 && (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <h4 className="text-sm font-space font-bold text-rose-300 uppercase tracking-wider flex items-center gap-2"><Flame size={15} /> Brutally honest, constructively useful (Simulated analysis \u2014 illustrative score, not a validated hiring prediction)</h4>
                <div className="flex flex-col sm:flex-row gap-2 mt-3">
                  <textarea value={bullet} onChange={(e) => setBullet(e.target.value)} rows={2}
                    className="flex-1 px-3 py-2 rounded-lg bg-black/50 border border-white/15 font-mono text-xs text-white outline-none focus:border-rose-400" />
                  <div className="flex sm:flex-col gap-2">
                    {['SDE Intern', 'ML Intern', 'Frontend'].map((r) => (
                      <button key={r} onClick={() => setJdRole(r)} className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold whitespace-nowrap ${jdRole === r ? 'bg-rose-500 text-white' : 'bg-white/5 text-slate-400'}`} data-hoverable="true">{r}</button>
                    ))}
                  </div>
                </div>
                <button onClick={doRoast} className="mt-3 w-full py-2.5 rounded-lg bg-rose-500 text-white font-mono text-xs font-bold hover:shadow-[0_0_15px_rgba(244,63,94,0.5)] transition-all flex items-center justify-center gap-2" data-hoverable="true"><Flame size={14} /> ROAST ME →</button>
              </div>
              {roast && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40">
                    <div className="text-rose-300 font-bold mb-1">THE ROAST</div>
                    <p className="text-white">{roast.line}</p>
                    <div className="mt-2 h-2 rounded bg-white/10 overflow-hidden"><div className="h-full bg-gradient-to-r from-amber-400 to-rose-500" style={{ width: `${roast.score}%` }} /></div>
                    <div className="text-[11px] mt-1 text-slate-300">Rejection-risk <span className="font-bold text-white">{roast.score}/100</span> (lower = safer)</div>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40">
                    <div className="text-emerald-300 font-bold mb-1">THE FIX</div>
                    <p className="text-slate-200 text-[11px]">{roast.rewrite}</p>
                    <div className="text-[10px] text-slate-400 mt-2">Missing: {roast.missing.join(' · ')}</div>
                    <div className="text-[11px] text-amber-200 mt-1">Likely Q: {roast.interview}</div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        <div className="px-6 py-3 bg-slate-900/90 border-t border-white/10 flex items-center justify-between font-mono text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /><span>Interactive Web Environment</span></span>
          <button type="button" onClick={resetDemo} data-hoverable="true" className="px-2.5 py-1 rounded-md border border-white/15 font-bold hover:bg-white/10">Reset demo</button>
          <a href={project.github} target="_blank" rel="noreferrer" className="text-nano-cyan hover:underline font-bold flex items-center gap-1">Inspect GitHub Source &rarr;</a>
        </div>
      </motion.div>
    </motion.div>
  );
}
