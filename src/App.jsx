import { useState, useCallback, useEffect,useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numAllowed, setNumAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword]= useState("")
  const passwordRef=useRef(null)

  const passwordGenerator = useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*()_+-=[]{};':\\|,.<>/?~`"
    for(let i=0;i<length;i++)
    {
      let char=Math.floor(Math.random()*str.length)
      pass+=str.charAt(char)
    }
    setPassword(pass)
  },[length, numAllowed, charAllowed, setPassword])

  const copyToClipBoard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
    alert("Password Copied")
  },[password])

  useEffect(()=>{
    passwordGenerator()
  },[length, numAllowed, charAllowed, passwordGenerator])

  return (
    <>
  <div className="min-h-screen flex items-center justify-center bg-gray-900">
    <div className="w-full max-w-md bg-gray-800 shadow-xl rounded-xl p-6 text-white">

      <h1 className="text-2xl font-semibold text-center mb-6">
        Password Generator
      </h1>
      <div className="flex items-center bg-gray-700 rounded-lg overflow-hidden mb-6">
        <input
          type="text"
          value={password}
          className="w-full bg-transparent px-4 py-2 outline-none text-white placeholder-gray-400"
          placeholder="Generated Password"
          ref={passwordRef}
          readOnly
        />
        <button onClick={copyToClipBoard} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm font-medium rounded-lg m-1">
          Copy
        </button>
      </div>
      <div className="flex flex-col gap-4 text-sm">
        <div className="flex items-center justify-between">
          <label className="font-medium">Length: {length}</label>
          <input
            type="range"
            min={6}
            max={30}
            value={length}
            className="cursor-pointer w-40"
            onChange={(e) => { setLength(e.target.value) }}
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            defaultChecked={numAllowed}
            id="numInput"
            onChange={() => { setNumAllowed((prev) => !prev); }}
          />
          <label htmlFor="numInput">Include Numbers</label>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            id="charInput"
            onChange={() => { setCharAllowed((prev) => !prev); }}
          />
          <label htmlFor="charInput">Include Special Characters</label>
        </div>
      </div>
    </div>
  </div>
</>
  )
}

export default App