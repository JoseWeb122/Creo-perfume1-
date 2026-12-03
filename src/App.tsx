import { useEffect, useRef, useState } from "react";

/* ---------- DATA ---------- */
const PRODUCTS = [
  { id:1, no:"No. 01", name:"GOLDEN HOUR", notes:"Warm • Amber • Vanilla", family:"Warm Amber", price:148, img:"https://images.pexels.com/photos/11216292/pexels-photo-11216292.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Sun-warmed amber wrapped in Madagascar vanilla and a whisper of smoked honey. Golden, intimate, unforgettable.", top:"Bergamot, Saffron", heart:"Amber, Vanilla Orchid", base:"Sandalwood, Musk", tag:"Bestseller" },
  { id:2, no:"No. 02", name:"AFTER RAIN", notes:"Fresh • Green • Mineral", family:"Fresh Green", price:138, img:"https://images.pexels.com/photos/11711821/pexels-photo-11711821.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Petrichor and vetiver over wet stone and fig leaf. Clean, quiet, cinematic — like the first breath after a storm.", top:"Rain Accord, Bergamot", heart:"Fig Leaf, Vetiver", base:"Mineral Musk, Cedar", tag:"New" },
  { id:3, no:"No. 03", name:"VELVET WOODS", notes:"Woody • Warm • Smoky", family:"Woody", price:158, img:"https://images.pexels.com/photos/11711835/pexels-photo-11711835.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Cedarwood and smoked oud softened by iris and suede. Deep, velvety, made for evenings that linger.", top:"Cardamom, Pink Pepper", heart:"Cedarwood, Iris", base:"Smoked Oud, Suede", tag:"Limited" },
  { id:4, no:"No. 04", name:"CITRUS THEORY", notes:"Citrus • Bright • Clean", family:"Citrus", price:128, img:"https://images.pexels.com/photos/11711830/pexels-photo-11711830.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Sparkling bergamot, neroli and white tea. Bright without sharpness — pure light, bottled.", top:"Bergamot, Yuzu", heart:"Neroli, White Tea", base:"White Musk", tag:"Iconic" },
  { id:5, no:"No. 05", name:"JASMINE NOIR", notes:"Floral • Powdery • Musk", family:"Floral", price:152, img:"https://images.pexels.com/photos/29395415/pexels-photo-29395415.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Night jasmine and tuberose over soft musk. Romantic, powdery, quietly seductive.", top:"Jasmine Sambac", heart:"Tuberose, Rose", base:"Musk, Tonka", tag:"" },
  { id:6, no:"No. 06", name:"SPICE ATELIER", notes:"Spicy • Warm • Gourmand", family:"Spicy", price:162, img:"https://images.pexels.com/photos/36779953/pexels-photo-36779953.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Black pepper, cinnamon bark and tonka bean. A warm embrace with an edge.", top:"Black Pepper, Cinnamon", heart:"Tonka, Clove", base:"Vanilla, Benzoin", tag:"" },
  { id:7, no:"No. 07", name:"ROSE STUDIO", notes:"Floral • Fresh • Romantic", family:"Floral", price:145, img:"https://images.pexels.com/photos/32630382/pexels-photo-32630382.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Damask rose, peony and lychee. Fresh-cut and luminous — romance, reimagined.", top:"Lychee, Peony", heart:"Damask Rose", base:"Musk, Blond Wood", tag:"" },
  { id:8, no:"No. 08", name:"CREO SIGNATURE", notes:"Woody • Citrus • Musk", family:"Signature", price:175, img:"https://images.pexels.com/photos/11711826/pexels-photo-11711826.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", desc:"Our house signature. Bergamot, cedar and musk in perfect balance. Unmistakably Creo.", top:"Bergamot, Grapefruit", heart:"Cedarwood, Jasmine", base:"Musk, Amberwood", tag:"Signature" },
];

const INGREDIENTS = [
  { name:"BERGAMOT", cat:"CITRUS", char:"Bright • Sparkling", desc:"Italian bergamot — sunlit, slightly bitter, endlessly elegant. The first breath of every great composition.", img:"https://images.pexels.com/photos/5968230/pexels-photo-5968230.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { name:"VANILLA", cat:"GOURMAND", char:"Warm • Creamy", desc:"Madagascar vanilla pods, macerated for depth. Warmth that lingers like a memory.", img:"https://images.pexels.com/photos/40478254/pexels-photo-40478254.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { name:"CEDARWOOD", cat:"WOODY", char:"Dry • Elegant", desc:"Atlas cedar — dry, refined, architectural. The backbone of modern perfumery.", img:"https://images.pexels.com/photos/18680598/pexels-photo-18680598.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { name:"JASMINE", cat:"FLORAL", char:"Luminous • Intoxicating", desc:"Night-blooming jasmine, picked at dawn. Luminous and quietly intoxicating.", img:"https://images.pexels.com/photos/31717502/pexels-photo-31717502.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { name:"SANDALWOOD", cat:"WOODY", char:"Creamy • Soft", desc:"Mysore sandalwood — creamy, meditative, impossibly soft. Pure luxury.", img:"https://images.pexels.com/photos/29172135/pexels-photo-29172135.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { name:"MUSK", cat:"MUSK", char:"Clean • Skin-like", desc:"White musk — clean, skin-like, intimate. The scent of closeness.", img:"https://images.pexels.com/photos/27892756/pexels-photo-27892756.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { name:"CITRUS", cat:"CITRUS", char:"Fresh • Zesty", desc:"Yuzu, grapefruit, neroli — a chorus of citrus, bright and joyful.", img:"https://images.pexels.com/photos/18038798/pexels-photo-18038798.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  { name:"ROSE", cat:"FLORAL", char:"Romantic • Velvety", desc:"Damask rose — velvety, romantic, timeless. 300 roses in every bottle.", img:"https://images.pexels.com/photos/36203731/pexels-photo-36203731.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
];

const EXPERIENCES = [
  { n:"01", title:"WALK-IN PERFUMERY", sub:"Create your own fragrance in the studio.", desc:"Explore scent families, experiment with notes, and create a personalized fragrance with guidance from a professional perfumer.", cta:"DISCOVER WALK-IN", img:"https://images.pexels.com/photos/8450107/pexels-photo-8450107.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", price:"From $85 / guest" },
  { n:"02", title:"PRIVATE EVENTS", sub:"Make your celebration unforgettable.", desc:"Perfect for birthdays, bridal events, corporate gatherings, private parties, and special occasions.", cta:"PLAN YOUR EVENT", img:"https://images.pexels.com/photos/16985161/pexels-photo-16985161.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", price:"Custom packages" },
  { n:"03", title:"OFF-SITE ACTIVATIONS", sub:"Bring the perfume bar to your event.", desc:"An immersive fragrance experience at museums, corporate events, brand activations, and celebrations.", cta:"BRING THE EXPERIENCE", img:"https://images.pexels.com/photos/29591857/pexels-photo-29591857.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", price:"On-location studio" },
  { n:"04", title:"WHOLESALE", sub:"Bring Creo to your customers.", desc:"A dedicated B2B experience for retailers, hospitality businesses, boutiques, and strategic partners.", cta:"EXPLORE WHOLESALE", img:"https://images.pexels.com/photos/8450122/pexels-photo-8450122.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", price:"B2B partnership" },
];

/* ---------- HOOKS ---------- */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }), { threshold: 0.12 });
    document.querySelectorAll(".reveal,.reveal-left,.reveal-right").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => { const h = () => setY(window.scrollY); window.addEventListener("scroll", h, { passive: true }); h(); return () => window.removeEventListener("scroll", h); }, []);
  return y;
}

