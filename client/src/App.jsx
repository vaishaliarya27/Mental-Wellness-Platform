import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Help from './pages/Help'
import Chatbot from './pages/Chatbot'
import Vchat from './pages/Vchat'
import Journal from './pages/Journal'
import SoothingBox from './pages/SoothingBox'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Welcome/>}  />
         <Route path='/help' element={<Help/>}  />
           <Route path='/chatbot' element={<Chatbot/>}  />
           <Route path='/vchat' element={<Vchat/>}/>
           <Route path='/journal' element={<Journal/>}/>
           <Route path='/soothingbox' element={<SoothingBox/>}/>
         

      </Routes>
    </div>
  )
}

export default App