import { steps } from '../store.js'
const clock = t => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
export default function Track({ orders }) {
  if (!orders.length) return <p className="box">No orders yet. Place one from the Menu tab.</p>
  return [...orders].reverse().map(o => <div className="box" key={o.id}><h3>Order #{o.id}</h3>
    <div className="row">{steps.map(s => <button key={s} disabled className={s === o.status ? 'on' : ''}>{s === 'Served' && o.type === 'Delivery' ? 'Out for delivery' : s}</button>)}</div>
    <p className="mute">{Object.entries(o.log || { Received: o.time }).map(([s, t]) => `${s} at ${clock(t)}`).join(', ')}</p>
    {o.items.map((c, i) => <p key={i}>{c.qty} × {c.name} <span className="mute">{c.extra}</span></p>)}
    <p>₹{o.total}, {o.refunded ? 'refunded' : o.paid ? 'paid' : 'payment due'}{['Received', 'Preparing'].includes(o.status) && '. Ready in about 20 minutes.'}</p></div>)
}
