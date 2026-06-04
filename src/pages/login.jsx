import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

export default function LoginPage() {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const navigate = useNavigate()

  async function handleLogin(){
    console.log(email)
    console.log(password)
    try{
      const response=await axios.post(import.meta.env.VITE_BACKEND_URL+"/api/users/login/",{
      email:email,
      password:password
    })
    toast.success("login successfull")
    console.log(response.data)
    localStorage.setItem("token",response.data.token)

    if(response.data.role==="admin"){
      navigate("/admin")
    }else{
      navigate("/")
    }

    }catch(e){
      toast.error(e.response.data.message)
      
    }
    
  }
  return (

  <div className="w-full h-screen bg-[url('/login.jpg')] bg-center bg-cover flex ">
  <div className="w-[50%] h-screen "></div>
  <div className="w-[50%] h-screen  flex justify-center items-center">
  <div className="w-[90%] h-[60%] backdrop-blur-md rounded-[20px] shadow-x1 flex flex-col justify-center items-center">

      <input 
        onChange={
          (e)=>{
            setEmail(e.target.value)
          }
        }
        value={email}
      className="w-[300px] h-[50px]  border border-[#c3efe9] rounded-[20px] my-[20px]"/>
      <input 
        onChange={
          (e)=>{
            setPassword(e.target.value)
    
          }
        }
        value={password}
      type="password" className="w-[300px] h-[50px] border border-[#c3efe9] rounded-[20px] my-[20px]"/>
      <button onClick={handleLogin} className="w-[300px] h-[50px]  rounded-[20px] text-[20px] font-bold text-white my-[30px] border border-white">Login</button>
    
  </div>
  </div>
  </div>
  )
}