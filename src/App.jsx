import { useState } from 'react'
import { useStore } from './store.js'
import Menu from './components/Menu.jsx'
import Track from './components/Track.jsx'
import Kitchen from './components/Kitchen.jsx'
import Admin from './components/Admin.jsx'
import Login from './components/Login.jsx'
export default function App() {
  const [db, update] = useStore()
  const hashTable = location.hash.match(/^#table-(\d+)$/)?.[1]
  const [view, setView] = useState('Menu')
  const [cart, setCart] = useState([])
  const [mine, setMine] = useState([])
  const [auth, setAuth] = useState({})
  const login = (role, pin) => <Login role={role} pin={pin} onOk={() => setAuth({ ...auth, [role]: true })} />
  return <>
    <header><h1>Spice Table</h1><nav>{['Menu', 'Track order', 'Kitchen', 'Admin'].map(v =>
      <button key={v} className={v === view ? 'on' : ''} onClick={() => setView(v)}>{v}</button>)}</nav></header>
    <main>
      {view === 'Menu' && <Menu {...{ db, update, cart, setCart }} startTable={hashTable || '1'} onPlaced={id => { setMine([...mine, id]); setView('Track order') }} />}
      {view === 'Track order' && <Track orders={db.orders.filter(o => mine.includes(o.id))} />}
      {view === 'Kitchen' && (auth.Kitchen ? <Kitchen db={db} update={update} /> : login('Kitchen', '1111'))}
      {view === 'Admin' && (auth.Admin ? <Admin db={db} update={update} /> : login('Admin', '9999'))}
    </main>
  </>
}
