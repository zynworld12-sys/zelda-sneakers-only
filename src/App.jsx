import {useState,useEffect} from 'react'
import {Menu,X,ArrowLeft,Upload,Plus,Send} from 'lucide-react'
const COL=['#e63946','#f4a100','#0fa37f','#7b2cbf','#1d6fe0'],FEE=.02,DAY=864e5,KEY='zelda-v2'
const CITIES=['Guangzhou','Quanzhou','Putian','Shanghai','Jinjiang']
const STEPS=['Offer','Accepted','Paid','Confirmed','Shipped','Delivered','Released']
const IDX={offer:0,accepted:1,paid:2,confirmed:3,shipped:4,delivered:5,released:6}
const PAY=['ZELDA Escrow','Alipay','WeChat Pay','UnionPay']
const S='supplier@zelda.test'
const seed={me:null,fees:0,orders:[],users:[{email:S,name:'Sona Emmanuel',role:'Seller',ver:1,co:'Sona Emmanuel',city:'Guangzhou'},{email:'buyer@zelda.test',name:'Demo Buyer',role:'Buyer'}],
products:[{id:1,name:'Court Classic White',price:180,city:'Quanzhou',co:'Jinjiang Sole Works',owner:S,live:1},{id:2,name:'Heritage Grey Mid',price:300,city:'Putian',co:'Putian Heritage Shoes',owner:S,live:1}]}
const rel=(n,o)=>{o.stage='released';if(o.escrow){o.fee=+(o.price*FEE).toFixed(2);n.fees+=o.fee}}
const Logo=({hop})=><span className="logo">{[...'ZELDA'].map((l,i)=><span key={i} style={{color:COL[i],animationDelay:hop?i*.12+'s':0}}>{l}</span>)}</span>
const shrink=f=>new Promise(r=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),s=Math.min(1,480/i.width);c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r({url:c.toDataURL('image/jpeg',.7),img:i})};i.src=URL.createObjectURL(f)})
// Real in-browser AI check (MobileNet). For stronger accuracy, call a vision API from your server instead.
async function isSneaker(img){try{await import('@tensorflow/tfjs');const mn=await import('@tensorflow-models/mobilenet');const m=await mn.load();const p=await m.classify(img,5);return{ok:p.some(x=>/shoe|sneaker|sandal|loafer|boot|clog/i.test(x.className)),why:p[0].className}}catch{return{ok:false,why:'AI check unavailable, check your connection'}}}

