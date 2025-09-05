import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(6)
  const [numAllowed, setNumAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numAllowed) str += "0123456789"
    if (charAllowed) str += "@!#$%&*"

    for (let i = 0; i <= length; i++) {
      const idx = Math.floor(Math.random() * str.length)
      pass += str.charAt(idx)
    }
    
    setPassword(pass)
  }, [length, numAllowed, charAllowed])

const copyPassowrdTclipboard = useCallback(() => {
  passwordRef.current?.select(); 
  window.navigator.clipboard.writeText(password)
}, [password])


 useEffect(() => {
    passwordGenerator()
 }, [length , numAllowed, charAllowed ])


  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700'>
      <h1 className='text-white text-center my-3'> Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4 '>
        <input
          type='text'
          value={password}
          className='outline-none w-full py-1 px-3 mb-3d'
          placeholder='password'
          readOnly
          ref={passwordRef}
        />
        <button 
        onClick={copyPassowrdTclipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        > Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1' >
          <input 
          className='cursor-pointer'
          type="range"
          min = {6}
          max = {20}
          onChange={(e) => {setLength(e.target.value)}}
           />
           <label > Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input
          type='checkbox'
          defaultChecked = {numAllowed}
            
          onChange={() => {
            setNumAllowed((prev) => !prev); 
          }}
          />
          <label> Numbers </label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input
          type='checkbox'
          defaultChecked = {charAllowed}
          onChange={() => {
            setCharAllowed((prev) => !prev); 
          }}
          />
          <label>Character</label>
        </div>
      </div>
    </div>
  )
}

export default App
