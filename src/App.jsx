import React, { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Dashboard from './components/Dashboard'
import Random from './random';

function App() {
  const[count,setcount]=useState(0);
  const[dec,setdec]=useState();
 
  return (
    <BrowserRouter>
<Routes>
  <Route path='/' element={<Random/>}/>
  <Route path='/dashboard' element={<Dashboard/>}/>
</Routes>
    </BrowserRouter>

  )
}

export default App
