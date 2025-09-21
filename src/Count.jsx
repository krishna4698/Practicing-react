import React, { useEffect, useState } from 'react'
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil';
import { counteratom } from './store/atoms/counter';
import axios from 'axios';

function Count() {
  return (
    <div>
           <RecoilRoot>
            <Todofetcher/>
      <Counter/>
    </RecoilRoot>
    </div>
  
  )
}


 function Todofetcher(){
    const count= useRecoilValue(counteratom)
 const [todo,settodo]=useState(null);
    useEffect(()=>{
        async function fetchtodo(){
            try{
                  const response= await axios.get(`https://jsonplaceholder.typicode.com/todos/${count}`)
                  const a= await response.data
               const data= await response.data;
                 settodo(data);

            }
            catch(error){
              console.error(error)
              settodo(null)
            }
        }
     fetchtodo();

    },[count])
    return (
        <div>
             <pre> {todo? JSON.stringify(todo,null,2): "loading"} </pre> 
        </div>
    )
} 




function Counter(){
    
    return(
        <div>
            <div>
                <Currentcount/>
            </div>
           
            <Inc />
            <Dec/>
        </div>
    )
}
function Currentcount(){
    const count=useRecoilValue(counteratom)
    
    return(
        <div>
            {count}
        </div>
    )
}


function Inc(){
    const setcount=useSetRecoilState(counteratom)
   
    return (
        <div>
            <button onClick={()=>setcount(c=>c+1)}>inc</button>
        </div>
    )
}
function Dec(){
    const setcount=useSetRecoilState(counteratom)
    return (
        <div>
            <button onClick={()=>setcount(c=>c-1)}>dec</button>
        </div>
    )
}

export default Count
