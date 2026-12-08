import React, { useEffect, useMemo, useState } from 'react';
import FlexCarousel from './components/FlexCarousel.jsx';

const seed = [
  {id:1, product:'Baby food', area:'Green Park', count:28, available:4, price:'₹180–₹240', category:'Essentials'},
  {id:2, product:'Organic rice', area:'Lake Road', count:19, available:2, price:'₹90–₹130/kg', category:'Groceries'},
  {id:3, product:'AA batteries', area:'Green Park', count:12, available:1, price:'₹35–₹60', category:'Electronics'},
  {id:4, product:'Engineering notebooks', area:'College Road', count:8, available:3, price:'₹45–₹75', category:'Stationery'},
  {id:5, product:'Pet food', area:'Lake Road', count:7, available:0, price:'₹120–₹300', category:'Essentials'},
];
const products = [
  {src:'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=1200&q=80&auto=format&fit=max',alt:'Grocery essentials arranged neatly',title:'Everyday essentials',subtitle:'Know what your neighbourhood needs'},
  {src:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=1200&q=80&auto=format&fit=max',alt:'A bowl of rice',title:'Smarter grocery stocking',subtitle:'Spot demand before shelves run empty'},
  {src:'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=1200&q=80&auto=format&fit=max',alt:'Stationery and notebooks',title:'Local stationery demand',subtitle:'Make better decisions with local signals'},
  {src:'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=1200&q=80&auto=format&fit=max',alt:'Pet food in a bowl',title:'Niche products matter',subtitle:'Discover needs large stores may overlook'}
];
const money = n => `₹${Number(n).toLocaleString('en-IN')}`;

export default function App(){

const [requests, setRequests] = useState(() => {
  try {
    const saved = JSON.parse(localStorage.getItem('mb_requests') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
});

const [inventory, setInventory] = useState(() => {
  try {
    const saved = JSON.parse(localStorage.getItem('mb_inventory') || 'null');
    return Array.isArray(saved)
      ? saved
          .filter(x => x && typeof x.product === 'string' && typeof x.area === 'string')
          .map(x => ({
            ...x,
            available: Math.max(0, Number(x.available) || 0)
          }))
      : seed.map(x => ({ ...x }));
  } catch {
    return seed.map(x => ({ ...x }));
  }
});
const [tab,setTab] = useState('overview');
const [notice,setNotice] = useState('');
  try {
    const saved = JSON.parse(localStorage.getItem('mb_inventory') || 'null');
    return Array.isArray(saved)
      ? saved
          .filter(x => x && typeof x.product === 'string' && typeof x.area === 'string')
          .map(x => ({...x, available: Math.max(0, Number(x.available) || 0)}))
      : seed.map(x => ({...x}));
  } catch {
    return seed.map(x => ({...x}));
  }
}); = useState(()=>{
  try {
    const saved = JSON.parse(localStorage.getItem('mb_inventory') || 'null');
    return Array.isArray(saved)
      ? saved
          .filter(x => x && typeof x.product === 'string' && typeof x.area === 'string')
          .map(x => ({...x, available: Math.max(0, Number(x.available) || 0)}))
      : seed.map(x => ({...x}));
  } catch {
    return seed.map(x => ({...x}));
  }
}); = useState(()=>{try{return JSON.parse(localStorage.getItem('mb_requests'))||[]}catch{return []}});
  const [inventory,setInventory] = useState(()=>{try{return JSON.parse(localStorage.getItem('mb_inventory'))||seed.map(x=>({...x}))}catch{return seed.map(x=>({...x}))}});
  const [tab,setTab] = useState('overview');
  const [notice,setNotice] = useState('');
  const [form,setForm] = useState({product:'',area:'Green Park',category:'Essentials',note:''});
  useEffect(()=>localStorage.setItem('mb_requests',JSON.stringify(requests)),[requests]);
  useEffect(()=>localStorage.setItem('mb_inventory',JSON.stringify(inventory)),[inventory]);
  const all = useMemo(()=>{
    // Start from editable inventory so stock changes are reflected everywhere.
   const grouped = inventory.map(item=>({
  ...item,
  count:0,
  liveCount:0,
  sampleCount:0,
  live:false
}));
    // Include the illustrative sample demand signals.
    seed.forEach(sample=>{
      const stock = inventory.find(x=>x.product.toLowerCase()===sample.product.toLowerCase() && x.area===sample.area);
      const existing = grouped.find(x=>x.product.toLowerCase()===sample.product.toLowerCase() && x.area===sample.area);
     const record = existing || {
  ...sample,
  sampleCount:0,
  liveCount:0,
  available:stock?.available ?? 0
};
     record.count += sample.count;
record.sampleCount += sample.count;
      record.available = stock?.available ?? record.available ?? 0;
      if (!existing) grouped.push(record);
    });
    // Add every submitted request to its product + area demand signal.
    requests.forEach(r=>{
      const existing = grouped.find(x=>x.product.toLowerCase()===r.product.toLowerCase() && x.area===r.area);
      if (existing) {
       existing.count += 1;
existing.liveCount += 1;
        existing.live = true;
        existing.category = r.category || existing.category;
      } else {
        grouped.push({
  id:`request-${r.createdAt || `${r.product}-${r.area}`}`,
  product:r.product,
  area:r.area,
  count:1,
  sampleCount:0,
  liveCount:1,
  available:0,
  category:r.category || 'Other',
  live:true
});
      }
    });
    return grouped.filter(x=>x.count>0);
  },[requests,inventory]);
  const totalRequests = 74 + requests.length;
  const unmet = all.reduce((n,x)=>n+(x.available===0?x.count:Math.max(0,x.count-x.available)),0);
  const opportunities = [...all].sort((a,b)=>(b.count-(b.available||0))-(a.count-(a.available||0)));
  
const recommendations = opportunities.map(x => {
  const demand = x.count;
  const stock = x.available || 0;
  const gap = Math.max(0, demand - stock);

  let priority = 'Low';
  let action = 'Monitor demand';

  if (demand > 0 && stock === 0) {
    priority = 'High';
    action = 'Consider stocking this product';
  } else if (gap >= 10) {
    priority = 'High';
    action = 'Increase available stock';
  } else if (gap > 0) {
    priority = 'Medium';
    action = 'Review stock levels';
  }

  return {
    ...x,
    gap,
    priority,
    action
  };
});

  
const requestTrend = useMemo(() => {
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const key = date.toLocaleDateString('en-CA');

    const count = requests.filter(r => {
      if (!r.createdAt) return false;
      return new Date(r.createdAt).toLocaleDateString('en-CA') === key;
    }).length;

    days.push({
      label: date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short'
      }),
      count
    });
  }

  return days;
}, [requests]);

