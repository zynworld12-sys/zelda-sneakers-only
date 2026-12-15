import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Globe2, ShieldCheck, MapPin, Menu } from 'lucide-react';

const products = [
  {name:'Air Runner Classic', category:'Lifestyle', price:'$38.00', region:'Verified supplier · Guangzhou', img:'https://images.unsplash.com/photo-154 commerce' },
  {name:'Street Court Low', category:'Streetwear', price:'$42.00', region:'Verified supplier · Shenzhen', img:'https://images.unsplash.com/photo-1552346154-21d32810aba3' },
  {name:'Cloud Pace Sport', category:'Running', price:'$35.00', region:'Supplier · Ho Chi Minh City', img:'https://images.unsplash.com/photo- running' },
  {name:'Retro High OG', category:'Retro', price:'$49.00', region:'Verified supplier · Istanbul', img:'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519' }
];
const pics = [
 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85',
 'https://images.unsplash.com/photo- running?auto=format&fit=crop&w=900&q=85',
 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85'
];
function App(){
 const [query,setQuery]=useState(''); const [category,setCategory]=useState('All');
 const shown=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase())),[query,category]);
 return <div className="app">
  <div className="announcement">GLOBAL SNEAKER SOURCING · BUY WITH CONFIDENCE</div>
  <header><a className="brand" href="#"><span>Z</span>ELDA</a><nav><a href="#market">Marketplace</a><a href="#how">How it works</a><a href="#trust">Buyer protection</a></nav><div className="header-actions"><button className="iconbtn" aria-label="Shopping bag"><ShoppingBag size={19}/></button><button className="signin">Sign in</button><button className="menu"><Menu/></button></div></header>
  <main>
   <section className="hero"><div className="hero-copy"><div className="eyebrow"><Globe2 size={15}/> THE WORLD, YOUR SNEAKER MARKET</div><h1>Find your next<br/><em>great pair.</em></h1><p>Discover sneaker suppliers around the world. Compare offers, connect with verified sellers, and source with confidence.</p><a className="cta" href="#market">Explore marketplace <span>↗</span></a><div className="hero-note"><ShieldCheck size={16}/> Built for safer global sourcing</div></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=90" alt="Red sneaker"/><div className="image-tag">SNEAKERS ONLY <b>✦</b></div></div></section>
   <section className="trust-strip" id="trust"><div><ShieldCheck/><b>Buyer-first protection</b><span>Safer transactions</span></div><div><Globe2/><b>Worldwide suppliers</b><span>Source across borders</span></div><div><MapPin/><b>Location-aware discovery</b><span>Find suppliers near you</span></div></section>
   <section className="market" id="market"><div className="section-head"><div><div className="eyebrow">CURATED MARKETPLACE</div><h2>Explore sneakers</h2></div><div className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search sneakers..." /></div></div>
    <div className="filters">{['All','Lifestyle','Streetwear','Running','Retro'].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <div className="products">{shown.map((p,i)=><article className="product" key={p.name}><div className="product-image"><img src={pics[products.indexOf(p)]} alt={p.name}/><button className="bag" aria-label={'Add '+p.name+' to bag'}><ShoppingBag size={17}/></button></div><div className="product-meta"><span>{p.category}</span><span className="price">{p.price}</span></div><h3>{p.name}</h3><p className="supplier">{p.region}</p><button className="view">View supplier offer <span>↗</span></button></article>)}</div>
    {shown.length===0&&<p className="empty">No sneakers found. Try another search.</p>}
   </section>
   <section className="how" id="how"><div className="eyebrow">SIMPLE. GLOBAL. CONFIDENT.</div><h2>Source smarter with ZELDA.</h2><div className="steps"><div><b>01</b><h3>Discover</h3><p>Search styles and explore suppliers around the world.</p></div><div><b>02</b><h3>Compare</h3><p>Review product details and supplier information.</p></div><div><b>03</b><h3>Order with care</h3><p>Use buyer protection features when available.</p></div></div></section>
  </main><footer><a className="brand" href="#"><span>Z</span>ELDA</a><p>Global sneaker sourcing, made clearer.</p><small>© 2026 ZELDA. Sneakers Only.</small></footer>
 </div>
}
export default App;
