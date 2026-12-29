import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
const day = t => new Date(t).toLocaleDateString('en-CA')
export default function Admin({ db, update }) {
  const [from, setFrom] = useState(''), [to, setTo] = useState('')
  const [dish, setDish] = useState({ name: '', cat: 'Starters', price: '', tags: 'veg' }), [person, setPerson] = useState({ name: '', role: 'Kitchen Staff' })
  const ok = db.orders.filter(o => o.paid && !o.refunded && (!from || day(o.time) >= from) && (!to || day(o.time) <= to))
  const sales = ok.reduce((s, o) => s + o.total, 0), sold = {}
  ok.forEach(o => o.items.forEach(c => { sold[c.name] = (sold[c.name] || 0) + c.qty }))
  const top = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 10)
  const csv = 'order,date,type,total,paid,refunded\n' + db.orders.map(o => [o.id, day(o.time), o.type, o.total, o.paid, !!o.refunded].join(',')).join('\n')
  const select = (obj, set, key, list) => <select aria-label={key} value={obj[key]} onChange={e => set({ ...obj, [key]: e.target.value })}>{list.map(x => <option key={x}>{x}</option>)}</select>
  const input = (obj, set, key, label) => <input placeholder={label} value={obj[key]} onChange={e => set({ ...obj, [key]: e.target.value })} />
  const addDish = () => { if (!dish.name.trim() || !(+dish.price > 0)) return; update(d => d.menu.push({ ...dish, id: Date.now(), price: +dish.price, allergy: '', out: false })); setDish({ ...dish, name: '', price: '' }) }
  const addStaff = () => { if (!person.name.trim()) return; update(d => d.staff.push(person)); setPerson({ ...person, name: '' }) }
  return <>
    <div className="box"><h2>Sales report</h2><div className="row">From <input type="date" value={from} onChange={e => setFrom(e.target.value)} /> To <input type="date" value={to} onChange={e => setTo(e.target.value)} /></div>
      <p>₹{sales} from {ok.length} paid orders. Average ₹{ok.length ? Math.round(sales / ok.length) : 0}.</p>
      {top.map(([n, c]) => <div key={n}>{n}: {c} sold<div style={{ height: 8, background: 'var(--hot)', width: `${c / top[0][1] * 100}%` }} /></div>)}</div>
    <div className="box"><h2>Menu</h2><table><tbody>{db.menu.map(m => <tr key={m.id}><td>{m.name}</td>
      <td>₹<input type="number" min="1" value={m.price} onChange={e => +e.target.value > 0 && update(d => { d.menu.find(x => x.id === m.id).price = +e.target.value })} /></td>
      <td><button onClick={() => update(d => { d.menu = d.menu.filter(x => x.id !== m.id) })}>Delete</button></td></tr>)}</tbody></table>
      <div className="row">{input(dish, setDish, 'name', 'Dish name')}{select(dish, setDish, 'cat', ['Starters', 'Main Course', 'Beverages', 'Desserts'])}{input(dish, setDish, 'price', 'Price ₹')}{select(dish, setDish, 'tags', ['veg', 'non-veg'])}<button className="main" onClick={addDish}>Add dish</button></div></div>
    <div className="box"><h2>Orders</h2><table><tbody>{db.orders.map(o => <tr key={o.id}><td>#{o.id}</td><td>{o.status}</td><td>₹{o.total}</td>
      <td>{o.refunded ? 'Refunded' : o.paid && o.pay === 'Online' ? <button onClick={() => update(d => { d.orders.find(x => x.id === o.id).refunded = true })}>Refund</button> : o.paid ? 'Paid' : 'Due'}</td></tr>)}</tbody></table></div>
    <div className="box"><h2>Tables and QR codes</h2><div className="row">{db.tables.map(n => <div key={n}><p>Table {n}</p><QRCodeSVG value={`${location.href.split('#')[0]}#table-${n}`} size={120} marginSize={2} />
      <br /><button onClick={() => update(d => { d.tables = d.tables.filter(t => t !== n) })}>Remove</button></div>)}</div>
      <button className="main" onClick={() => update(d => d.tables.push(Math.max(0, ...d.tables) + 1))}>Add table</button></div>
    <div className="box"><h2>Staff</h2>{db.staff.map((s, i) => <p key={i}>{s.name}, {s.role} <button onClick={() => update(d => d.staff.splice(i, 1))}>Remove</button></p>)}
      <div className="row">{input(person, setPerson, 'name', 'Staff name')}{select(person, setPerson, 'role', ['Kitchen Staff', 'Waitstaff', 'Admin'])}<button className="main" onClick={addStaff}>Add staff</button></div></div>
    <div className="box"><h2>Report (CSV)</h2><textarea readOnly value={csv} /></div></>
}
