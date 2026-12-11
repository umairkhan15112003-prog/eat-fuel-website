import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChefHat, Clock3, Instagram, MapPin, Menu as MenuIcon, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import './styles.css';

const PHOTO = {
  eggs: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85',
  chilla: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
  bowl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85',
  chicken: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85',
  wrap: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85',
  sandwich: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85',
  salad: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
  shake: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=85',
  coffee: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
  chai: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85'
};
const item = (id, category, name, description, price, image, tag='') => ({ id, category, name, description, price, image, tag });
const DEFAULT_MENU = [
  item(1,'Breakfast & Chai','Boiled Eggs','3 eggs, chaat masala, pepper · 19g protein · 220 kcal',79,'/images/boiled-eggs.webp','19G PROTEIN'),
  item(2,'Breakfast & Chai','Masala Omelette + Toast','3 eggs, onion, tomato, chilli, 2 multigrain toast · 25g protein · 500 kcal',119,'/images/masala-omelette.webp','25G PROTEIN'),
  item(3,'Breakfast & Chai','Egg Bhurji + Toast','3 eggs, masala scramble, 2 multigrain toast · 25g protein · 490 kcal',129,'/images/egg-bhurji.webp','25G PROTEIN'),
  item(4,'Breakfast & Chai','Boiled Egg Bhurji + Toast','3 boiled eggs tossed in masala, 2 multigrain toast · 25g protein · 490 kcal',129,'/images/boiled-egg-bhurji.webp','NEW'),
  item(5,'Breakfast & Chai','Moong Dal Paneer Chilla','2 chillas with paneer filling and green chutney · 35g protein · 650 kcal',139,'/images/paneer-chilla.webp','35G PROTEIN'),
  item(6,'Breakfast & Chai','Protein Oats Bowl','Whey, banana, peanut butter, pumpkin and flax seeds · 33g protein · 640 kcal',149,'/images/protein-oats.webp','33G PROTEIN'),
  item(7,'Breakfast & Chai','Breakfast of the Day','₹59 daily special: Mon Poha, Tue Upma, Wed Poha, Thu Upma, Fri Poha, Sat Upma. Sunday closed. Approx. 11g protein · 390 kcal.',59,'/images/poha.webp','DAILY SPECIAL'),
  item(8,'Breakfast & Chai','Chai','Ginger-cardamom chai, fresh every hour · 100 kcal',25,'/images/chai.webp'),
  item(9,'Breakfast & Chai','Bun Maska','Soft bun, butter, toasted on the tawa · 230 kcal',39,'/images/bun-maska.webp'),
  item(10,'Breakfast & Chai','Chai + Bun Maska','Chai and toasted bun maska combo · 330 kcal',59,'/images/chai-bun.webp','SAVE ₹5'),
  item(11,'Protein Bowls','Chicken Tikka Bowl — Regular','Rice, char-grilled chicken breast, fresh veg and choice of gravy · 37g protein · 590 kcal',209,'/images/chicken-tikka-bowl.webp','37G PROTEIN'),
  item(12,'Protein Bowls','Chicken Tikka Bowl — Large','Large rice bowl with char-grilled chicken breast, fresh veg and choice of gravy · 54g protein · 810 kcal',279,'/images/chicken-tikka-bowl.webp','54G PROTEIN'),
  item(13,'Protein Bowls','Chicken Shawarma Bowl — Regular','Rice, chicken, garlic-yogurt sauce, pickled onion and fresh veg · 37g protein · 590 kcal',209,'/images/chicken-shawarma-bowl.webp','37G PROTEIN'),
  item(14,'Protein Bowls','Chicken Shawarma Bowl — Large','Large rice bowl with chicken, garlic-yogurt sauce, pickled onion and fresh veg · 54g protein · 810 kcal',279,'/images/chicken-shawarma-bowl.webp','54G PROTEIN'),
  item(15,'Protein Bowls','Paneer Tikka Bowl — Regular','Rice, tawa-grilled paneer tikka, fresh veg and choice of gravy · 26g protein · 700 kcal',209,'/images/paneer-tikka-bowl.webp','26G PROTEIN'),
  item(16,'Protein Bowls','Paneer Tikka Bowl — Large','Large rice bowl with tawa-grilled paneer tikka, fresh veg and choice of gravy · 38g protein · 970 kcal',279,'/images/paneer-tikka-bowl.webp','38G PROTEIN'),
  item(17,'Protein Bowls','Soya Keema Bowl — Regular','Rice bowl with spiced soya keema and green peas · 34g protein · 600 kcal',129,'/images/soya-keema-bowl.webp','BEST VALUE'),
  item(18,'Protein Bowls','Soya Keema Bowl — Large','Large rice bowl with spiced soya keema and green peas · 49g protein · 840 kcal',169,'/images/soya-keema-bowl.webp','49G PROTEIN'),
  item(19,'Wraps','Chicken Tikka Wrap','Multigrain, rolled fresh; veg and pickled onion · 35g protein · 430 kcal',209,PHOTO.wrap),
  item(20,'Wraps','Chicken Shawarma Wrap','Multigrain, rolled fresh; garlic-yogurt and pickled onion · 35g protein · 430 kcal',209,PHOTO.wrap),
  item(21,'Wraps','Paneer Tikka Wrap','Multigrain, rolled fresh; veg and pickled onion · 24g protein · 540 kcal',209,PHOTO.wrap),
  item(22,'Wraps','Soya Keema Wrap','Multigrain, rolled fresh; onion and coriander · 31g protein · 430 kcal',129,PHOTO.wrap),
  item(23,'Sandwiches','Chicken Tikka Sandwich','Multigrain, tawa-grilled; onion and tomato · 36g protein · 480 kcal',209,PHOTO.sandwich),
  item(24,'Sandwiches','Chicken Shawarma Sandwich','Multigrain, tawa-grilled; garlic-yogurt · 36g protein · 480 kcal',209,PHOTO.sandwich),
  item(25,'Sandwiches','Paneer Tikka Sandwich','Multigrain, tawa-grilled; onion and tomato · 25g protein · 590 kcal',209,PHOTO.sandwich),
  item(26,'Sandwiches','Soya Keema Sandwich','Multigrain, tawa-grilled; onion and tomato · 32g protein · 480 kcal',129,PHOTO.sandwich),
  item(27,'Salads','Chicken Tikka Salad','Warm tikka over 200g crunchy greens, cucumber, tomato, capsicum and onion · 32g protein · 330 kcal',219,PHOTO.salad,'NO RICE · NO BREAD'),
  item(28,'Salads','Paneer Tikka Salad','Warm paneer over 200g crunchy greens · 21g protein · 440 kcal',219,PHOTO.salad,'NO RICE · NO BREAD'),
  item(29,'Salads','Soya Keema Salad','Soya keema, greens, lemon and chaat masala · 28g protein · 340 kcal',129,PHOTO.salad,'NO RICE · NO BREAD'),
  item(30,'Shakes & Coffee','Classic Whey Shake','Chocolate or vanilla whey, chilled milk · 24g protein · 260 kcal',149,PHOTO.shake),
  item(31,'Shakes & Coffee','Daily Driver','Whey, banana, peanut butter, milk · 37g protein · 520 kcal',229,PHOTO.shake,'37G PROTEIN'),
  item(32,'Shakes & Coffee','Protein Cold Coffee','Coffee, milk and whey, no added sugar · 32g protein · 350 kcal',209,PHOTO.coffee,'32G PROTEIN'),
  item(33,'Shakes & Coffee','Classic Cold Coffee','Chilled, café-style · 6g protein · 230 kcal',119,PHOTO.coffee),
  item(34,'Shakes & Coffee','Black Coffee','Hot or iced · 40 kcal',69,PHOTO.coffee),
  item(35,'Meal Plans','Veg Monthly Meal Plan','30 regular Paneer Tikka bowls · ₹167 per meal · Save ₹1,271 · 26g protein and 700 kcal per meal. Lunch 12–3 PM or dinner 6–9 PM. Skip days when needed: use 30 meals within 32 days.',4999,PHOTO.bowl,'30 MEALS'),
  item(36,'Meal Plans','Non-Veg Monthly Meal Plan','30 regular Chicken Tikka or Shawarma bowls · ₹183 per meal · Save ₹771 · 37g protein and 590 kcal per meal. Lunch 12–3 PM or dinner 6–9 PM. Skip days when needed: use 30 meals within 32 days.',5499,PHOTO.chicken,'30 MEALS'),
  item(37,'Add-ons','Extra Chicken / Paneer 50g','Add to any bowl, wrap, sandwich or salad. Chicken +15g protein; paneer +9g protein.',69,PHOTO.chicken),
  item(38,'Add-ons','Extra Chicken / Paneer 100g','Add to any bowl, wrap, sandwich or salad. Chicken +29g protein; paneer +18g protein.',129,PHOTO.chicken),
  item(39,'Add-ons','Boiled Egg','Add-on · +6g protein',25,PHOTO.eggs),
  item(40,'Add-ons','Cheese Slice','Add-on',25,PHOTO.sandwich),
  item(41,'Add-ons','Quinoa Instead of Rice','Swap rice for quinoa in a bowl',40,PHOTO.bowl),
  item(42,'Add-ons','Parcel','Packaging charge',20,PHOTO.bowl)
];
const CONFIG = { whatsapp: '918055772945', address: '3rd Floor, Fuel, Swastik Trade Center, inside 24Seven Gym, Bodhale Nagar, Samta Nagar, Nashik, Maharashtra 422006', hours: 'Monday–Saturday · 7 AM–11 PM · Sunday closed', instagram: 'https://instagram.com/fuelproteincafe', currency: '₹' };