const maxTrend = Math.max(1, ...requestTrend.map(d => d.count));


  
const submit = e => {
  e.preventDefault();

  const product = form.product.trim();

  if (!product || product.length > 100) {
    setNotice('Please enter a product name under 100 characters.');
    return;
  }

  setRequests(old => [{
    ...form,
    product,
    note: form.note.trim().slice(0, 300),
    createdAt: new Date().toISOString()
  }, ...old]);

  setForm({ ...form, product: '', note: '' });
  setNotice('Request added! It will appear in the demand insights on this browser.');

  setTimeout(() => setNotice(''), 4000);
};
const updateStock=(id,value)=>setInventory(old=>old.map(x=>x.id===id?{...x,available:Math.max(0,Number(value)||0)}:x));
  e.preventDefault();

  const product = form.product.trim();

  if (!product || product.length > 100) {
    setNotice('Please enter a product name under 100 characters.');
    return;
  }

  setRequests(old => [{
    ...form,
    product,
    note: form.note.trim().slice(0, 300),
    createdAt: new Date().toISOString()
  }, ...old]);

  setForm({...form, product:'', note:''});
  setNotice('Request added! It will appear in the demand insights on this browser.');
  setTimeout(() => setNotice(''), 4000);
}; setRequests(old=>[{...form,product:form.product.trim(),createdAt:new Date().toISOString()},...old]);setForm({...form,product:'',note:''});setNotice('Request added! It will appear in the demand insights on this browser.');setTimeout(()=>setNotice(''),4000)};
  const updateStock=(id,value)=>setInventory(old=>old.map(x=>x.id===id?{...x,available:Math.max(0,Number(value)||0)}:x));
  const nav=[['overview','Overview'],['demand','Demand insights'],['inventory','Inventory'],['customer','Request a product']];
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark">M</span><span>marketbridge<span className="brand-dot">.</span></span></a><nav aria-label="Main navigation">
  {nav.map(([id,label])=>(
    <button
      key={id}
      type="button"
      className={tab===id?'nav-link active':'nav-link'}
      onClick={()=>setTab(id)}
      aria-current={tab===id?'page':undefined}
    >
      {label}
    </button>
  ))}