/* ---------- APP ---------- */
export default function App() {
  useReveal();
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState<{p:any,q:number}[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quick, setQuick] = useState<any>(null);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState("");
  const [cursor, setCursor] = useState<{mode:string,label:string}>({mode:"",label:""});
  const [bookingOpen, setBookingOpen] = useState(false);
  const [eventOpen, setEventOpen] = useState(false);
  const [wholesaleOpen, setWholesaleOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [filter, setFilter] = useState("All");
  const [scents, setScents] = useState<string[]>([]);
  const [heroPos, setHeroPos] = useState({x:0,y:0});
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  /* custom cursor follow */
  useEffect(() => {
    const move = (e: MouseEvent) => { if (cursorRef.current) { cursorRef.current.style.left = e.clientX + "px"; cursorRef.current.style.top = e.clientY + "px"; } };
    window.addEventListener("mousemove", move); return () => window.removeEventListener("mousemove", move);
  }, []);

  const setCur = (mode:string,label:string) => setCursor({mode,label});
  const clearCur = () => setCursor({mode:"",label:""});

  const addToCart = (p:any, q=1) => {
    setCart(prev => { const ex = prev.find(i=>i.p.id===p.id); if(ex) return prev.map(i=>i.p.id===p.id?{...i,q:i.q+q}:i); return [...prev,{p,q}]; });
    setToast(`${p.name} added to your collection`); setTimeout(()=>setToast(""),2600);
  };
  const cartCount = cart.reduce((a,i)=>a+i.q,0);
  const cartTotal = cart.reduce((a,i)=>a+i.p.price*i.q,0);

  const onHeroMove = (e: React.MouseEvent) => {
    const r = heroRef.current?.getBoundingClientRect(); if(!r) return;
    setHeroPos({ x: ((e.clientX - r.left)/r.width - .5)*2, y: ((e.clientY - r.top)/r.height - .5)*2 });
  };

  const filtered = filter==="All" ? PRODUCTS : PRODUCTS.filter(p=>p.family===filter || p.notes.toLowerCase().includes(filter.toLowerCase()));

  /* scent finder logic */
  const recommend = () => {
    if(scents.includes("WARM")||scents.includes("SWEET")||scents.includes("SPICY")) return [PRODUCTS[0],PRODUCTS[5]];
    if(scents.includes("FRESH")||scents.includes("CITRUS")||scents.includes("CLEAN")) return [PRODUCTS[3],PRODUCTS[1]];
    if(scents.includes("WOODY")) return [PRODUCTS[2],PRODUCTS[7]];
    if(scents.includes("FLORAL")) return [PRODUCTS[4],PRODUCTS[6]];
    return [PRODUCTS[0],PRODUCTS[7]];
  };

  return (
    <div className="grain bg-[#FFF8E7] text-[#2B1A12] antialiased selection:bg-[#EFD98A] selection:text-[#2B1A12]">
      {/* CURSOR */}
      <div id="custom-cursor" ref={cursorRef} className={cursor.mode ? `hover-${cursor.mode}` : ""} style={{ background: cursor.mode==="" ? "transparent" : undefined, border: cursor.mode==="" ? "1px solid rgba(43,26,18,.5)" : undefined }}>
        <span style={{ color: cursor.mode==="book" ? "#2B1A12" : cursor.mode==="discover" ? "#2B1A12" : "#FFF8E7" }}>{cursor.label}</span>
      </div>

      {/* TOAST */}
      {toast && <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[9999] animate-toastIn bg-[#2B1A12] text-[#FFF8E7] px-6 py-3.5 rounded-full text-xs tracking-[0.18em] flex items-center gap-3 shadow-2xl"><span className="w-2 h-2 rounded-full bg-[#EFD98A] animate-pulse"/> {toast.toUpperCase()} <button onClick={()=>{setCartOpen(true); setToast("");}} className="underline underline-offset-4 text-[#EFD98A]">VIEW CART</button></div>}

      {/* NAV */}
      <header className={`fixed top-0 inset-x-0 z-[100] transition-all duration-700 ${scrollY>60 ? "bg-[#2B1A12]/95 backdrop-blur-xl shadow-lg py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between">
          <a href="#top" className={`font-serif-display text-3xl md:text-4xl tracking-[0.35em] font-semibold ${scrollY>60 ? "text-[#FFF8E7]" : "text-[#2B1A12]"}`}>CREO</a>
          <nav className={`hidden lg:flex items-center gap-9 text-[11px] tracking-[0.22em] font-medium ${scrollY>60 ? "text-[#FFF8E7]/90" : "text-[#2B1A12]"}`}>
            {[["SHOP","#shop"],["EXPERIENCES","#experiences"],["PRIVATE EVENTS","#events"],["WHOLESALE","#wholesale"],["ABOUT","#about"]].map(([l,h])=>(
              <a key={l} href={h} className="nav-link hover:opacity-70 transition">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3 md:gap-5">
            <button onClick={()=>setBookingOpen(true)} onMouseEnter={()=>setCur("book","BOOK")} onMouseLeave={clearCur} className={`hidden sm:block mag-btn text-[11px] tracking-[0.22em] font-semibold px-6 py-3 rounded-full ${scrollY>60 ? "bg-[#EFD98A] text-[#2B1A12]" : "bg-[#2B1A12] text-[#FFF8E7]"}`}>BOOK NOW</button>
            <button onClick={()=>setCartOpen(true)} className={`relative w-11 h-11 rounded-full border flex items-center justify-center ${scrollY>60 ? "border-[#FFF8E7]/40 text-[#FFF8E7]" : "border-[#2B1A12]/30 text-[#2B1A12]"}`} aria-label="Cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7L5 3H2"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
              {cartCount>0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#EFD98A] text-[#2B1A12] text-[10px] font-bold flex items-center justify-center">{cartCount}</span>}
            </button>
            <button onClick={()=>setMenuOpen(true)} className={`lg:hidden w-11 h-11 rounded-full border flex flex-col items-center justify-center gap-1.5 ${scrollY>60 ? "border-[#FFF8E7]/40" : "border-[#2B1A12]/30"}`} aria-label="Menu"><span className={`w-5 h-px ${scrollY>60?"bg-[#FFF8E7]":"bg-[#2B1A12]"}`}/><span className={`w-5 h-px ${scrollY>60?"bg-[#FFF8E7]":"bg-[#2B1A12]"}`}/></button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-[200] bg-[#2B1A12] text-[#FFF8E7] flex flex-col animate-modalIn">
          <div className="flex justify-between items-center px-6 py-6"><span className="font-serif-display text-3xl tracking-[0.35em]">CREO</span><button onClick={()=>setMenuOpen(false)} className="w-11 h-11 rounded-full border border-white/30 text-xl">✕</button></div>
          <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
            {[["SHOP","#shop"],["EXPERIENCES","#experiences"],["PRIVATE EVENTS","#events"],["WHOLESALE","#wholesale"],["ABOUT","#about"],["SCENT LIBRARY","#library"]].map(([l,h],i)=>(
              <a key={l} href={h} onClick={()=>setMenuOpen(false)} className="font-serif-display text-5xl py-3 border-b border-white/10 flex justify-between items-center animate-fadeUp" style={{animationDelay:`${i*80}ms`}}>{l}<span className="text-[#EFD98A] text-2xl">→</span></a>
            ))}
          </nav>
          <div className="p-6"><button onClick={()=>{setMenuOpen(false); setBookingOpen(true);}} className="w-full bg-[#EFD98A] text-[#2B1A12] py-4 rounded-full tracking-[0.25em] text-xs font-bold">BOOK AN EXPERIENCE</button><p className="text-center text-white/50 text-xs mt-4 tracking-widest">CUSTOM PERFUMERY • COLUMBUS, OHIO</p></div>
        </div>
      )}

      {/* HERO */}
      <section id="top" ref={heroRef} onMouseMove={onHeroMove} className="relative min-h-[100svh] overflow-hidden bg-[#F7EBC0]">
        {/* bg layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#F7EBC0] via-[#FFF8E7] to-[#EFD98A]" />
        <div className="absolute -right-20 top-0 w-[70%] h-full opacity-90" style={{ transform:`translate(${heroPos.x*-18}px, ${heroPos.y*-12}px)` }}>
          <img src="/images/hero-bottle.png" alt="Creo luxury perfume bottle" className="w-full h-full object-cover object-center" style={{ maskImage:"linear-gradient(to left, black 55%, transparent)", WebkitMaskImage:"linear-gradient(to left, black 55%, transparent)" }} />
        </div>
        {/* floating botanicals */}
        <div className="absolute top-[18%] left-[52%] w-24 h-24 rounded-full bg-[#EFD98A]/40 blur-2xl animate-floaty" style={{ transform:`translate(${heroPos.x*30}px, ${heroPos.y*20}px)` }} />
        <div className="absolute bottom-[22%] right-[8%] text-[11px] tracking-[0.3em] bg-white/60 backdrop-blur px-4 py-2 rounded-full border border-[#2B1A12]/10 animate-floaty2 hidden md:block" style={{ transform:`translate(${heroPos.x*40}px, ${heroPos.y*28}px)` }}>BERGAMOT • VANILLA • CEDAR</div>
        <div className="absolute top-[30%] right-[38%] hidden lg:block animate-floaty" style={{ transform:`translate(${heroPos.x*22}px, ${heroPos.y*16}px)` }}><div className="bg-[#2B1A12] text-[#FFF8E7] text-[10px] tracking-[0.25em] px-4 py-2 rounded-full">EST. COLUMBUS</div></div>
        {/* light reflection */}
        <div className="absolute inset-0 pointer-events-none" style={{ background:`radial-gradient(600px circle at ${50+heroPos.x*18}% ${40+heroPos.y*14}%, rgba(255,255,255,.35), transparent 60%)` }} />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 pt-32 md:pt-40 pb-20 grid lg:grid-cols-2 gap-10 items-center min-h-[100svh]">
          <div>
            <p className="animate-fadeUp text-[11px] tracking-[0.35em] font-semibold text-[#4A2E1F] flex items-center gap-3"><span className="w-10 h-px bg-[#2B1A12]"/> CUSTOM PERFUMERY • COLUMBUS, OHIO</p>
            <h1 className="font-serif-display leading-[0.92] mt-6 text-[#2B1A12]">
              <span className="block animate-fadeUp text-[13vw] lg:text-[92px]" style={{animationDelay:"100ms"}}>SCENT SCIENCE.</span>
              <span className="block animate-fadeUp italic font-light text-[13vw] lg:text-[92px] text-[#4A2E1F]" style={{animationDelay:"220ms"}}>PROPER PERFUMERY.</span>
            </h1>
            <p className="animate-fadeUp mt-6 max-w-md text-base md:text-lg leading-relaxed text-[#4A2E1F]" style={{animationDelay:"340ms"}}>Create something uniquely yours. Discover the art of fragrance through immersive perfume experiences, custom scent creation, private events, and modern perfumery.</p>
            <div className="animate-fadeUp mt-9 flex flex-wrap gap-4" style={{animationDelay:"460ms"}}>
              <button onClick={()=>setBookingOpen(true)} onMouseEnter={()=>setCur("book","BOOK")} onMouseLeave={clearCur} className="mag-btn bg-[#2B1A12] text-[#FFF8E7] px-8 py-4 rounded-full text-xs tracking-[0.25em] font-semibold flex items-center gap-3">BOOK AN EXPERIENCE <span>→</span></button>
              <a href="#shop" onMouseEnter={()=>setCur("view","VIEW")} onMouseLeave={clearCur} className="mag-btn border border-[#2B1A12] text-[#2B1A12] px-8 py-4 rounded-full text-xs tracking-[0.25em] font-semibold bg-white/40 backdrop-blur">EXPLORE FRAGRANCES</a>
            </div>
            <div className="animate-fadeUp mt-12 flex items-center gap-8 text-xs tracking-widest text-[#4A2E1F]" style={{animationDelay:"580ms"}}>
              <div><p className="font-serif-display text-2xl text-[#2B1A12]">120+</p><p>SCENT NOTES</p></div><div className="w-px h-10 bg-[#2B1A12]/20"/><div><p className="font-serif-display text-2xl text-[#2B1A12]">4.9★</p><p>2,400+ GUESTS</p></div><div className="w-px h-10 bg-[#2B1A12]/20"/><div><p className="font-serif-display text-2xl text-[#2B1A12]">EST. 2019</p><p>COLUMBUS, OH</p></div>
            </div>
          </div>
          {/* hero bottle card mobile */}
          <div className="lg:hidden relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] animate-fadeUp" style={{animationDelay:"300ms"}}>
            <img src="/images/hero-bottle.png" alt="Perfume bottle" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur rounded-2xl p-4 flex justify-between items-center"><div><p className="text-[10px] tracking-widest">SIGNATURE</p><p className="font-serif-display text-xl">Creo No. 08</p></div><span className="bg-[#2B1A12] text-white text-xs px-4 py-2 rounded-full">$175</span></div>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-[#4A2E1F] flex flex-col items-center gap-2">SCROLL<span className="w-px h-10 bg-[#2B1A12]/40 animate-pulse"/></div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[#2B1A12] text-[#FFF8E7] py-4 overflow-hidden whitespace-nowrap"><div className="animate-marquee inline-flex gap-10 text-xs tracking-[0.3em]">{Array(2).fill("CUSTOM PERFUMERY ✦ HANDCRAFTED IN COLUMBUS ✦ SCENT SCIENCE ✦ PRIVATE EVENTS ✦ WHOLESALE ✦ ").map((t,i)=><span key={i}>{t.repeat(3)}</span>)}</div></div>

      {/* INTRO */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-32 grid lg:grid-cols-2 gap-14 items-center">
        <div className="reveal-left relative">
          <div className="rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl shine-wrap">
            <img src="https://images.pexels.com/photos/8450113/pexels-photo-8450113.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Perfumer at work" className="w-full h-full object-cover hover:scale-105 transition duration-[1400ms]" style={{ transform:`translateY(${(scrollY-600)*0.04}px) scale(1.08)` }} />
          </div>
          <div className="absolute -top-4 -right-2 md:right-6 bg-[#EFD98A] px-5 py-3 rounded-full text-[10px] tracking-[0.25em] font-bold animate-floaty shadow-lg" style={{ transform:`translateY(${(scrollY-600)*0.06}px)` }}>TOP NOTES</div>
          <div className="absolute top-1/2 -left-3 bg-[#2B1A12] text-[#FFF8E7] px-5 py-3 rounded-full text-[10px] tracking-[0.25em] animate-floaty2 shadow-lg" style={{ transform:`translateY(${(scrollY-600)*-0.05}px)` }}>HEART NOTES</div>
          <div className="absolute -bottom-4 right-10 bg-white px-5 py-3 rounded-full text-[10px] tracking-[0.25em] font-semibold border shadow-lg animate-floaty" style={{ transform:`translateY(${(scrollY-600)*0.08}px)` }}>BASE NOTES</div>
          <div className="absolute -bottom-6 -left-2 bg-[#FFF8E7] border border-[#2B1A12]/10 rounded-2xl p-5 shadow-xl max-w-[240px]"><p className="font-serif-display text-lg leading-tight">“Every guest leaves with a scent that could only be theirs.”</p><p className="text-[10px] tracking-widest mt-2 text-[#4A2E1F]">— MASTER PERFUMER</p></div>
        </div>
        <div className="reveal-right">
          <p className="text-[11px] tracking-[0.35em] font-semibold text-[#B98A4A]">THE CREO ATELIER</p>
          <h2 className="font-serif-display text-5xl md:text-6xl leading-[1.02] mt-4">A fragrance experience that is <em className="font-light">truly your own.</em></h2>
          <p className="mt-6 text-[#4A2E1F] leading-relaxed text-lg">Explore scent, learn about fragrance notes, work with professional-grade materials, and create something uniquely theirs. No two Creo creations are ever alike — because no two people are.</p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[["120+","Raw materials"],["60 min","Guided session"],["1 of 1","Your formula"]].map(([a,b])=><div key={b} className="border border-[#2B1A12]/15 rounded-2xl p-4 text-center bg-white/50"><p className="font-serif-display text-2xl">{a}</p><p className="text-[10px] tracking-widest mt-1">{b}</p></div>)}
          </div>
          <button onClick={()=>setBookingOpen(true)} className="mag-btn mt-8 bg-[#2B1A12] text-[#FFF8E7] px-8 py-4 rounded-full text-xs tracking-[0.25em] font-semibold">START YOUR CREATION →</button>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="bg-[#2B1A12] text-[#FFF8E7] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap justify-between items-end gap-6 reveal"><div><p className="text-[11px] tracking-[0.35em] text-[#EFD98A]">EXPERIENCES</p><h2 className="font-serif-display text-5xl md:text-7xl mt-3">CHOOSE YOUR<br/><em className="font-light text-[#EFD98A]">EXPERIENCE</em></h2></div><p className="max-w-sm text-white/60 leading-relaxed">Four ways to step inside the world of Creo — from a solo walk-in to a full brand activation.</p></div>
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 mt-12">
            {EXPERIENCES.map((e,i)=>(
              <article key={e.n} onMouseEnter={()=>setCur("discover","DISCOVER")} onMouseLeave={clearCur} className="group relative rounded-[1.8rem] overflow-hidden bg-[#3D2314] reveal cursor-pointer" style={{transitionDelay:`${i*90}ms`}}>
                <div className="aspect-[3/4] overflow-hidden"><img src={e.img} alt={e.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-[1600ms] opacity-90 group-hover:opacity-100" /></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A12] via-[#2B1A12]/30 to-transparent group-hover:from-[#2B1A12]/95 transition duration-700" />
                <div className="absolute top-5 left-5 flex gap-2"><span className="bg-[#EFD98A] text-[#2B1A12] text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full">{e.n}</span><span className="bg-white/20 backdrop-blur text-white text-[10px] tracking-widest px-3 py-1.5 rounded-full">{e.price}</span></div>
                <div className="absolute bottom-0 inset-x-0 p-6 translate-y-2 group-hover:translate-y-0 transition duration-500">
                  <h3 className="font-serif-display text-2xl leading-tight">{e.title}</h3>
                  <p className="text-[#EFD98A] text-sm mt-1 font-cormorant italic text-lg">{e.sub}</p>
                  <p className="text-white/70 text-sm leading-relaxed mt-3 max-h-0 overflow-hidden group-hover:max-h-32 transition-all duration-700">{e.desc}</p>
                  <button onClick={()=> e.n==="04" ? setWholesaleOpen(true) : e.n==="02"||e.n==="03" ? setEventOpen(true) : setBookingOpen(true)} className="mt-4 w-full bg-[#FFF8E7] text-[#2B1A12] py-3 rounded-full text-[11px] tracking-[0.2em] font-bold opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-500">{e.cta} →</button>
                </div>
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition duration-700" style={{background:"radial-gradient(400px circle at 50% 80%, rgba(239,217,138,.18), transparent)"}} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ART OF SCENT */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-32">
        <div className="text-center reveal"><p className="text-[11px] tracking-[0.35em] text-[#B98A4A] font-semibold">THE ART OF SCENT</p><h2 className="font-serif-display text-5xl md:text-7xl leading-[1.02] mt-4">FRAGRANCE IS MORE THAN A SCENT.<br/><em className="font-light">IT'S A MEMORY.</em></h2></div>
        <div className="relative mt-14 grid lg:grid-cols-[1fr_380px] gap-8 items-center">
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] md:aspect-[16/10] shadow-2xl shine-wrap group">
            <img src="https://images.pexels.com/photos/11711832/pexels-photo-11711832.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Perfume bottle cinematic" className="w-full h-full object-cover group-hover:scale-105 transition duration-[1600ms]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A12]/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">{INGREDIENTS.slice(0,4).map(x=><span key={x.name} className="bg-white/85 backdrop-blur px-4 py-2 rounded-full text-[10px] tracking-[0.2em] font-semibold">{x.name}</span>)}</div>
            <div className="absolute top-6 right-6 bg-[#EFD98A] px-4 py-2 rounded-full text-[10px] tracking-widest font-bold animate-pulse">HOVER AN INGREDIENT →</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {INGREDIENTS.map((ing,i)=>(
              <div key={ing.name} className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-[#2B1A12]/10 bg-white reveal ${i%2===1?"mt-6":""}`} style={{transitionDelay:`${i*60}ms`}}>
                <img src={ing.img} alt={ing.name} className="w-full h-28 object-cover group-hover:scale-110 transition duration-700" />
                <div className="p-4"><p className="font-serif-display text-lg leading-none">{ing.name}</p><p className="text-[10px] tracking-widest text-[#B98A4A] mt-1">{ing.char}</p><p className="text-xs text-[#4A2E1F] leading-relaxed mt-2 max-h-0 overflow-hidden group-hover:max-h-24 transition-all duration-500">{ing.desc}</p></div>
                <div className="absolute bottom-0 left-0 h-0.5 bg-[#EFD98A] w-0 group-hover:w-full transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP */}
      <section id="shop" className="bg-[#FDF1D3]/60 py-20 md:py-28 border-y border-[#2B1A12]/10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap justify-between items-end gap-6 reveal">
            <div><p className="text-[11px] tracking-[0.35em] text-[#B98A4A] font-semibold">THE COLLECTION</p><h2 className="font-serif-display text-5xl md:text-7xl mt-3">DISCOVER THE<br/><em className="font-light">COLLECTION</em></h2></div>
            <div className="flex gap-2 flex-wrap">{["All","Warm Amber","Fresh Green","Woody","Citrus","Floral","Spicy"].map(f=><button key={f} onClick={()=>setFilter(f)} className={`px-4 py-2 rounded-full text-[11px] tracking-widest border transition ${filter===f?"bg-[#2B1A12] text-[#FFF8E7] border-[#2B1A12]":"border-[#2B1A12]/25 bg-white/60"}`}>{f.toUpperCase()}</button>)}</div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {filtered.map((p,i)=>(
              <article key={p.id} onMouseEnter={()=>setCur("view","VIEW")} onMouseLeave={clearCur} className="group bg-white rounded-[1.6rem] overflow-hidden border border-[#2B1A12]/10 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition duration-500 reveal" style={{transitionDelay:`${i*70}ms`}}>
                <div className="relative aspect-[4/5] overflow-hidden shine-wrap cursor-pointer" onClick={()=>{setQuick(p); setQty(1);}}>
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-[1.06] group-hover:-translate-y-1 transition duration-[1200ms]" />
                  {p.tag && <span className="absolute top-4 left-4 bg-[#EFD98A] text-[#2B1A12] text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full">{p.tag.toUpperCase()}</span>}
                  <span className="absolute top-4 right-4 bg-white/85 backdrop-blur px-3 py-1.5 rounded-full text-[10px] tracking-widest">{p.no}</span>
                  <div className="absolute bottom-4 inset-x-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition duration-500">
                    <button onClick={(e)=>{e.stopPropagation(); addToCart(p);}} className="flex-1 bg-[#2B1A12] text-[#FFF8E7] py-3 rounded-full text-[11px] tracking-widest font-bold">ADD TO CART</button>
                    <button onClick={(e)=>{e.stopPropagation(); setQuick(p); setQty(1);}} className="bg-white px-4 py-3 rounded-full text-[11px] tracking-widest font-bold border">VIEW</button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start"><div><p className="text-[10px] tracking-[0.25em] text-[#B98A4A]">{p.family.toUpperCase()}</p><h3 className="font-serif-display text-2xl mt-1">{p.name}</h3></div><p className="font-serif-display text-xl">${p.price}</p></div>
                  <p className="text-sm text-[#4A2E1F] mt-1">{p.notes}</p>
                  <button onClick={()=>addToCart(p)} className="mt-4 w-full border border-[#2B1A12] py-3 rounded-full text-[11px] tracking-[0.2em] font-semibold hover:bg-[#2B1A12] hover:text-white transition">ADD TO CART — ${p.price}</button>
                </div>
              </article>
            ))}
          </div>
          {filtered.length===0 && <p className="text-center py-16 text-[#4A2E1F]">No fragrances in this family yet — try another.</p>}
          <p className="text-center text-xs tracking-widest text-[#4A2E1F]/60 mt-10">FREE SHIPPING OVER $75 • HAND-POURED IN COLUMBUS • 30-DAY SCENT GUARANTEE</p>
        </div>
      </section>

      {/* SCENT FINDER */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="bg-[#2B1A12] rounded-[2.5rem] p-6 md:p-14 text-[#FFF8E7] relative overflow-hidden reveal">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#EFD98A]/20 rounded-full blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-[11px] tracking-[0.35em] text-[#EFD98A]">SCENT DISCOVERY</p>
              <h2 className="font-serif-display text-4xl md:text-6xl leading-[1.05] mt-4">WHAT DOES YOUR<br/>PERFECT FRAGRANCE<br/><em className="font-light text-[#EFD98A]">FEEL LIKE?</em></h2>
              <p className="text-white/60 mt-4 max-w-md">Select as many moods as you like. Our perfumer's algorithm will compose your direction.</p>
              <div className="flex flex-wrap gap-3 mt-8">
                {["FRESH","WARM","WOODY","FLORAL","CITRUS","SWEET","SPICY","CLEAN"].map(s=>(
                  <button key={s} onClick={()=>setScents(prev=>prev.includes(s)?prev.filter(x=>x!==s):[...prev,s])} className={`px-6 py-3 rounded-full text-xs tracking-[0.2em] font-semibold border transition ${scents.includes(s)?"bg-[#EFD98A] text-[#2B1A12] border-[#EFD98A] scale-105":"border-white/30 text-white/80 hover:border-[#EFD98A]"}`}>{s}</button>
                ))}
              </div>
              <p className="text-xs text-white/40 mt-4">{scents.length} selected {scents.length>0 && <button onClick={()=>setScents([])} className="underline ml-2">Clear</button>}</p>
            </div>
            <div className="bg-[#FFF8E7] text-[#2B1A12] rounded-[1.8rem] p-6 md:p-8">
              <p className="text-[10px] tracking-[0.3em] font-bold text-[#B98A4A]">YOUR SCENT DIRECTION</p>
              {scents.length===0 ? <div className="py-14 text-center"><p className="font-serif-display text-3xl">Begin by choosing a mood</p><p className="text-[#4A2E1F] mt-2 text-sm">Your personalized recommendation will appear here.</p></div> : (
                <div className="animate-fadeUp">
                  <p className="font-serif-display text-3xl mt-3">{scents.join(" • ")}</p>
                  <p className="text-sm text-[#4A2E1F] mt-2">A composition built around {scents[0].toLowerCase()} warmth with a {scents[1]?.toLowerCase()||"clean"} finish. We recommend starting with:</p>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    {recommend().map(p=>(
                      <div key={p.id} className="rounded-2xl overflow-hidden border border-[#2B1A12]/10 bg-white">
                        <img src={p.img} alt={p.name} className="w-full h-36 object-cover" />
                        <div className="p-4"><p className="text-[10px] tracking-widest text-[#B98A4A]">{p.no}</p><p className="font-serif-display text-lg leading-tight">{p.name}</p><p className="text-xs text-[#4A2E1F]">{p.notes}</p><button onClick={()=>addToCart(p)} className="mt-3 w-full bg-[#2B1A12] text-white py-2.5 rounded-full text-[11px] tracking-widest font-bold">ADD — ${p.price}</button></div>
                      </div>
                    ))}
                  </div>
                  <button onClick={()=>setBookingOpen(true)} className="mt-5 w-full bg-[#EFD98A] py-3.5 rounded-full text-xs tracking-[0.2em] font-bold">CREATE THIS SCENT IN STUDIO →</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="max-w-[1440px] mx-auto px-5 md:px-10 pb-20 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="reveal-left">
            <p className="text-[11px] tracking-[0.35em] text-[#B98A4A] font-semibold">PRIVATE EVENTS</p>
            <h2 className="font-serif-display text-5xl md:text-7xl leading-[1.02] mt-4">YOUR EVENT.<br/>YOUR SCENT.<br/><em className="font-light">YOUR STORY.</em></h2>
            <p className="mt-5 text-[#4A2E1F] text-lg leading-relaxed max-w-lg">An unforgettable evening where every guest blends their own signature fragrance — guided by our perfumers, styled to your celebration.</p>
            <div className="flex flex-wrap gap-2 mt-7">{["PRIVATE PARTIES","BRIDAL EVENTS","CORPORATE EXPERIENCES","BRAND ACTIVATIONS","MUSEUMS & CULTURAL EVENTS"].map(c=><span key={c} className="border border-[#2B1A12]/20 bg-white px-4 py-2 rounded-full text-[10px] tracking-widest font-semibold">{c}</span>)}</div>
            <div className="flex gap-4 mt-8"><button onClick={()=>setEventOpen(true)} onMouseEnter={()=>setCur("book","BOOK")} onMouseLeave={clearCur} className="mag-btn bg-[#2B1A12] text-[#FFF8E7] px-8 py-4 rounded-full text-xs tracking-[0.25em] font-bold">PLAN YOUR EVENT →</button><button onClick={()=>setBookingOpen(true)} className="mag-btn border border-[#2B1A12] px-8 py-4 rounded-full text-xs tracking-[0.25em] font-bold">BOOK WALK-IN</button></div>
          </div>
          <div className="reveal-right grid grid-cols-2 gap-4">
            <img src="https://images.pexels.com/photos/17001774/pexels-photo-17001774.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Event table" className="rounded-[1.6rem] h-64 w-full object-cover hover:scale-[1.03] transition duration-700" />
            <img src="https://images.pexels.com/photos/35985211/pexels-photo-35985211.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Private gathering" className="rounded-[1.6rem] h-64 w-full object-cover mt-10 hover:scale-[1.03] transition duration-700" />
            <img src="https://images.pexels.com/photos/16120220/pexels-photo-16120220.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Elegant reception" className="rounded-[1.6rem] h-64 w-full object-cover hover:scale-[1.03] transition duration-700" />
            <div className="rounded-[1.6rem] h-64 bg-[#EFD98A] p-6 flex flex-col justify-between mt-10"><p className="font-serif-display text-3xl leading-tight">From 10 to 500 guests</p><p className="text-sm">In-studio or on-location. Full styling, staffing & custom scent design included.</p><span className="text-xs tracking-widest font-bold">★ 5.0 EVENT RATING</span></div>
          </div>
        </div>
      </section>

      {/* WHOLESALE */}
      <section id="wholesale" className="bg-[#2B1A12] text-[#FFF8E7] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal-left">
            <p className="text-[11px] tracking-[0.35em] text-[#EFD98A]">WHOLESALE • B2B</p>
            <h2 className="font-serif-display text-5xl md:text-6xl leading-[1.05] mt-4">BRING CREO INTO<br/><em className="font-light text-[#EFD98A]">YOUR BUSINESS</em></h2>
            <p className="text-white/65 mt-5 leading-relaxed text-lg max-w-lg">Wholesale fragrance opportunities for retailers, boutiques, hospitality businesses, and strategic partners. Retail-ready products, custom opportunities, and dedicated B2B support.</p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[["Wholesale Collection","8 signature SKUs, retail-ready"],["Custom Opportunities","Private label & bespoke blends"],["Partnership Inquiry","Dedicated account manager"],["B2B Support","Training, displays & marketing"]].map(([t,d])=>(
                <div key={t} className="border border-white/15 rounded-2xl p-5 bg-white/5"><p className="font-serif-display text-lg">{t}</p><p className="text-sm text-white/55 mt-1">{d}</p></div>
              ))}
            </div>
            <button onClick={()=>setWholesaleOpen(true)} className="mag-btn mt-8 bg-[#EFD98A] text-[#2B1A12] px-8 py-4 rounded-full text-xs tracking-[0.25em] font-bold">BECOME A WHOLESALE PARTNER →</button>
          </div>
          <div className="reveal-right relative">
            <img src="https://images.pexels.com/photos/8450134/pexels-photo-8450134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Wholesale studio" className="rounded-[2rem] w-full aspect-[4/3] object-cover" />
            <div className="absolute -bottom-6 left-6 right-6 bg-[#FFF8E7] text-[#2B1A12] rounded-2xl p-6 flex justify-between items-center shadow-2xl"><div><p className="text-[10px] tracking-widest text-[#B98A4A] font-bold">MINIMUM ORDER</p><p className="font-serif-display text-2xl">12 units • 50% margin</p></div><span className="bg-[#2B1A12] text-white px-5 py-3 rounded-full text-xs tracking-widest font-bold">APPLY</span></div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-32">
        <div className="text-center reveal"><p className="text-[11px] tracking-[0.35em] text-[#B98A4A] font-semibold">OUR STORY</p><h2 className="font-serif-display text-5xl md:text-7xl leading-[1.02] mt-4">CRAFTED WITH CURIOSITY.<br/><em className="font-light">BUILT AROUND SCENT.</em></h2><p className="max-w-2xl mx-auto mt-5 text-[#4A2E1F] text-lg">Born in Columbus, Ohio, Creo began as a single perfumer's bench and a belief: fragrance should be made by the person who wears it.</p></div>
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          <img src="https://images.pexels.com/photos/8450108/pexels-photo-8450108.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Perfumer" className="rounded-[1.6rem] h-80 w-full object-cover reveal hover:scale-[1.02] transition duration-700" />
          <img src="https://images.pexels.com/photos/10533996/pexels-photo-10533996.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Bottles" className="rounded-[1.6rem] h-80 w-full object-cover reveal hover:scale-[1.02] transition duration-700 md:mt-10" />
          <img src="https://images.pexels.com/photos/8450117/pexels-photo-8450117.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Studio" className="rounded-[1.6rem] h-80 w-full object-cover reveal hover:scale-[1.02] transition duration-700" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {[["01","DISCOVER","Smell the library. Find what moves you."],["02","BLEND","Layer notes with a perfumer's guidance."],["03","CREATE","Bottle, label & name your formula."],["04","WEAR","Take home a scent that is only yours."]].map(([n,t,d],i)=>(
            <div key={n} className="reveal border border-[#2B1A12]/15 rounded-[1.6rem] p-7 bg-white/60 hover:bg-[#EFD98A]/40 transition duration-500" style={{transitionDelay:`${i*90}ms`}}><p className="font-serif-display text-5xl text-[#EFD98A]">{n}</p><p className="font-serif-display text-2xl mt-3 tracking-wide">{t}</p><p className="text-sm text-[#4A2E1F] mt-2 leading-relaxed">{d}</p></div>
          ))}
        </div>
      </section>

      {/* LIBRARY */}
      <section id="library" className="bg-[#FDF1D3]/70 py-20 md:py-28 border-y border-[#2B1A12]/10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap justify-between items-end gap-6 reveal"><div><p className="text-[11px] tracking-[0.35em] text-[#B98A4A] font-semibold">SCENT LIBRARY</p><h2 className="font-serif-display text-5xl md:text-6xl mt-3">EXPLORE THE <em className="font-light">INGREDIENTS</em></h2></div><p className="text-[#4A2E1F] max-w-sm">120+ raw materials across eight families. Hover to feel each one.</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {INGREDIENTS.map((ing,i)=>(
              <div key={ing.name} className="group relative rounded-[1.6rem] overflow-hidden h-80 cursor-pointer reveal" style={{transitionDelay:`${i*60}ms`}}>
                <img src={ing.img} alt={ing.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-[1400ms]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A12]/90 via-[#2B1A12]/20 to-transparent" />
                <div className="absolute top-4 left-4 bg-white/85 backdrop-blur px-3 py-1.5 rounded-full text-[10px] tracking-widest font-bold">{ing.cat}</div>
                <div className="absolute bottom-0 inset-x-0 p-6 text-white translate-y-3 group-hover:translate-y-0 transition duration-500"><p className="font-serif-display text-3xl">{ing.name}</p><p className="text-[#EFD98A] text-xs tracking-widest mt-1">{ing.char}</p><p className="text-sm text-white/75 mt-3 max-h-0 overflow-hidden group-hover:max-h-24 transition-all duration-500">{ing.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-[#EFD98A] p-8 md:p-16 text-center reveal">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-white/40 rounded-full blur-3xl" />
          <div className="relative">
            <p className="text-[11px] tracking-[0.35em] font-bold">RESERVE YOUR SEAT AT THE BENCH</p>
            <h2 className="font-serif-display text-5xl md:text-7xl leading-[1.02] mt-4">YOUR SCENT IS<br/><em className="font-light">WAITING TO BE MADE.</em></h2>
            <p className="mt-4 text-[#4A2E1F] max-w-xl mx-auto">Walk-ins welcome, reservations preferred. 60-minute guided sessions, all materials included, your 50ml creation to take home.</p>
            <div className="flex flex-wrap justify-center gap-4 mt-8"><button onClick={()=>setBookingOpen(true)} onMouseEnter={()=>setCur("book","BOOK")} onMouseLeave={clearCur} className="mag-btn bg-[#2B1A12] text-[#FFF8E7] px-10 py-4 rounded-full text-xs tracking-[0.25em] font-bold">BOOK AN EXPERIENCE →</button><a href="#shop" className="mag-btn bg-white px-10 py-4 rounded-full text-xs tracking-[0.25em] font-bold border border-[#2B1A12]/20">SHOP THE COLLECTION</a></div>
            <p className="text-xs tracking-widest mt-6 text-[#4A2E1F]">COLUMBUS, OHIO • TUE–SUN • 10AM–8PM</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2B1A12] text-[#FFF8E7] pt-16 pb-8">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div><p className="font-serif-display text-4xl tracking-[0.3em]">CREO</p><p className="text-white/55 text-sm mt-3 leading-relaxed">Custom perfumery studio & fragrance house. Where fragrance becomes an experience.</p><p className="text-xs tracking-widest mt-4 text-[#EFD98A]">COLUMBUS, OHIO</p></div>
            <div><p className="text-xs tracking-[0.25em] font-bold text-[#EFD98A]">EXPLORE</p><ul className="mt-4 space-y-2.5 text-sm text-white/70">{["Shop","Experiences","Private Events","Wholesale","About","Scent Library"].map(l=><li key={l}><a href="#" className="hover:text-[#EFD98A] transition">{l}</a></li>)}</ul></div>
            <div><p className="text-xs tracking-[0.25em] font-bold text-[#EFD98A]">VISIT</p><ul className="mt-4 space-y-2.5 text-sm text-white/70"><li>123 Atelier Lane</li><li>Columbus, OH 43215</li><li>Tue–Sun • 10am–8pm</li><li>hello@creoperfumerie.com</li><li>(614) 555-0199</li></ul></div>
            <div><p className="text-xs tracking-[0.25em] font-bold text-[#EFD98A]">NEWSLETTER</p><p className="text-sm text-white/55 mt-4">New blends, private drops & studio stories.</p><form onSubmit={(e)=>{e.preventDefault(); setToast("Welcome to the Creo circle"); (e.target as HTMLFormElement).reset();}} className="mt-4 flex bg-white/10 rounded-full p-1.5 border border-white/15"><input required type="email" placeholder="Your email" className="flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-white/40 min-w-0" /><button className="bg-[#EFD98A] text-[#2B1A12] px-5 py-2.5 rounded-full text-xs font-bold tracking-widest shrink-0">JOIN</button></form></div>
          </div>
          <div className="flex flex-wrap justify-between gap-4 pt-6 text-xs text-white/40 tracking-widest"><span>© 2026 CREO PERFUMERIE • THE PERFUME BAR</span><span>FRONT-END CONCEPT • TOAST-READY COMMERCE</span></div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA */}
      <div className="fixed bottom-4 inset-x-4 z-[90] md:hidden flex gap-3">
        <button onClick={()=>setBookingOpen(true)} className="flex-1 bg-[#2B1A12] text-[#FFF8E7] py-4 rounded-full text-xs tracking-[0.2em] font-bold shadow-2xl">BOOK EXPERIENCE</button>
        <button onClick={()=>setCartOpen(true)} className="bg-[#EFD98A] text-[#2B1A12] px-6 py-4 rounded-full text-xs font-bold shadow-2xl relative">CART {cartCount>0 && <span className="absolute -top-1 -right-1 bg-[#2B1A12] text-white w-5 h-5 rounded-full text-[10px] flex items-center justify-center">{cartCount}</span>}</button>
      </div>

      {/* QUICK VIEW MODAL */}
      {quick && (
        <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-6">
          <div className="absolute inset-0 bg-[#2B1A12]/70 backdrop-blur-sm" onClick={()=>setQuick(null)} />
          <div className="relative bg-[#FFF8E7] w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-[2rem] md:rounded-[2rem] animate-modalIn grid md:grid-cols-2">
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[560px]"><img src={quick.img} alt={quick.name} className="absolute inset-0 w-full h-full object-cover" /><span className="absolute top-5 left-5 bg-[#EFD98A] px-4 py-2 rounded-full text-[10px] font-bold tracking-widest">{quick.no}</span></div>
            <div className="p-7 md:p-10">
              <button onClick={()=>setQuick(null)} className="float-right w-10 h-10 rounded-full border border-[#2B1A12]/20">✕</button>
              <p className="text-[10px] tracking-[0.3em] text-[#B98A4A] font-bold">{quick.family.toUpperCase()} • 50ML EAU DE PARFUM</p>
              <h3 className="font-serif-display text-4xl md:text-5xl mt-2">{quick.name}</h3>
              <p className="font-serif-display text-3xl mt-3">${quick.price} <span className="text-sm text-[#4A2E1F] font-body">or 4 payments of ${(quick.price/4).toFixed(0)}</span></p>
              <p className="text-[#4A2E1F] leading-relaxed mt-4">{quick.desc}</p>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#2B1A12]/10 pb-2"><span className="tracking-widest text-xs">TOP</span><span>{quick.top}</span></div>
                <div className="flex justify-between border-b border-[#2B1A12]/10 pb-2"><span className="tracking-widest text-xs">HEART</span><span>{quick.heart}</span></div>
                <div className="flex justify-between border-b border-[#2B1A12]/10 pb-2"><span className="tracking-widest text-xs">BASE</span><span>{quick.base}</span></div>
              </div>
              <div className="flex items-center gap-4 mt-7">
                <div className="flex items-center border border-[#2B1A12]/25 rounded-full"><button onClick={()=>setQty(Math.max(1,qty-1))} className="w-11 h-11 text-xl">−</button><span className="w-8 text-center font-semibold">{qty}</span><button onClick={()=>setQty(qty+1)} className="w-11 h-11 text-xl">+</button></div>
                <button onClick={()=>{addToCart(quick,qty); setQuick(null);}} className="flex-1 bg-[#2B1A12] text-[#FFF8E7] py-3.5 rounded-full text-xs tracking-[0.2em] font-bold">ADD TO CART — ${quick.price*qty}</button>
              </div>
              <button onClick={()=>setQuick(null)} className="w-full mt-3 py-3 text-xs tracking-[0.2em] underline underline-offset-4">Continue Shopping</button>
              <p className="text-center text-[11px] text-[#4A2E1F]/60 mt-2">Toast-ready checkout • Free shipping over $75</p>
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-[300]">
          <div className="absolute inset-0 bg-[#2B1A12]/60 backdrop-blur-sm" onClick={()=>setCartOpen(false)} />
          <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-[#FFF8E7] shadow-2xl animate-drawerIn flex flex-col">
            <div className="p-6 flex justify-between items-center border-b border-[#2B1A12]/10"><h3 className="font-serif-display text-2xl">Your Collection ({cartCount})</h3><button onClick={()=>setCartOpen(false)} className="w-10 h-10 rounded-full border">✕</button></div>
            {checkoutDone ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fadeUp"><div className="w-20 h-20 rounded-full bg-[#EFD98A] flex items-center justify-center text-3xl">✓</div><h4 className="font-serif-display text-3xl mt-5">Order Confirmed</h4><p className="text-[#4A2E1F] mt-2 text-sm">Order #CREO-2841 • A confirmation has been sent. Your fragrances will be hand-wrapped in Columbus.</p><button onClick={()=>{setCheckoutDone(false); setCartOpen(false);}} className="mt-6 bg-[#2B1A12] text-white px-8 py-3.5 rounded-full text-xs tracking-widest font-bold">CONTINUE SHOPPING</button></div>
            ) : cart.length===0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center"><p className="font-serif-display text-3xl">Your collection is empty</p><p className="text-[#4A2E1F] mt-2 text-sm">Discover a scent that feels like you.</p><a href="#shop" onClick={()=>setCartOpen(false)} className="mt-6 bg-[#2B1A12] text-white px-8 py-3.5 rounded-full text-xs tracking-widest font-bold">SHOP FRAGRANCES</a></div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {cart.map(({p,q})=>(
                    <div key={p.id} className="flex gap-4 bg-white rounded-2xl p-3 border border-[#2B1A12]/10 animate-slideIn"><img src={p.img} alt={p.name} className="w-20 h-24 object-cover rounded-xl" /><div className="flex-1"><p className="text-[10px] tracking-widest text-[#B98A4A]">{p.no}</p><p className="font-serif-display text-lg leading-tight">{p.name}</p><p className="text-xs text-[#4A2E1F]">{p.notes}</p><div className="flex justify-between items-center mt-2"><div className="flex items-center border rounded-full"><button onClick={()=>setCart(cart.map(i=>i.p.id===p.id?{...i,q:Math.max(1,i.q-1)}:i))} className="w-8 h-8">−</button><span className="w-6 text-center text-sm font-semibold">{q}</span><button onClick={()=>setCart(cart.map(i=>i.p.id===p.id?{...i,q:i.q+1}:i))} className="w-8 h-8">+</button></div><span className="font-serif-display text-lg">${p.price*q}</span></div></div><button onClick={()=>setCart(cart.filter(i=>i.p.id!==p.id))} className="text-[#4A2E1F]/50 h-fit">✕</button></div>
                  ))}
                </div>
                <div className="p-6 border-t border-[#2B1A12]/10 bg-white">
                  <div className="flex justify-between text-sm"><span>Subtotal</span><span>${cartTotal}</span></div>
                  <div className="flex justify-between text-sm mt-1"><span>Shipping</span><span>{cartTotal>75?"Free":"$8"}</span></div>
                  <div className="flex justify-between font-serif-display text-2xl mt-3 pt-3 border-t"><span>Total</span><span>${cartTotal+(cartTotal>75?0:8)}</span></div>
                  <button onClick={()=>{setCheckoutDone(true); setCart([]);}} className="w-full bg-[#2B1A12] text-[#FFF8E7] py-4 rounded-full text-xs tracking-[0.25em] font-bold mt-4">CHECKOUT VIA TOAST →</button>
                  <p className="text-center text-[11px] text-[#4A2E1F]/60 mt-2">Secure checkout • Apple Pay • Cards</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* BOOKING MODAL */}
      {bookingOpen && <BookingModal onClose={()=>setBookingOpen(false)} />}
      {/* EVENT MODAL */}
      {eventOpen && <EventModal onClose={()=>setEventOpen(false)} />}
      {/* WHOLESALE MODAL */}
      {wholesaleOpen && <WholesaleModal onClose={()=>setWholesaleOpen(false)} />}
    </div>
  );
}

/* ---------- BOOKING ---------- */
function BookingModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [exp, setExp] = useState("Walk-In Perfumery");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [guests, setGuests] = useState("2");
  const steps = ["CHOOSE YOUR EXPERIENCE","SELECT YOUR DATE","CHOOSE YOUR TIME","GUEST DETAILS","CONFIRM"];
  const dates = ["Fri, Jun 12","Sat, Jun 13","Sun, Jun 14","Tue, Jun 16","Wed, Jun 17","Thu, Jun 18"];
  const times = ["10:00 AM","12:00 PM","2:00 PM","4:00 PM","6:00 PM"];
  const exps = [["Walk-In Perfumery","$85 / guest • 60 min"],["Private Studio Session","$180 • up to 4 guests"],["Date Night for Two","$160 • includes keepsake bottles"],["Group Experience","$75 / guest • 8+ guests"]];
  return (
    <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center md:p-6">
      <div className="absolute inset-0 bg-[#2B1A12]/75 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-[#FFF8E7] w-full max-w-2xl max-h-[94vh] overflow-y-auto rounded-t-[2rem] md:rounded-[2rem] animate-modalIn">
        <div className="sticky top-0 bg-[#2B1A12] text-[#FFF8E7] p-6 md:p-8 rounded-t-[2rem] z-10">
          <div className="flex justify-between items-start"><div><p className="text-[10px] tracking-[0.3em] text-[#EFD98A]">CREO • RESERVATION</p><h3 className="font-serif-display text-3xl mt-1">Book Your Experience</h3></div><button onClick={onClose} className="w-10 h-10 rounded-full border border-white/30">✕</button></div>
          <div className="flex gap-2 mt-6">{steps.map((s,i)=><div key={s} className="flex-1"><div className={`h-1.5 rounded-full ${step>i?"bg-[#EFD98A]":"bg-white/20"}`} /><p className={`text-[8px] md:text-[9px] tracking-widest mt-2 ${step>i?"text-[#EFD98A]":"text-white/50"}`}>{s}</p></div>)}</div>
        </div>
        <div className="p-6 md:p-8">
          {step===1 && <div className="animate-fadeUp"><h4 className="font-serif-display text-2xl">Choose your experience</h4><div className="grid sm:grid-cols-2 gap-3 mt-5">{exps.map(([t,d])=><button key={t} onClick={()=>setExp(t)} className={`text-left p-5 rounded-2xl border transition ${exp===t?"bg-[#2B1A12] text-[#FFF8E7] border-[#2B1A12]":"bg-white border-[#2B1A12]/15"}`}><p className="font-serif-display text-lg leading-tight">{t}</p><p className={`text-xs mt-1 ${exp===t?"text-[#EFD98A]":"text-[#4A2E1F]"}`}>{d}</p></button>)}</div><NavBtn next={()=>setStep(2)} label="CONTINUE →" /></div>}
          {step===2 && <div className="animate-fadeUp"><h4 className="font-serif-display text-2xl">Select your date</h4><div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">{dates.map(d=><button key={d} onClick={()=>setDate(d)} className={`p-4 rounded-2xl border text-sm font-medium ${date===d?"bg-[#EFD98A] border-[#EFD98A]":"bg-white border-[#2B1A12]/15"}`}>{d}</button>)}</div><div className="flex gap-3 mt-6"><button onClick={()=>setStep(1)} className="px-6 py-3.5 rounded-full border text-xs tracking-widest">← BACK</button><button disabled={!date} onClick={()=>setStep(3)} className="flex-1 bg-[#2B1A12] text-white py-3.5 rounded-full text-xs tracking-widest font-bold disabled:opacity-40">CONTINUE →</button></div></div>}
          {step===3 && <div className="animate-fadeUp"><h4 className="font-serif-display text-2xl">Choose your time</h4><div className="flex flex-wrap gap-3 mt-5">{times.map(t=><button key={t} onClick={()=>setTime(t)} className={`px-6 py-3.5 rounded-full border text-sm ${time===t?"bg-[#2B1A12] text-white":"bg-white border-[#2B1A12]/15"}`}>{t}</button>)}</div><div className="flex gap-3 mt-6"><button onClick={()=>setStep(2)} className="px-6 py-3.5 rounded-full border text-xs tracking-widest">← BACK</button><button disabled={!time} onClick={()=>setStep(4)} className="flex-1 bg-[#2B1A12] text-white py-3.5 rounded-full text-xs tracking-widest font-bold disabled:opacity-40">CONTINUE →</button></div></div>}
          {step===4 && <div className="animate-fadeUp"><h4 className="font-serif-display text-2xl">Guest details</h4><div className="space-y-5 mt-6"><input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="lux-input" /><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" type="email" className="lux-input" /><div><label className="text-xs tracking-widest">GUESTS</label><div className="flex gap-2 mt-2">{["1","2","3","4","5+"].map(g=><button key={g} onClick={()=>setGuests(g)} className={`w-12 h-12 rounded-full border ${guests===g?"bg-[#2B1A12] text-white":"bg-white"}`}>{g}</button>)}</div></div></div><div className="flex gap-3 mt-8"><button onClick={()=>setStep(3)} className="px-6 py-3.5 rounded-full border text-xs tracking-widest">← BACK</button><button disabled={!name||!email} onClick={()=>setStep(5)} className="flex-1 bg-[#2B1A12] text-white py-3.5 rounded-full text-xs tracking-widest font-bold disabled:opacity-40">REVIEW →</button></div></div>}
          {step===5 && <div className="animate-fadeUp text-center"><div className="w-20 h-20 mx-auto rounded-full bg-[#EFD98A] flex items-center justify-center text-3xl">✓</div><h4 className="font-serif-display text-4xl mt-5">YOUR EXPERIENCE<br/>IS READY</h4><div className="bg-white rounded-2xl border border-[#2B1A12]/10 p-6 mt-6 text-left space-y-2.5 text-sm"><div className="flex justify-between"><span className="text-[#4A2E1F]">Experience</span><b>{exp}</b></div><div className="flex justify-between"><span className="text-[#4A2E1F]">Date</span><b>{date}</b></div><div className="flex justify-between"><span className="text-[#4A2E1F]">Time</span><b>{time}</b></div><div className="flex justify-between"><span className="text-[#4A2E1F]">Guest</span><b>{name}</b></div><div className="flex justify-between"><span className="text-[#4A2E1F]">Party size</span><b>{guests}</b></div><div className="flex justify-between border-t pt-3"><span>Confirmation</span><b className="text-[#B98A4A]">CREO-{Math.floor(1000+Math.random()*9000)}</b></div></div><p className="text-xs text-[#4A2E1F] mt-4">A confirmation has been sent to {email}. Please arrive 10 minutes early.</p><button onClick={onClose} className="mt-6 bg-[#2B1A12] text-white px-10 py-4 rounded-full text-xs tracking-widest font-bold">DONE</button></div>}
        </div>
      </div>
    </div>
  );
}
function NavBtn({next,label}:{next:()=>void;label:string}){ return <button onClick={next} className="w-full bg-[#2B1A12] text-white py-4 rounded-full text-xs tracking-[0.25em] font-bold mt-6">{label}</button>; }

/* ---------- EVENT MODAL ---------- */
function EventModal({ onClose }: { onClose: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center md:p-6">
      <div className="absolute inset-0 bg-[#2B1A12]/75 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-[#FFF8E7] w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-t-[2rem] md:rounded-[2rem] animate-modalIn p-7 md:p-10">
        <button onClick={onClose} className="float-right w-10 h-10 rounded-full border border-[#2B1A12]/20">✕</button>
        {done ? <div className="text-center py-10 animate-fadeUp"><div className="w-20 h-20 mx-auto rounded-full bg-[#EFD98A] flex items-center justify-center text-3xl">✓</div><h3 className="font-serif-display text-4xl mt-5">Inquiry Received</h3><p className="text-[#4A2E1F] mt-3">Thank you — our events team will reply within 24 hours with a bespoke proposal.</p><button onClick={onClose} className="mt-6 bg-[#2B1A12] text-white px-10 py-4 rounded-full text-xs tracking-widest font-bold">CLOSE</button></div> : (
          <>
            <p className="text-[10px] tracking-[0.3em] text-[#B98A4A] font-bold">PRIVATE EVENTS • INQUIRY</p>
            <h3 className="font-serif-display text-4xl mt-2">Plan Your Event</h3>
            <form onSubmit={(e)=>{e.preventDefault(); setDone(true);}} className="space-y-5 mt-7">
              <input required placeholder="Name" className="lux-input" /><input required placeholder="Email" type="email" className="lux-input" />
              <select required className="lux-input"><option value="">Event Type</option><option>Private Party</option><option>Bridal Event</option><option>Corporate Experience</option><option>Brand Activation</option><option>Museum / Cultural</option></select>
              <div className="grid grid-cols-2 gap-4"><input required type="date" className="lux-input" /><input required placeholder="Guest Count" className="lux-input" /></div>
              <input placeholder="Location (or 'In-studio')" className="lux-input" />
              <textarea placeholder="Tell us about your event" rows={3} className="lux-input resize-none" />
              <button className="w-full bg-[#2B1A12] text-[#FFF8E7] py-4 rounded-full text-xs tracking-[0.25em] font-bold">SUBMIT EVENT INQUIRY →</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- WHOLESALE MODAL ---------- */
function WholesaleModal({ onClose }: { onClose: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center md:p-6">
      <div className="absolute inset-0 bg-[#2B1A12]/75 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-[#FFF8E7] w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-t-[2rem] md:rounded-[2rem] animate-modalIn p-7 md:p-10">
        <button onClick={onClose} className="float-right w-10 h-10 rounded-full border border-[#2B1A12]/20">✕</button>
        {done ? <div className="text-center py-10 animate-fadeUp"><div className="w-20 h-20 mx-auto rounded-full bg-[#EFD98A] flex items-center justify-center text-3xl">✓</div><h3 className="font-serif-display text-4xl mt-5">Application Received</h3><p className="text-[#4A2E1F] mt-3">Our B2B team will contact you within 2 business days with wholesale pricing & samples.</p><button onClick={onClose} className="mt-6 bg-[#2B1A12] text-white px-10 py-4 rounded-full text-xs tracking-widest font-bold">CLOSE</button></div> : (
          <>
            <p className="text-[10px] tracking-[0.3em] text-[#B98A4A] font-bold">WHOLESALE • B2B PARTNERSHIP</p>
            <h3 className="font-serif-display text-4xl mt-2">Become a Partner</h3>
            <form onSubmit={(e)=>{e.preventDefault(); setDone(true);}} className="space-y-5 mt-7">
              <input required placeholder="Business Name" className="lux-input" /><input required placeholder="Contact Name" className="lux-input" /><input required placeholder="Business Email" type="email" className="lux-input" />
              <select required className="lux-input"><option value="">Business Type</option><option>Retail / Boutique</option><option>Hospitality</option><option>Hotel / Spa</option><option>Other Partner</option></select>
              <input placeholder="Monthly volume / locations" className="lux-input" />
              <textarea placeholder="Tell us about your business" rows={3} className="lux-input resize-none" />
              <button className="w-full bg-[#2B1A12] text-[#FFF8E7] py-4 rounded-full text-xs tracking-[0.25em] font-bold">SUBMIT PARTNERSHIP INQUIRY →</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
