import { useState } from "react";

export default function TestPage(){

    const [count,setCount]=useState(0)
    const [state,setState]=useState("passed")
    return(
       
        <div className="w-full h-screen  flex justify-center items-center flex flex-col">
            <div className="w-[350px] h-[250px]  flex  flex-col justify-center items-center gap-6 shadow">
                <button  onClick={
                        ()=>{
                    setCount(count-1)
                        }
                  }className="bg-blue-300 w-[80px] h-[40px] text-white font-bold text-center justify-center items-center text-[25px] ">-</button>
                <span>{count}</span>
                 <button 
                     onClick={
                        ()=>{
                            setCount(count+1)
                        }
                    }className="bg-blue-300 w-[80px] h-[40px] text-white font-bold text-center justify-center items-center text-[25px] ">+</button>
            </div>

           <div className="w-[350px] h-[250px]  flex   justify-center items-center gap-6 shadow ">
            <span>
               {state}
            </span>
            <div  className="flex gap-4">
            <button className="bg-amber-400 m-[20px] "
            onClick={()=>{
                setState("passed")
            }}>
                passed</button>

            <button className="bg-amber-400 "
                  onClick={()=>{
                setState("failed")
            }}>
            
            failed</button>
           </div>
        </div>
        </div>
    )
  
}