</nav><button type="button" className="top-cta" onClick={()=>setTab('customer')}>Request a product <span>↗</span></button></header>
    <main id="home">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> LOCAL RETAIL, MADE INTELLIGENT</div><h1>Stock what people<br/><em>actually want.</em></h1><p className="hero-text">MarketBridge helps neighbourhood retailers discover what customers are looking for, what they cannot find, and what to stock next.</p><div className="hero-actions"><button className="primary" onClick={()=>setTab('demand')}>Explore demand insights <span>↗</span></button><button className="text-button" onClick={()=>setTab('customer')}>I'm looking for a product <span>→</span></button></div><div className="hero-proof"><div className="proof-avatars"><i>R</i><i>S</i><i>K</i></div><span>Built around real neighbourhood needs</span></div></div><div className="hero-visual"><div className="visual-tag">THE LOCAL DEMAND LOOP <span>01 — 04</span></div><div className="carousel-frame"><FlexCarousel items={products} cardHeight={0.66} gap={18} radius={18} fit="portrait" intro="rise" captions={true} autoplay={true} interval={5}/></div><div className="floating-note"><span className="note-icon">↗</span><div><b>Demand signals</b><small>Turn requests into decisions</small></div></div><div className="visual-foot"><span>INSIGHT THAT STARTS LOCALLY</span><span>SCROLL TO EXPLORE ↓</span></div></div></section>
      {tab==='overview'&&<>
        <section className="metrics"><div><span className="metric-label">DEMO CUSTOMER REQUESTS</span><strong>{totalRequests}</strong><small>Sample signals + requests submitted here</small></div><div><span className="metric-label">UNMET DEMAND SIGNALS</span><strong>{unmet}</strong><small>Calculated using the current stock snapshot</small></div><div><span className="metric-label">PRODUCT OPPORTUNITIES</span><strong>{all.length}</strong><small>Products with demand signals</small></div><div className="metric-callout"><span>THE OPPORTUNITY</span><p>Less guesswork.<br/><b>More relevant stock.</b></p></div></section>
        <section className="section-block"><div className="section-heading"><div><div className="eyebrow">A CLEARER VIEW OF YOUR MARKET</div><h2>Demand worth paying attention to.</h2></div><button className="inline-link" onClick={()=>setTab('demand')}>View all insights ↗</button></div><div className="opportunity-grid">{opportunities.slice(0,3).map((x,i)=><article className="opportunity-card" key={x.id}><div className="card-top"><span>0{i+1} / OPPORTUNITY</span><span className="trend">↗</span></div><h3>{x.product}</h3><p>{x.area} · {x.category}</p><div className="demand-bar"><span style={{width:`${Math.min(100,x.count*3)}%`}}/></div><div className="card-bottom"><b>{x.count} demand signals</b><span>{x.available===0?'Not stocked':`${x.available} in stock`}</span></div></article>)}</div></section>
        <section className="how-section"><div><div className="eyebrow">HOW MARKETBRIDGE WORKS</div><h2>Small signals.<br/><em>Smarter stocking.</em></h2><p>Customers tell us what they cannot find. Retailers see the patterns and decide what to stock next.</p></div><div className="steps"><div><b>01</b><span><strong>Customers request</strong><small>Share products you cannot find nearby.</small></span></div><div><b>02</b><span><strong>Demand becomes visible</strong><small>Requests are grouped by product and area.</small></span></div><div><b>03</b><span><strong>Retailers act</strong><small>Use the insights to guide stocking decisions.</small></span></div></div></section>
      </>}
      
