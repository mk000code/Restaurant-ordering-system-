import { useState } from 'react'
export default function Login({ role, pin, onOk }) {
  const [value, setValue] = useState(''), [error, setError] = useState('')
  return <div className="box"><h2>{role} sign in</h2><p className="mute">Demo PIN: {pin}</p>
    <div className="row"><input type="password" aria-label="PIN" value={value} onChange={e => setValue(e.target.value)} />
      <button className="main" onClick={() => value === pin ? onOk() : setError('Wrong PIN.')}>Sign in</button></div>
    <p className="bad">{error}</p></div>
}
