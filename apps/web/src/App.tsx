import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)

  return (
    <>
    <div className="counterDiv">
    <h1>דובי בן {count}</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
+        </button>
           <button onClick={() => setCount((count) => count - 1)}>
-        </button>
      </div>

    <h1>שולמית בת {count2}</h1>
      <div className="card">
        <button onClick={() => setCount2((count2) => count2 + 1)}>
+        </button>
           <button onClick={() => setCount2((count2) => count2 - 1)}>
-        </button>
      </div>
         <h1>שתיהם ביחד בני  {count2+count}</h1>
 
   </div>
    </>
  )
}

export default App