{tab==='demand'&&<section className="workspace"><div className="section-heading"><div><div className="eyebrow">RETAILER WORKSPACE</div><h2>Demand insights</h2><p className="subtext">A sample view of products customers may be struggling to find.</p></div><span className="sample-pill">SAMPLE DEMAND + YOUR REQUESTS</span></div>

<div className="trend-section">
  <h3>Customer request trend</h3>
  <p className="subtext">Live requests received over the last 7 days.</p>
  <div className="trend-chart" role="img" aria-label="Customer requests received over the last seven days">
    {requestTrend.map((day, index) => (
      <div className="trend-column" key={index}>
        <span>{day.count}</span>
        <div className="trend-bar" aria-hidden="true" style={{height: `${Math.max(5, (day.count / maxTrend) * 100)}%`}} />
        <small>{day.label}</small>
      </div>
    ))}
  </div>
</div>

<div className="insight-summary">
  <div><small>REQUEST SIGNALS</small><b>{totalRequests}</b></div>
  <div><small>PRODUCTS TRACKED</small><b>{all.length}</b></div>
  <div><small>RECENT CUSTOMER INPUTS</small><b>{requests.length}</b></div>
</div>

<div className="table-wrap">
  <table>
    <thead>
      <tr>
        <th>PRODUCT</th>
        <th>AREA</th>
        <th>REQUESTS</th>
        <th>STOCK STATUS</th>
        <th>OPPORTUNITY</th>
        <th>RECOMMENDATION</th>
      </tr>
    </thead>
    <tbody>
      {recommendations.map((x,i)=>(
        <tr key={x.id}>
          <td><b>{x.product}</b><small>{x.category}</small></td>
          <td>{x.area}</td>
          <td>
            <b>{x.count}</b>
            <small>Sample: {x.sampleCount || 0} · Live: {x.liveCount || 0}</small>
          </td>
          <td>
            <span className={x.available===0?'status out':'status low'}>
              {x.available===0?'Not stocked':`${x.available} listed`}
            </span>
          </td>
          <td>
            <span className="score">
              {Math.max(1,Math.min(99,Math.round((x.count/(x.available+1))*9)))} / 99
            </span>
          </td>
          <td><b>{x.priority}</b><small>{x.action}</small></td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

<p className="footnote">
  Opportunity score is an illustrative prioritisation formula for this prototype, not a validated market forecast.
</p></section>}
      {tab==='customer'&&<section className="request-section"><div className="request-intro"><div className="eyebrow">CUSTOMER REQUESTS</div><h2>Can't find what<br/><em>you're looking for?</em></h2><p>Tell local retailers what you need. Your request helps make neighbourhood shopping more responsive.</p><div className="request-aside"><span>↗</span><p>No account needed for this demo.<br/>Just share the product and area.</p></div></div><form className="request-form" onSubmit={submit} aria-label="Customer product request"><div className="form-title">Make a product request <span>01 / 04</span></div><label htmlFor="product">What product are you looking for?<input id="product" name="product" required maxLength={100} value={form.product} onChange={e=>setForm({...form,product:e.target.value})} placeholder="e.g. Whole wheat pasta"/></label><div className="form-two"><label htmlFor="area">Your area<select id="area" name="area" value={form.area} onChange={e=>setForm({...form,area:e.target.value})}><option>Green Park</option><option>Lake Road</option><option>College Road</option><option>Market Square</option><option>Other / not listed</option></select></label><label htmlFor="category">Category<select id="category" name="category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Essentials</option><option>Groceries</option><option>Electronics</option><option>Stationery</option><option>Personal care</option><option>Other</option></select></label></div><label htmlFor="note">Any details? <span className="optional">OPTIONAL</span><textarea maxLength={300} value={form.note}onChange={e=>setForm({...form,note:e.target.value})} placeholder="Brand, size, price range, or anything helpful..." rows="3"/></label><button className="primary submit" type="submit">Submit product request <span>↗</span></button>{notice&&<p className="success-msg" role="status" aria-live="polite">✓ {notice}</p>}<small className="privacy-note">Prototype notice: requests are stored only in this browser, not sent to a live retailer network.</small></form></section>}
      <footer><a className="brand" href="#home"><span className="brand-mark">M</span><span>marketbridge<span className="brand-dot">.</span></span></a><span>LOCAL DEMAND. SMARTER DECISIONS.</span><span>Prototype · Built for Campus & Industries</span></footer>
    </main>
  </div>
}
