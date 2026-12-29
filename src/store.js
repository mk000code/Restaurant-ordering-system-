import { useEffect, useState } from 'react'
const rows = [['Paneer Tikka','Starters',220,'veg,gluten-free','milk'],['Chicken 65','Starters',260,'non-veg',''],['Butter Chicken','Main Course',340,'non-veg,gluten-free','milk, cashew'],['Dal Makhani','Main Course',240,'veg,gluten-free','milk'],['Chana Masala','Main Course',200,'veg,vegan,gluten-free',''],['Garlic Naan','Main Course',60,'veg','wheat, milk'],['Sweet Lassi','Beverages',90,'veg,gluten-free','milk'],['Fresh Lime Soda','Beverages',70,'veg,vegan,gluten-free',''],['Gulab Jamun','Desserts',110,'veg','milk, wheat']]
const seed = {
  menu: rows.map(([name, cat, price, tags, allergy], i) => ({ id: i + 1, name, cat, price, tags, allergy, out: false })),
  orders: [], next: 101, tables: [1, 2, 3, 4],
  staff: [{ name: 'Ravi', role: 'Kitchen Staff' }, { name: 'Asha', role: 'Waitstaff' }],
}
const KEY = 'spicetable-react'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null } }
export function useStore() {
  const [db, setDb] = useState(() => read() || seed)
  useEffect(() => {
    const sync = () => setDb(read() || seed)
    addEventListener('storage', sync)
    return () => removeEventListener('storage', sync)
  }, [])
  const update = fn => {
    const next = structuredClone(read() || db)
    fn(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
    setDb(next)
  }
  return [db, update]
}
export const steps = ['Received', 'Preparing', 'Ready', 'Served', 'Completed']
