import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

export default function RegisterPage() {

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  async function handleRegister() {

    try {

      const response = await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/users/",
        {
          firstName: firstName,
          lastName: lastName,
          email: email,
          password: password
        }
      )

      console.log(response.data)
      toast.success("Registration successful")

      navigate("/login")

    } catch (e) {

      toast.error(
        e.response?.data?.message || "Registration failed"
      )

    }
  }

  return (
    <div className="w-full h-screen bg-[url('/login.jpg')] bg-center bg-cover flex">

      <div className="w-[50%] h-screen"></div>

      <div className="w-[50%] h-screen flex justify-center items-center">

        <div className="w-[90%] h-[80%] backdrop-blur-md rounded-[20px] shadow-xl flex flex-col justify-center items-center">

          <input
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value)
            }}
            placeholder="First Name"
            className="w-[300px] h-[50px] border border-[#c3efe9] rounded-[20px] my-[10px] px-[15px]"
          />

          <input
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value)
            }}
            placeholder="Last Name"
            className="w-[300px] h-[50px] border border-[#c3efe9] rounded-[20px] my-[10px] px-[15px]"
          />

          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            placeholder="Email"
            className="w-[300px] h-[50px] border border-[#c3efe9] rounded-[20px] my-[10px] px-[15px]"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            placeholder="Password"
            className="w-[300px] h-[50px] border border-[#c3efe9] rounded-[20px] my-[10px] px-[15px]"
          />

          <button
            onClick={handleRegister}
            className="w-[300px] h-[50px] rounded-[20px] text-[20px] font-bold text-white my-[30px] border border-white"
          >
            Register
          </button>

        </div>

      </div>

    </div>
  )
}