import { useState } from 'react'
function Dish({ m, onAdd }) {
  const [spice, setSpice] = useState('Medium'), [extra, setExtra] = useState(0), [note, setNote] = useState('')
  const hot = m.cat === 'Starters' || m.cat === 'Main Course'
  return <article className="box"><h3>{m.name}</h3><p className="mute">{m.tags.replaceAll(',', ', ')}</p>
    {m.allergy && <p className="mute">Contains: {m.allergy}</p>}<p><b>₹{m.price}</b></p>
    {m.out ? <p className="bad">Out of stock</p> : <div className="row">
      {hot && <><select aria-label="Spice level" value={spice} onChange={e => setSpice(e.target.value)}><option>Mild</option><option>Medium</option><option>Hot</option></select>
        <select aria-label="Portion" value={extra} onChange={e => setExtra(+e.target.value)}><option value={0}>Regular</option><option value={80}>Large +₹80</option></select></>}
      <input placeholder="Note, e.g. no onions" value={note} onChange={e => setNote(e.target.value)} />
      <button className="main" onClick={() => onAdd({ id: m.id, name: m.name, qty: 1, price: m.price + extra, extra: [extra && 'Large', hot && spice, note].filter(Boolean).join(', ') })}>Add to cart</button>
    </div>}</article>
}
export default function Menu({ db, update, cart, setCart, startTable, onPlaced }) {
  const [q, setQ] = useState(''), [cat, setCat] = useState('All'), [diet, setDiet] = useState(''), [max, setMax] = useState('')
  const [type, setType] = useState('Dine-in'), [table, setTable] = useState(startTable), [pay, setPay] = useState('Online')
  const [fail, setFail] = useState(false), [msg, setMsg] = useState('')
  const sub = cart.reduce((s, c) => s + c.price * c.qty, 0), tax = Math.round(sub * 0.05), fee = type === 'Dine-in' ? tax : 0, total = sub + tax + fee
  const later = type === 'Delivery' ? 'Cash on delivery' : 'Pay at counter'
  const method = pay === 'Online' ? 'Online' : later
  const qty = (i, d) => setCart(cart.map((c, j) => j === i ? { ...c, qty: c.qty + d } : c).filter(c => c.qty > 0))
  const place = () => {
    if (!cart.length) return setMsg('Your cart is empty. Add a dish first.')
    if (cart.some(c => !db.menu.some(m => m.id === c.id && !m.out))) return setMsg('A dish in your cart is no longer available. Remove it to continue.')
    if (type === 'Dine-in' && !(+table > 0)) return setMsg('Enter your table number.')
    if (method === 'Online' && fail) return setMsg('Payment failed. Try again or choose another method.')
    let id
    update(d => { id = d.next++; d.orders.push({ id, items: cart, type, table: type === 'Dine-in' ? table : '', pay: method, paid: method === 'Online', status: 'Received', total, time: Date.now() }) })
    setCart([]); onPlaced(id)
  }
  const shown = db.menu.filter(m => (cat === 'All' || m.cat === cat) && m.name.toLowerCase().includes(q.toLowerCase()) && (!diet || m.tags.split(',').includes(diet)) && (!max || m.price <= +max))
  return <div className="split"><section>
    <div className="row box"><input placeholder="Search dishes" value={q} onChange={e => setQ(e.target.value)} />
      <select aria-label="Diet" value={diet} onChange={e => setDiet(e.target.value)}><option value="">Any diet</option>{['veg', 'vegan', 'gluten-free', 'non-veg'].map(x => <option key={x}>{x}</option>)}</select>
      <input type="number" placeholder="Max price ₹" value={max} onChange={e => setMax(e.target.value)} /></div>
    <div className="row box">{['All', ...new Set(db.menu.map(m => m.cat))].map(c => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
    <div className="grid">{shown.map(m => <Dish key={m.id} m={m} onAdd={c => { setCart([...cart, c]); setMsg('') }} />)}</div>
    {!shown.length && <p>No dishes match. Clear a filter to see more.</p>}
  </section><aside className="box"><h2>Your order</h2>
    {cart.map((c, i) => <div key={i}><p><b>{c.name}</b> ₹{c.price * c.qty}<br /><span className="mute">{c.extra}</span></p>
      <div className="row"><button onClick={() => qty(i, -1)}>−</button>{c.qty}<button onClick={() => qty(i, 1)}>+</button></div></div>)}
    <hr /><p>Subtotal ₹{sub}<br />GST (5%) ₹{tax}<br />Service charge ₹{fee}<br /><b>Total ₹{total}</b></p>
    <div className="row"><select aria-label="Order type" value={type} onChange={e => setType(e.target.value)}><option>Dine-in</option><option>Takeaway</option><option>Delivery</option></select>
      {type === 'Dine-in' && <label>Table <input type="number" min="1" value={table} onChange={e => setTable(e.target.value)} style={{ width: 70 }} /></label>}
      <select aria-label="Payment" value={method} onChange={e => setPay(e.target.value)}><option>Online</option><option>{later}</option></select></div>
    {method === 'Online' && <label className="mute"><input type="checkbox" checked={fail} onChange={e => setFail(e.target.checked)} /> Demo: make payment fail</label>}
    <p className="bad" role="alert">{msg}</p><button className="main" onClick={place}>Place order</button>
  </aside></div>
}
