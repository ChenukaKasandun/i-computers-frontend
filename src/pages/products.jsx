import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../components/loader";
import ProductCard from "../components/productCard";

export default function ProductsPage() {


    const [products,setProducts] = useState([]);
    const [loaded,setLoaded] = useState(false);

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
   <div className="w-full h-[calc(100vh-100px)]">

     {
// Loading product cards
        !loaded?<Loader/>:
        <div className="w-full flex justify-center p-4 flex-row flex-wrap">

          {

             products.map(
                (item)=>{
                    return(
                        <ProductCard key={item.productId} product={item} />
                    )
                }
             )

          }
        </div>


     }

   </div>
  );
}