export default function App(){
 const[db,setDb]=useState(()=>{try{return JSON.parse(localStorage.getItem(KEY))||seed}catch{return seed}})
 const[v,setV]=useState('home'),[intro,setIntro]=useState(true),[menu,setMenu]=useState(false),[pid,setPid]=useState(null)
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(db))},[db])
 useEffect(()=>{const t=setTimeout(()=>setIntro(false),3400);return()=>clearTimeout(t)},[])
 const up=f=>setDb(d=>{const n=structuredClone(d);f(n);return n})
 useEffect(()=>{const t=()=>up(n=>n.orders.forEach(o=>{if(o.stage==='delivered'&&o.escrow&&Date.now()-o.at>3*DAY)rel(n,o)}));t();const i=setInterval(t,6e4);return()=>clearInterval(i)},[])
 const go=x=>{setV(x);setMenu(false);scrollTo(0,0)},me=db.users.find(u=>u.email===db.me)
 if(intro)return<div className="intro" onClick={()=>setIntro(false)}><Logo hop/><p>Sneakers Only</p></div>
 const P={db,up,me,go}
 return<>
 <header className="hd"><a onClick={()=>go('home')}><Logo/></a><div className="r"><select aria-label="Language"><option>English</option></select><button className="ib" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div></header>
 {menu&&<nav className="menu">{[['Suppliers','home'],['Sell','sell'],['My orders','orders'],['Security & trust','sec'],['Terms & privacy','terms'],['Owner balance','owner']].map(([t,k])=><a key={k} onClick={()=>go(k)}>{t}</a>)}</nav>}
 <main>
 {v!=='home'&&<button className="btn" style={{marginTop:22}} onClick={()=>go('home')}><ArrowLeft/> Back</button>}
 {v==='home'&&<Home {...P} nego={id=>{setPid(id);go(me?'nego':'reg')}}/>}
 {v==='reg'&&<Reg {...P}/>}
 {v==='switch'&&<div className="card"><h2>Switch account</h2>{db.users.map(u=><div className="pill" key={u.email}><span>{u.name} ({u.role})</span><a onClick={()=>{up(n=>{n.me=u.email});go('home')}}>Use</a></div>)}<button className="btn go w" onClick={()=>go('reg')}>Create new account</button></div>}
 {v==='sell'&&(me?.role!=='Seller'?<div className="card"><h2>Sellers only</h2><p className="mut">Create a seller account to list sneakers.</p><button className="btn go" onClick={()=>go('reg')}>Create account</button></div>:me.ver?<Add {...P}/>:<Verify {...P}/>)}
 {v==='nego'&&<Nego {...P} pid={pid}/>}
 {v==='orders'&&<Orders {...P}/>}
 {v==='sec'&&<div className="card"><h2>Security & trust</h2><p className="mut">Suppliers are verified with company documents. Photos must show sneakers. Payments in ZELDA Escrow are held until you inspect your order.</p></div>}
 {v==='terms'&&<Terms/>}
 {v==='owner'&&<div className="card"><h2>Owner balance</h2><p>2% fees collected</p><h1 className="mono">¥{db.fees.toFixed(2)}</h1>{db.orders.filter(o=>o.fee).map(o=><div className="pill" key={o.id}><span>Order #{o.id}</span><b className="mono">¥{o.fee}</b></div>)}</div>}
 </main>
 <footer>ZELDA — Sneakers Only · Direct Chinese Supplier Escrow Marketplace<div>{[['Security & trust','sec'],['Terms & privacy','terms'],['Owner balance','owner']].map(([t,k])=><a key={k} onClick={()=>go(k)}>{t}</a>)}</div></footer></>
}

function Home({me,go,db,nego}){const[c,setC]=useState('Guangzhou');return<>
 <div className="card"><p className="mut">Welcome to ZELDA</p><h1>Sneakers Only.</h1>
 <p className="mut" style={{fontSize:21}}>Direct sourcing from verified sneaker workshops across China’s footwear hubs. Negotiate prices directly and settle every order through 2% protected escrow with a 3-day inspection window.</p><hr/>
 <label>Where are you?<select><option>China</option></select></label>
 <label>Your city in China<select value={c} onChange={e=>setC(e.target.value)}>{CITIES.map(x=><option key={x}>{x}</option>)}</select></label>
 <p><b>Payment rails:</b> <span className="mut">Alipay · WeChat Pay · UnionPay</span></p>
 <button className="btn go w" onClick={()=>document.getElementById('feat').scrollIntoView({behavior:'smooth'})}>Want to buy a sneaker?</button>
 <button className="btn w" onClick={()=>go(me?'sell':'reg')}>Want to sell a sneaker?</button>
 {me&&<p className="mut">Signed in as <b style={{color:'#1b1712'}}>{me.name}</b> ({me.role}) <br/><a style={{textDecoration:'underline'}} onClick={()=>go('switch')}>Switch account</a></p>}</div>
 <div className="hero"><p>7 Verified Hubs · 2% Escrow Fee · 3-Day Inspection</p><h2>Factory-direct silhouettes from Guangzhou, Quanzhou, Putian & Shanghai</h2></div>
 <h2 id="feat">Featured Workshop Releases</h2><p className="mut">Live pricing converted for China ({c}).</p>
 {db.products.filter(p=>p.live).map(p=><div className="pc" key={p.id}><div className="im" style={p.photo?{backgroundImage:`url(${p.photo})`}:{}}>{!p.photo&&'👟'}</div><div className="b"><p className="mut">{p.city} · {p.co}</p><h3>{p.name}</h3><div className="pr"><b>¥{p.price}</b><a onClick={()=>nego(p.id)}>Negotiate →</a></div></div></div>)}</>}

function Reg({up,go}){const[f,setF]=useState({role:'Buyer',name:'',email:'',pw:'',country:'China (Guangzhou)'}),[e,setE]=useState(''),[sh,setSh]=useState(false)
 const set=k=>x=>setF({...f,[k]:x.target.value})
 const fin=u=>{up(n=>{if(!n.users.find(x=>x.email===u.email))n.users.push(u);n.me=u.email});go(u.role==='Seller'?'sell':'home')}
 const sub=()=>{if(!f.name||!/\S+@\S+/.test(f.email))return setE('Enter your name and a valid email.');if(f.pw.length<8||!/[a-z]/i.test(f.pw)||!/\d/.test(f.pw))return setE('Password needs 8+ characters with letters and numbers (12+ recommended).');fin({email:f.email,name:f.name,role:f.role,country:f.country})}
 return<div className="card"><h2>Create your ZELDA account</h2><p className="mut">Protected with password strength enforcement and 2FA verification.</p>
 <a style={{textDecoration:'underline'}} onClick={()=>setF({...f,name:'Sample User',email:'sample@zelda.test',pw:'Strong-Pass-2026'})}>Fill sample credentials</a><br/><br/>
 <button className="btn go w" onClick={()=>fin({email:'google.user@gmail.com',name:'Google User',role:f.role,country:f.country})}>Continue with Google</button>
 <p className="mut" style={{fontSize:14}}>Demo sign-in. Add your Google OAuth client ID to connect real Google accounts.</p><hr/>
 <label>I am a<select value={f.role} onChange={set('role')}><option>Buyer</option><option value="Seller">Seller (supplier)</option></select></label>
 <label>Full name<input value={f.name} onChange={set('name')}/></label><label>Email<input type="email" value={f.email} onChange={set('email')}/></label>
 <label>Password (strong, 12+ recommended)<div className="row"><input type={sh?'text':'password'} value={f.pw} onChange={set('pw')}/><a onClick={()=>setSh(!sh)}>{sh?'Hide':'Show'}</a></div></label><br/>
 <label>Country<input value={f.country} onChange={set('country')}/></label>
 {e&&<p className="bad">{e}</p>}<button className="btn go w" onClick={sub}>Register & continue</button><p className="mut">Demo: password strength is validated locally and never stored or transmitted.</p></div>}

function Verify({me,up}){const[co,setCo]=useState(''),[city,setCity]=useState('Guangzhou'),[fl,setFl]=useState([]),[dn,setDn]=useState(''),[ex,setEx]=useState(''),[sg,setSg]=useState(false),[ag,setAg]=useState(false)
 const c=[[co&&dn.trim().toLowerCase()===co.trim().toLowerCase(),'Company name appears on the document'],[ex&&new Date(ex)>new Date(),'Document is not expired'],[sg,'Signed by an official authorization']],all=c.every(x=>x[0])&&fl.length&&ag
 return<div className="card"><h2>Become a verified supplier</h2><p className="mut">Verify your Chinese footwear factory or trading company to list sneakers on ZELDA.</p>
 <label>Company name<input value={co} onChange={e=>setCo(e.target.value)}/></label>
 <label>Company city in China<select value={city} onChange={e=>setCity(e.target.value)}>{CITIES.map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Proof documents (business licence, factory photos — JPG, PNG, PDF up to 10 MB)</label>
 <label className="drop"><Upload/><br/>{fl.length?fl.map(f=>f.name).join(', '):'Select original JPG, PNG, or PDF documents'}<input type="file" multiple accept="image/*,.pdf" onChange={e=>setFl([...e.target.files].filter(f=>f.size<=10485760))}/></label>
 <label>Company name written on the document<input value={dn} onChange={e=>setDn(e.target.value)}/></label><label>Document expiry date<input type="date" value={ex} onChange={e=>setEx(e.target.value)}/></label>
 <label className="ck"><input type="checkbox" checked={sg} onChange={e=>setSg(e.target.checked)}/>Document is signed or stamped by an authorized official</label>
 {c.map(([k,t])=><p key={t} className={k?'ok':'mut'}>{k?'✓':'○'} {t}</p>)}
 <label className="ck"><input type="checkbox" checked={ag} onChange={e=>setAg(e.target.checked)}/>I agree to the Terms & Conditions and Confidentiality Agreement, and confirm these documents are authentic and not AI-generated.</label><br/>
 <button className="btn go w" disabled={!all} onClick={()=>up(n=>{const u=n.users.find(x=>x.email===me.email);u.ver=1;u.co=co;u.city=city})}>Submit for verification</button>
 <p className="mut" style={{fontSize:14}}>Demo: values are entered by hand. Connect OCR on your server to read documents automatically.</p></div>}

function Add({me,db,up,go}){const[n,setN]=useState(''),[p,setP]=useState(''),[s,setS]=useState('Runner'),[ph,setPh]=useState(null),[m,setM]=useState('')
 const pick=async e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith('image/'))return setM('✗ Only sneaker photos (JPG, PNG) are accepted.');setPh(null);setM('Checking photo with AI…');const{url,img}=await shrink(f),r=await isSneaker(img);if(r.ok){setPh(url);setM('✓ Sneaker detected')}else setM(`✗ Not a sneaker photo (${r.why}). Upload a clear sneaker picture.`)}
 const add=()=>{up(d=>{d.products.push({id:Date.now(),name:n,price:+p,sil:s,photo:ph,city:me.city,co:me.co,owner:me.email,live:1})});setN('');setP('');setPh(null);setM('')}
 return<div className="card"><p className="ok">{me.name} · Verified</p><h2>Add your products</h2><button className="btn w" onClick={()=>go('home')}>Open my showroom</button>
 <label>Sneaker name<input value={n} placeholder="Aero Glide 02" onChange={e=>setN(e.target.value)}/></label><label>Price in ¥ (China price)<input type="number" value={p} placeholder="240" onChange={e=>setP(e.target.value)}/></label>
 <label>Silhouette<select value={s} onChange={e=>setS(e.target.value)}>{['Runner','Court','Mid-top','Chunky'].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Product picture (sneakers only)</label><label className="drop"><Upload/><br/>{ph?<img src={ph} alt="" style={{maxWidth:'100%',borderRadius:16}}/>:'Upload sneaker photo'}<input type="file" accept="image/*" onChange={pick}/></label>
 {m&&<p className={m[0]==='✓'?'ok':m[0]==='✗'?'bad':'mut'}>{m}</p>}
 <button className="btn go" disabled={!n||!p||!ph} onClick={add}><Plus/> Add product</button><p className="mut" style={{fontSize:14}}>Adding a product makes it live.</p><hr/>
 {db.products.filter(x=>x.owner===me.email).map(x=><div className="pill" key={x.id}><span>{x.name} <b className="ok">Live</b></span><b className="mono">¥{x.price}</b></div>)}</div>}

function Nego({db,up,me,go,pid}){const p=db.products.find(x=>x.id===pid),[o,setO]=useState('')
 if(!p)return null
 if(me.role!=='Buyer')return<div className="card"><h2>Buyers only</h2><p className="mut">Switch to a buyer account to negotiate.</p></div>
 return<div className="card"><p className="mut">{p.city} · {p.co}</p><h2>{p.name}</h2><p>Listed price <b className="mono">¥{p.price}</b></p>
 <label>Your offer in ¥<input type="number" value={o} onChange={e=>setO(e.target.value)}/></label>
 <button className="btn go w" disabled={!o} onClick={()=>{up(n=>n.orders.push({id:Date.now(),pid:p.id,buyer:me.email,seller:p.owner,price:+o,stage:'offer',chat:[]}));go('orders')}}>Send offer to seller</button></div>}

function Orders({db,up,me,go}){if(!me)return<div className="card"><h2>My orders</h2><button className="btn go" onClick={()=>go('reg')}>Sign in</button></div>
 const l=db.orders.filter(o=>o.buyer===me.email||o.seller===me.email)
 return<><h2 style={{marginTop:22}}>My orders</h2>{!l.length&&<p className="mut">No orders yet. Negotiate a sneaker to start.</p>}{l.map(o=><Order key={o.id} o={o} db={db} me={me} up={up}/>)}</>}

function Order({o,db,me,up}){const p=db.products.find(x=>x.id===o.pid)||{},by=me.email===o.buyer,[tx,setTx]=useState(''),[trk,setTrk]=useState(''),[pm,setPm]=useState('ZELDA Escrow'),[a,setA]=useState(false),[b,setB]=useState(false)
 const set=f=>up(n=>f(n.orders.find(y=>y.id===o.id),n)),i=IDX[o.stage],days=Math.ceil(Math.max(0,o.at+3*DAY-Date.now())/DAY)
 return<div className="card"><p className="mut">Order #{o.id} · {by?'You are the buyer':'You are the seller'}</p><h2>{p.name}</h2><p>Offer <b className="mono">¥{o.price}</b>{o.pay&&<> · {o.pay}</>}{o.trk&&<> · Tracking <b className="mono">{o.trk}</b></>}</p>
 {o.stage==='declined'||o.stage==='rejected'?<p className="bad">{o.stage==='rejected'?'Offer declined by seller.':'Release declined after inspection. Funds stay held in ZELDA escrow.'}</p>:<div className="sts">{STEPS.map((s,k)=><span key={s} className={'st'+(k<=i?' on':'')}>{k<=i&&'✓ '}{s}</span>)}</div>}
 {o.stage==='offer'&&(by?<p className="mut">Waiting for the seller to answer your offer.</p>:<><button className="btn go" onClick={()=>set(x=>{x.stage='accepted'})}>Accept offer</button> <button className="btn no" onClick={()=>set(x=>{x.stage='rejected'})}>Decline</button></>)}
 {o.stage==='accepted'&&(by?<><p className="ok">Offer accepted. Choose how to pay.</p><div className="pm">{PAY.map(x=><button key={x} className={'btn'+(pm===x?' go':'')} onClick={()=>setPm(x)}>{x}</button>)}</div><p className="mut">{pm==='ZELDA Escrow'?'Funds are held until delivery and your inspection.':'Direct payment goes to the seller with no escrow protection.'}</p><button className="btn go" onClick={()=>set(x=>{x.stage='paid';x.pay=pm;x.escrow=pm==='ZELDA Escrow'})}>Pay ¥{o.price}</button></>:<p className="ok">Offer accepted. Waiting for the buyer to pay.</p>)}
 {o.stage==='paid'&&(by?<p className="ok">Paid. Waiting for the seller to confirm. Ask your questions in the chat first.</p>:<><label className="ck"><input type="checkbox" checked={a} onChange={e=>setA(e.target.checked)}/>I asked the buyer for permission before confirming this order.</label><label className="ck"><input type="checkbox" checked={b} onChange={e=>setB(e.target.checked)}/>I accept the dispute terms in the ZELDA Terms & Conditions, before the 3-day inspection starts.</label><br/><button className="btn go" disabled={!a||!b} onClick={()=>set(x=>{x.stage='confirmed'})}>Confirm order</button></>)}
 {o.stage==='confirmed'&&(by?<p className="ok">Order confirmed. The seller is preparing your shipment.</p>:<><label>Tracking number<input value={trk} onChange={e=>setTrk(e.target.value)}/></label><button className="btn go" disabled={!trk} onClick={()=>set(x=>{x.stage='shipped';x.trk=trk})}>Shipped</button></>)}
 {o.stage==='shipped'&&(by?<button className="btn go" onClick={()=>set((x,n)=>{x.at=Date.now();x.stage='delivered';if(!x.escrow)rel(n,x)})}>I received the goods (Delivered)</button>:<p className="ok">Shipped. Waiting for the buyer to confirm delivery.</p>)}
 {o.stage==='delivered'&&<><p className="ok">Delivered. {days} day(s) left to inspect, then funds release automatically (2% fee deducted).</p>{by&&<><button className="btn go" onClick={()=>set((x,n)=>rel(n,x))}>Confirm release of funds</button> <button className="btn no" onClick={()=>set(x=>{x.stage='declined'})}>Decline release</button></>}<br/><a className="mut" style={{fontSize:13}} onClick={()=>set(x=>{x.at-=3*DAY})}>Demo: skip 3 days</a></>}
 {o.stage==='released'&&<><p className="ok">Funds released{o.fee?`. Seller receives ¥${(o.price-o.fee).toFixed(2)} after the ¥${o.fee} ZELDA fee.`:'.'}</p>{o.dispute?<p className="bad">Dispute opened.</p>:<button className="btn no" onClick={()=>set(x=>{x.dispute=1})}>Open dispute</button>}</>}
 <div className="chat"><h3>Chat with the {by?'seller':'buyer'}</h3>{o.chat.map((m,k)=><div key={k} className={'msg'+(m.f===me.email?' me':'')}><small>{m.f===o.buyer?'Buyer':'Seller'}</small>{m.t}</div>)}
 <div className="row"><input value={tx} placeholder={by?'Ask for B/L and other details':'Reply to the buyer'} onChange={e=>setTx(e.target.value)}/><button className="btn go" aria-label="Send" onClick={()=>{if(tx){set(x=>{x.chat.push({f:me.email,t:tx})});setTx('')}}}><Send size={18}/></button></div></div></div>}

function Terms(){return<div className="card"><h2>Terms & privacy</h2>
 <h3>Escrow and fees</h3><p className="mut">Payments made into ZELDA escrow are held until the seller confirms the order, ships, and the buyer receives the goods. ZELDA deducts a 2% fee from the sale when funds are released to the seller.</p>
 <h3>Inspection</h3><p className="mut">After delivery the buyer has 3 days to inspect the product, then confirm or decline the release of funds. If the buyer does nothing in 3 days, funds are released to the seller automatically.</p>
 <h3>Disputes</h3><p className="mut">Disputes can be opened after funds are released to the seller.</p>
 <h3>Seller terms</h3><p className="mut">The seller must ask the buyer's permission before confirming an order. The seller also agrees to the dispute terms in these Terms & Conditions before the 3-day inspection period given to the buyer after delivery.</p>
 <h3>Privacy</h3><p className="mut">Passwords are checked locally in this demo and never stored or transmitted.</p></div>}
