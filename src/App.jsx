import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header"
import UserCard from "./components/userCard"
import HomePage from "./pages/home"
import LoginPage from "./pages/login"
import AdminPage from "./pages/adminPage";
import TestPage from "./pages/testPage";
import { Toaster } from "react-hot-toast";
import RegisterPage from "./pages/register";
import ProductPage from "./pages/client/productPage";

function App() {
 

  return (
    <>
    <BrowserRouter>
      <div>
       <Toaster position="top-center"/>
        <Routes path="/*">
   
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/register" element={<RegisterPage/>}/>
          <Route path="/admin/*" element={<AdminPage/>}/>
          <Route path="/products" element={<ProductPage/>}/>
        
          <Route path="/testing" element={<TestPage/>}/>
          <Route path="/*" element={<HomePage/>}/>
          
        </Routes>
      </div>
    </BrowserRouter>

       {/* <registerPage/>  */}
      {/* <LoginPage/>  */}
     {/* <HomePage/>  */}
      {/* <Header></Header>
        <UserCard  name="Canon Camera" price="$2200" description="Professional DSLR camera with high quality lens and 4K video support"  picture="https://picsum.photos/300/200?random=1"/>
        <UserCard name="msi" price="$1500" description="lorem hoi hjk ng f  ddsdhfhf dgjnmbn"  picture="https://picsum.photos/200/300"></UserCard> */}
    </>
  )
}

export default App

// $Chalana#3531678-supabase password
// cbc05-supabase project name
// https://pbpjsftzhmensksuukfm.supabase.co-supabase url
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBicGpzZnR6aG1lbnNrc3V1a2ZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0MDcxNzYsImV4cCI6MjA5Nzk4MzE3Nn0.Bb3_00zsWJl_P9NR5-e3Gx0UX8hdcIhK8LGfoOnv7HI-annon key
// XZwewUrz7Z6I0YNa-supabase database password
