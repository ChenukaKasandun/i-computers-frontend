
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiPlus } from "react-icons/bi";
import { Link } from "react-router-dom";
import Loader from "../components/loader";

export default function AdminProductsPage() {

    const [products, setProducts] = useState([]);
    const [loaded,setLoaded] = useState(false);

    // If particular function is to be executed once
    useEffect(() => {
        if (!loaded) {
          
        // Get request to retrieve data
        axios.get(import.meta.env.VITE_BACKEND_URL + "/products").then(
            (response) => {
                console.log(response.data);
                setProducts(response.data);
                setLoaded(true);
            }
        )  
        }
    }, [loaded])

    return (
        <div className="w-full min-h-screen bg-gray-50 p-6 md:p-10 relative">

            {/* Page Header */}
            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Products
                        </h1>

                        <p className="text-sm text-gray-500 mt-2">
                            Manage and monitor your store products
                        </p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm">
                        <p className="text-xs text-gray-500 font-medium">
                            Total Products
                        </p>

                        <p className="text-2xl font-bold text-gray-800">
                            {products.length}
                        </p>
                    </div>

                </div>


                {/* Products Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                    <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">

                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Product Inventory
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                View all available products in your store
                            </p>
                        </div>

                    </div>


                    <div className="overflow-x-auto">

                        {/* loaded && applied as the table is visible only when the data loaded from the backend  */}
                        {loaded ? <table className="w-full text-sm text-left whitespace-nowrap">

                            <thead className="bg-gray-100 text-gray-600 uppercase text-xs tracking-wider">

                                <tr>
                                    <th className="px-6 py-4 font-semibold">Image</th>
                                    <th className="px-6 py-4 font-semibold">Product ID</th>
                                    <th className="px-6 py-4 font-semibold">Name</th>
                                    <th className="px-6 py-4 font-semibold">Price</th>
                                    <th className="px-6 py-4 font-semibold">Labelled Price</th>
                                    <th className="px-6 py-4 font-semibold">Category</th>
                                    <th className="px-6 py-4 font-semibold">Brand</th>
                                    <th className="px-6 py-4 font-semibold">Stock</th>
                                    <th className="px-6 py-4 font-semibold">Availability</th>
                                    <th className="px-6 py-4 font-semibold">Actions</th>
                                </tr>

                            </thead>


                            <tbody className="divide-y divide-gray-100">

                                {
                                    products.map(
                                        (item, index) => {
                                            return (
                                                <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">

                                                    <td className="px-6 py-4">
                                                        <img
                                                            src={item.images[0]}
                                                            className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                                                        />
                                                    </td>

                                                    <td className="px-6 py-4 font-medium text-gray-500">
                                                        {item.productId}
                                                    </td>

                                                    <td className="px-6 py-4 font-semibold text-gray-800">
                                                        {item.name}
                                                    </td>

                                                    <td className="px-6 py-4 text-gray-700 font-medium">
                                                        {item.price}
                                                    </td>

                                                    <td className="px-6 py-4 text-gray-500">
                                                        {item.labelledPrice}
                                                    </td>

                                                    <td className="px-6 py-4 text-gray-600">
                                                        {item.category}
                                                    </td>

                                                    <td className="px-6 py-4 text-gray-600">
                                                        {item.brand}
                                                    </td>

                                                    <td className="px-6 py-4 text-gray-700 font-medium">
                                                        {item.stock}
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                                                            {item.isAvailable}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4 text-gray-400">
                                                        <button onClick={
                                                            ()=>{
                                                               const token = localStorage.getItem("token");
                                                               console.log(token);
                                                               
                                                               axios.delete(import.meta.env.VITE_BACKEND_URL + "/products/" + item.productId,{
                                                                headers : {
                                                                    Authorization :`Bearer ${token}`
                                                                }
                                                               }).then(
                                                                ()=>{
                                                                    toast.success("Product deleted successfully..!")
                                                                    setLoaded(false);
                                                                }
                                                               ) 
                                                            }
                            
                                                            }
                                                         className="w-[100px] bg-red-500 flex justify-center items-center text-white p-2 rounded-lg cursor-pointer hover:bg-red-700">Delete</button>
                                                    </td>

                                                </tr>
                                            );
                                        }
                                    )
                                }

                            </tbody>

                        </table> : <Loader/>}

                    </div>


                    {/* Empty State */}
                    {
                        products.length === 0 && (
                            <div className="py-12 text-center">
                                <p className="text-gray-500 font-medium">
                                    No products found
                                </p>

                                <p className="text-sm text-gray-400 mt-1">
                                    Add your first product to get started.
                                </p>
                            </div>
                        )
                    }

                </div>

            </div>


            {/* Add Product Button */}
            <Link
                to="/admin/addproducts"
                className="w-14 h-14 flex justify-center items-center text-4xl bg-blue-600 text-white shadow-lg rounded-full fixed right-8 bottom-8 hover:bg-blue-700 hover:scale-110 transition-all duration-200"
            >
                <BiPlus />
            </Link>

        </div>
    );

}