function App() {
  const [introDone, setIntroDone] = useState(() => sessionStorage.getItem('fuel-intro-seen') === '1');
  const [introOpening, setIntroOpening] = useState(false);
  const [menu, setMenu] = useState(() => { try { return JSON.parse(localStorage.getItem('eatfuel-menu-v3')) || DEFAULT_MENU; } catch { return DEFAULT_MENU; } });
  const [active, setActive] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(menu.map(x => x.category))], [menu]);
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [newItem, setNewItem] = useState({ name: '', category: 'Protein Bowls', description: '', price: '', image: '', tag: '' });
  useEffect(() => { localStorage.setItem('eatfuel-menu-v3', JSON.stringify(menu)); }, [menu]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [active, menu]);
  const filtered = active === 'All' ? menu : menu.filter(x => x.category === active);
  const count = Object.values(cart).reduce((a,b) => a+b, 0);
  const total = useMemo(() => menu.reduce((sum, item) => sum + (cart[item.id] || 0) * Number(item.price), 0), [cart, menu]);
  const add = id => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = id => setCart(c => { const n = { ...c, [id]: Math.max(0, (c[id] || 0) - 1) }; if (!n[id]) delete n[id]; return n; });
  const orderText = () => {
    const lines = menu.filter(x => cart[x.id]).map(x => `${x.name} x ${cart[x.id]} — ${CONFIG.currency}${x.price * cart[x.id]}`);
    return `Hi Eat Fuel! I'd like to place an order:\n\n${lines.join('\n')}\n\nTotal: ${CONFIG.currency}${total}\nPlease confirm availability. `;
  };
  const order = () => window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(orderText())}`, '_blank', 'noopener,noreferrer');
  const addMenuItem = e => { e.preventDefault(); if (!newItem.name || !newItem.price) return; setMenu(m => [...m, { ...newItem, id: Date.now(), price: Number(newItem.price), image: newItem.image || DEFAULT_MENU[0].image }]); setNewItem({ name:'', category:'Protein Bowls', description:'', price:'', image:'', tag:'' }); setNotice('Menu item added.'); };
  const deleteItem = id => { setMenu(m => m.filter(x => x.id !== id)); setNotice('Menu item removed.'); };
  const login = e => { e.preventDefault(); if (password === 'eatfuel2026') { setAdminAuthed(true); setPassword(''); } else setNotice('Incorrect password.'); };
  return <>
    {!introDone && <div className={introOpening ? "fuel-intro opening" : "fuel-intro"} role="dialog" aria-label="Welcome to FUEL"><div className="intro-glow"></div><div className="intro-brand">FUEL<span>.</span></div><p className="intro-kicker">EAT CLEAN · TRAIN HARD</p><div className="cooker-scene"><div className="cooker-steam steam-one"></div><div className="cooker-steam steam-two"></div><div className="cooker-lid"><i></i></div><div className="cooker-pot"><b>FUEL.</b></div><div className="cooker-base"></div></div><button className="intro-enter" onClick={()=>{if(!introOpening){setIntroOpening(true);window.setTimeout(()=>{sessionStorage.setItem('fuel-intro-seen','1');setIntroDone(true)},1100)}}}>TAP TO OPEN <ArrowUpRight size={17}/></button><small className="intro-foot">FRESH FOOD. REAL FUEL.</small></div>}
    <div className="announcement"><span>EAT CLEAN · TRAIN HARD</span><span className="announce-right">EVERY PORTION WEIGHED · MADE TO ORDER</span></div>
    <header className="header"><a className="brand" href="#home" aria-label="Eat Fuel home"><span className="brand-mark">FUEL<span>.</span></span><span className="brand-name">EAT CLEAN<small>TRAIN HARD</small></span></a>
      <nav className={mobileNav ? 'nav open' : 'nav'}><a onClick={()=>setMobileNav(false)} href="#home">HOME</a><a onClick={()=>setMobileNav(false)} href="#menu">MENU</a><a onClick={()=>setMobileNav(false)} href="#story">ABOUT</a><a onClick={()=>setMobileNav(false)} href="#visit">CONTACT</a><button className="nav-order" onClick={()=>{setCartOpen(true);setMobileNav(false)}}>ORDER NOW <ArrowUpRight size={15}/></button></nav>
      <a className="header-whatsapp" href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">◉ +91 80557 72945</a><div className="header-actions"><button className="bag-button" onClick={()=>setCartOpen(true)} aria-label="Open cart"><ShoppingBag size={19}/><span>{count}</span></button><button className="mobile-toggle" onClick={()=>setMobileNav(!mobileNav)} aria-label="Toggle menu">{mobileNav?<X/>:<MenuIcon/>}</button></div>
    </header>
    <main>
      <section className="menu-hero" id="home"><div className="menu-hero-copy"><div className="eyebrow"><span></span> MADE TO ORDER · MON–SAT</div><h1>BREAKFAST</h1><p>Eggs, chilla and oats, cooked fresh when you order.</p></div><div className="menu-hero-art" aria-hidden="true"></div><a className="hero-whatsapp" href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">WHATSAPP ORDER <ArrowUpRight size={15}/></a></section>
      <section className="menu-section section-pad" id="menu"><div className="menu-title-row reveal"><div><div className="eyebrow dark"><span></span> FUEL YOUR DAY</div><h2>BREAKFAST & CHAI</h2><p>Eggs, chilla and oats, cooked fresh when you order.</p></div><div className="menu-count">{filtered.length.toString().padStart(2,'0')} ITEMS · FRESH DAILY</div></div>
        <div className="menu-controls reveal"><div className="filters">{categories.map(c=><button key={c} onClick={()=>setActive(c)} className={active===c?'filter active':'filter'}>{c}</button>)}</div><span className="menu-count">{filtered.length.toString().padStart(2,'0')} ITEMS / FRESH DAILY</span></div>
        <div className="menu-grid">{filtered.map((item,i)=><article className="food-card reveal" key={item.id} style={{transitionDelay:`${(i%3)*90}ms`}}><div className="food-image"><img src={item.image} alt={item.name} loading="lazy"/><span className="food-index">0{i+1}</span>{item.tag&&<span className="food-tag">{item.tag}</span>}<button className="add-button" onClick={()=>add(item.id)} aria-label={`Add ${item.name}`}><Plus size={20}/></button></div><div className="food-info"><div><h3>{item.name}</h3><p>{item.description}</p></div><strong>{CONFIG.currency}{item.price}</strong></div></article>)}</div>
        <div className="weekly-strip reveal"><div className="weekly-title"><span>ONE DISH EACH DAY</span><b>BREAKFAST OF THE DAY</b><strong>₹59</strong><small>11g protein · 390 kcal</small></div><div className="weekly-days">{[['MON','POHA'],['TUE','UPMA'],['WED','POHA'],['THU','UPMA'],['FRI','POHA'],['SAT','UPMA'],['SUN','CLOSED']].map(([day,dish])=><div key={day}><small>{day}</small><b>{dish}</b></div>)}</div></div>
        <div className="menu-bottom"><span>PROTEIN AND CALORIES ARE APPROXIMATE · MADE TO ORDER MON–SAT</span><button onClick={()=>setCartOpen(true)} className="outline-button">BUILD YOUR ORDER <ArrowUpRight size={16}/></button></div>
      </section>
      <section className="manifesto" id="story"><div className="manifesto-image"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=85" alt="Fresh ingredients prepared with care" loading="lazy"/></div><div className="manifesto-copy reveal"><div className="eyebrow"><span></span> THE FUEL PHILOSOPHY</div><h2>Eat clean.<br/><em>Train hard.</em></h2><p>FUEL is built around food that works as hard as you do. Every portion is weighed, with protein and calories shown to help you make informed choices.</p><p>From protein bowls and multigrain wraps to whey-powered shakes, find your everyday fuel made to order.</p><a href="#visit" className="button button-lime">COME SAY HELLO <ArrowUpRight size={17}/></a><div className="manifesto-note">EAT CLEAN · TRAIN HARD · REPEAT</div></div></section>
      <section className="values section-pad"><div className="eyebrow dark reveal"><span></span> THE EAT FUEL WAY</div><div className="values-grid"><div className="value reveal"><span>01</span><ChefHat/><h3>Portions weighed</h3><p>Every portion weighed, with protein and calories shown as approximate values.</p></div><div className="value reveal"><span>02</span><Sparkles/><h3>Protein your way</h3><p>Choose chicken, paneer or soya, then make it a bowl, wrap, sandwich or salad.</p></div><div className="value reveal"><span>03</span><Clock3/><h3>Made to order</h3><p>Breakfast, shakes and protein meals prepared fresh when you order.</p></div></div></section>
      <section className="visit" id="visit"><div className="visit-inner reveal"><div className="eyebrow"><span></span> VISIT FUEL</div><h2>Find your<br/><em>fuel.</em></h2><p>Find us inside 24Seven Gym, Bodhale Nagar, Nashik. Drop in after your workout or order directly on WhatsApp.</p><div className="visit-details"><div><MapPin/><span><b>FIND US</b>{CONFIG.address}<br/><a className="directions-link" href="https://www.google.com/maps/search/?api=1&query=Fuel+Swastik+Trade+Center+Bodhale+Nagar+Nashik+422006" target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a></span></div><div><Clock3/><span><b>OPENING HOURS</b>{CONFIG.hours}<br/><a className="directions-link" href="tel:+918055772945">CALL +91 80557 72945</a></span></div></div><a className="button button-lime" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hi Eat Fuel! I would like to know more.')}`} target="_blank" rel="noreferrer">CHAT WITH US <ArrowUpRight size={17}/></a></div><div className="visit-image"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1300&q=85" alt="Warm modern restaurant interior" loading="lazy"/></div></section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">FUEL<span>.</span></span><span className="brand-name">EAT CLEAN<small>TRAIN HARD</small></span></a><p>EAT CLEAN.<br/>TRAIN HARD.</p><div className="footer-social"><a href={CONFIG.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a><a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">WA</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} EAT FUEL. ALL RIGHTS RESERVED.</span><button onClick={()=>{setAdminOpen(true);setAdminAuthed(false)}}>STAFF ACCESS</button><a href="#home">BACK TO TOP ↑</a></div></footer>
    {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-panel"><div className="panel-head"><div><span className="eyebrow dark">YOUR GOOD STUFF</span><h2>Your order<span>.</span></h2></div><button className="close" onClick={()=>setCartOpen(false)}><X/></button></div>{count===0?<div className="empty-cart"><ShoppingBag size={38}/><h3>Your bag is taking a break.</h3><p>Add something delicious from the menu.</p><button className="button button-dark" onClick={()=>setCartOpen(false)}>EXPLORE MENU <ArrowRight size={16}/></button></div>:<><div className="cart-items">{menu.filter(x=>cart[x.id]).map(x=><div className="cart-item" key={x.id}><img src={x.image} alt=""/><div className="cart-item-copy"><b>{x.name}</b><span>{CONFIG.currency}{x.price}</span><div className="qty"><button onClick={()=>remove(x.id)}><Minus size={13}/></button><span>{cart[x.id]}</span><button onClick={()=>add(x.id)}><Plus size={13}/></button></div></div><strong>{CONFIG.currency}{x.price*cart[x.id]}</strong></div>)}</div><div className="cart-total"><span>ESTIMATED TOTAL</span><b>{CONFIG.currency}{total}</b></div><p className="cart-hint">Your order will open in WhatsApp for confirmation. Payment and availability are confirmed by our team.</p><button className="button button-lime checkout" onClick={order}>ORDER ON WHATSAPP <ArrowUpRight size={17}/></button></>}</aside></div>}
    {adminOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setAdminOpen(false)}}><aside className="admin-panel"><div className="panel-head"><div><span className="eyebrow dark">EAT FUEL / BACK OFFICE</span><h2>Admin<span>.</span></h2></div><button className="close" onClick={()=>setAdminOpen(false)}><X/></button></div>{!adminAuthed?<form className="login-form" onSubmit={login}><p>Sign in to manage your menu.</p><label>ADMIN PASSWORD<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" autoComplete="current-password"/></label><button className="button button-dark" type="submit">SIGN IN <ArrowRight size={16}/></button><small>Demo password: eatfuel2026. Change this before public launch.</small></form>:<div className="admin-content"><div className="admin-stats"><div><span>MENU ITEMS</span><b>{menu.length}</b></div><div><span>LOCAL CART ITEMS</span><b>{count}</b></div></div><h3>Manage menu</h3><form className="add-form" onSubmit={addMenuItem}><input placeholder="Item name" value={newItem.name} onChange={e=>setNewItem({...newItem,name:e.target.value})} required/><input placeholder="Price (₹)" type="number" min="1" value={newItem.price} onChange={e=>setNewItem({...newItem,price:e.target.value})} required/><select value={newItem.category} onChange={e=>setNewItem({...newItem,category:e.target.value})}>{categories.filter(c=>c!=='All').map(c=><option key={c}>{c}</option>)}</select><input placeholder="Image URL (optional)" value={newItem.image} onChange={e=>setNewItem({...newItem,image:e.target.value})}/><textarea placeholder="Short description" value={newItem.description} onChange={e=>setNewItem({...newItem,description:e.target.value})}/><button className="button button-dark" type="submit">ADD MENU ITEM <Plus size={16}/></button></form><div className="admin-list">{menu.map(x=><div key={x.id}><span>{x.name}<small>{CONFIG.currency}{x.price} · {x.category}</small></span><button onClick={()=>deleteItem(x.id)} aria-label={`Delete ${x.name}`}><X size={16}/></button></div>)}</div><button className="reset-button" onClick={()=>{if(confirm('Restore the original demo menu?'))setMenu(DEFAULT_MENU)}}>RESTORE DEMO MENU</button><p className="admin-warning">This demo dashboard saves changes in this browser only (localStorage). It is not a secure multi-user backend. Connect a database and real authentication before production use.</p></div>}{notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}</aside></div>}
    <a className="whatsapp-float" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hi Eat Fuel!')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WA</a>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
