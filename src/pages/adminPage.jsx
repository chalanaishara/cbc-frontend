import { Link, Route, Routes } from "react-router-dom";
import AdminProductsPage from "./admin/adminProductsPage";
import AddProductPage from "./admin/addProductPage";
import EditProductPage from "./admin/editProductPage";

export default function AdminPage(){
  return(
    <div className="w-full h-screen  flex">

      {/* Sidebar */}
      <div className="h-full w-[300px] bg-blue-300 p-4 flex flex-col gap-3">
        <Link to="/admin/products">Products</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/orders">Orders</Link>
        <Link to="/admin/reviews">Reviews</Link>
      </div>

      <div className="h-full w-[calc(100%-300px)] ">
        <Routes>
          <Route path="/products" element={<AdminProductsPage/>} />
          <Route path="/users" element={<h1>users</h1>} />
          <Route path="/orders" element={<h1>Orders</h1>} />
          <Route path="/reviews" element={<h1>Reviews</h1>} />
          <Route path="/add-product" element={<AddProductPage/>}/>
          <Route path="/edit-product" element={<EditProductPage/>}/>
        </Routes>
      </div>
</div>
    

    
  );
}