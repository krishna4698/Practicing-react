import React, { Children, createContext, useContext, useState } from 'react'

const Bulbcontext=createContext();

export function Bulbprovider({children}){
  const [bulbon,setbulbon]=useState(false);

  return (
    <div>
 <Bulbcontext.Provider value={{bulbon:bulbon, setbulbon:setbulbon}}>
       {children}
      </Bulbcontext.Provider>
    </div>
  )
}

function Random() {
  
  return (
    <div>
     <Bulbprovider>
      <LightBulb/>
     </Bulbprovider>
        
    </div>
  )
}

function LightBulb(){
  // const [bulbon , setbulbon]=useState(false);

return (
  <div>
  <Bulbstate/>
  <Toogle />
  </div>
)
}
function Bulbstate(){
  const {bulbon}= useContext(Bulbcontext);
  return (
    <div>
      {bulbon?'bulbon':'bulboff'}
    </div>
  )
}
function Toogle(){
const{bulbon,setbulbon}=useContext(Bulbcontext);
  function toggle(){
    setbulbon(!bulbon)
  }
  return (
    <div>
 <button onClick={toggle}>Toggle</button>
    </div>
  )
}

export default Random