
import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../../components/loader.jsx";


export default function AdminOrdersPage() {

    const [orders, setOrders] = useState([]);
    const [loaded,setLoaded] = useState(false);

    // If particular function is to be executed once
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!loaded) {
          
        // Get request to retrieve data
        axios.get(import.meta.env.VITE_BACKEND_URL + "/orders",
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        ).then(
            (response) => {
                console.log(response.data);
                setOrders(response.data);
                setLoaded(true);
            }
        )  
        }
    }, [loaded])

    return (
        <div className="w-full min-h-screen bg-gray-50 p-6 md:p-10 relative">

            {/* Page Header */}
            <div className="max-w-7xl mx-auto">

               

                {/* Products Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                
                    <div className="overflow-x-auto">

                        {/* loaded && applied as the table is visible only when the data loaded from the backend  */}
                        {loaded ? <table className="w-full text-sm text-left whitespace-nowrap">

                            <thead className="sticky top-0 z-10">

                                <tr className="bg-black text-white">
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                       Order ID
                                    </th>
                                     <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                       Customer email
                                    </th> 
                                     <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                        Customer name
                                    </th> 
                                     <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                        Date
                                    </th> 
                                     <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                        Status
                                    </th> 
                                     <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                        Total Amount
                                    </th> 
                                     <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">
                                        Actions
                                    </th>    
                                </tr>

                            </thead>


                            <tbody className="divide-y divide-gray-100">

                                {
                                    orders.map(
                                        (order, index) => {
                                            return (
                                                <tr key={index}
                                                 className="hover:bg-gray-50 transition-colors duration-200">

                                                    <td className="px-4 py-3 text-sm font-medium text-black">
                                                       {order.orderId}
                                                    </td>

                                                    <td className="px-4 py-3 text-sm font-medium text-black">
                                                       {order.email}
                                                    </td>

                                                    <td className="px-4 py-3 text-sm font-medium text-black">
                                                       {order.name}
                                                    </td>

                                                    <td className="px-4 py-3 text-sm font-medium text-black">
                                                       {new Date(order.date).toLocaleDateString()}
                                                    </td>
                                                      <td className="px-4 py-3 text-sm font-medium text-black">
                                                       {order.status}
                                                    </td>
                                                      <td className="px-4 py-3 text-sm font-medium text-black">
                                                       LKR. {Number(order.total).toFixed(2)}
                                                    </td>
                                                      <td className="px-4 py-3 text-sm font-medium text-black">
                                                     
                                                    </td>




                                                </tr>
                                            );
                                        }
                                    )
                                }

                            </tbody>

                        </table> : <Loader/>}

                    </div>

                </div>

            </div>

        </div>
    );

}
