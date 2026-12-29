import { useState } from 'react'
import { steps } from '../store.js'
const action = { Received: 'Start preparing', Preparing: 'Mark ready', Ready: 'Mark served', Served: 'Complete' }
export default function Kitchen({ db, update }) {
  const [msg, setMsg] = useState('')
  const edit = (id, fn) => update(d => fn(d.orders.find(o => o.id === id)))
  const advance = o => {
    if (o.status === 'Served' && !o.paid) return setMsg('Record the payment before completing this order.')
    setMsg('')
    edit(o.id, x => { x.status = steps[steps.indexOf(x.status) + 1]; x.log = x.log || { Received: x.time }; x.log[x.status] = Date.now() })
  }
  return <><p className="bad" role="alert">{msg}</p>
    <div className="grid">{steps.slice(0, 4).map(s => <section key={s}><h2>{s === 'Received' ? 'New' : s}</h2>
      {db.orders.filter(o => o.status === s).map(o => { const min = Math.floor((Date.now() - o.time) / 60000); return <div key={o.id} className={min >= 15 ? 'box late' : 'box'}>
        <h3>Order #{o.id}</h3><p className="mute">{o.type} {o.table && `table ${o.table}`}, {min} min</p>
        {o.items.map((c, i) => <p key={i}>{c.qty} × {c.name} <span className="mute">{c.extra}</span></p>)}
        <button className="main" onClick={() => advance(o)}>{action[s]}</button>
        {s === 'Served' && !o.paid && <button onClick={() => edit(o.id, x => { x.paid = true })}>Payment received</button>}
      </div> })}</section>)}</div>
    <div className="box"><h2>Stock</h2><div className="row">{db.menu.map(m => <button key={m.id} className={m.out ? 'bad' : ''} onClick={() => update(d => { const x = d.menu.find(i => i.id === m.id); x.out = !x.out })}>{m.name}: {m.out ? 'out' : 'in stock'}</button>)}</div></div></>
}
