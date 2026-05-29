import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header"
import UserCard from "./components/userCard"
import HomePage from "./pages/home"
import LoginPage from "./pages/login"
import  SignupPage from "./pages/signup"
import AdminPage from "./pages/adminPage";
import TestPage from "./pages/testPage";
import { Toaster } from "react-hot-toast";

function App() {
 

  return (
    <>
    <BrowserRouter>
      <div>
       <Toaster position="top-center"/>
        <Routes path="/*">
          <Route path="/" element={<HomePage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/signup" element={<SignupPage/>}/>
          <Route path="/admin/*" element={<AdminPage/>}/>
          <Route path="/testing" element={<TestPage/>}/>
          <Route path="/*" element={<h1>404 NOT FOUND</h1>}/>
        </Routes>
      </div>
    </BrowserRouter>

       {/* <SignupPage/>  */}
      {/* <LoginPage/>  */}
     {/* <HomePage/>  */}
      {/* <Header></Header>
        <UserCard  name="Canon Camera" price="$2200" description="Professional DSLR camera with high quality lens and 4K video support"  picture="https://picsum.photos/300/200?random=1"/>
        <UserCard name="msi" price="$1500" description="lorem hoi hjk ng f  ddsdhfhf dgjnmbn"  picture="https://picsum.photos/200/300"></UserCard> */}
    </>
  )
}

export default App
