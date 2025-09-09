import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
      <div
        style={{ backgroundColor: color, minHeight: "100vh" }}
        className="flex flex-col"
      >
        <div className="fixed bottom-0 left-0 w-full flex justify-center bg-gray-100 py-4 space-x-4">
          <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={() => setColor('red')}>Red</button>
          <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={() => setColor('green')}>Green</button>
          <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setColor('blue')}>Blue</button>
          <button className="bg-yellow-500 text-white px-4 py-2 rounded" onClick={() => setColor('yellow')}>Yellow</button>
          <button className="bg-purple-500 text-white px-4 py-2 rounded" onClick={() => setColor('purple')}>Purple</button>
          <button className="bg-pink-500 text-white px-4 py-2 rounded" onClick={() => setColor('pink')}>Pink</button>
        </div>
      </div>
    </>
  )
}

export default App
