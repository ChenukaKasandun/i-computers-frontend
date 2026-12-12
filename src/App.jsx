import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import "./index.css";
import HomePage from "./pages/homePage";
import LoginPage from "./pages/loginPage";
import RegisterPage from "./pages/registerPage";
import AdminPage from "./pages/adminPage";
import AboutPage from "./pages/aboutPage";
import ContactsPage from "./pages/contactsPage";
import { Toaster } from "react-hot-toast";
import Test from "./components/test";
import ProductsPage from "./pages/products";
import ProductOverViewPage from "./pages/productOverViewPage";
import MainLayout from "./components/mainLayout";
import CartPage from "./pages/cart";
import CheckoutPage from "./pages/checkOut";


function App(){
  return(

    <BrowserRouter>

    {/* React-hot-toast notification library */}
    <Toaster position="top-right"/>
     <div className="w-full h-screen bg-primary">
    

      <Routes>

        <Route path="/login" element={<LoginPage/>}/>

        <Route element={<MainLayout/>}>

        <Route path="/" element={<HomePage/>}/>
        <Route path="/products" element={<ProductsPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/admin/*" element={<AdminPage/>}/>
        <Route path="/about" element={<AboutPage/>}/>
        <Route path="/contacts" element={<ContactsPage/>}/>
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/test" element={<Test/>}/>
        <Route path="/overview/:productId" element={<ProductOverViewPage/>}/>
        <Route path="/*" element={<h1>Page Not Found</h1>}/>


        </Route>
      

      </Routes>

     </div>
    </BrowserRouter>
   
  );
}


export default App;