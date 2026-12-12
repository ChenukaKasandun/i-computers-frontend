import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom"
import Loader from "../components/loader";
import ImageSlider from "../components/imageSlider";
import { CgChevronRight } from "react-icons/cg";
import { addToCart } from "../utils/cart";

export default function ProductOverViewPage(){


    const navigate = useNavigate();
    const params = useParams();
    console.log(params.productId);

    const [product,setProduct] = useState(null);
    const [status,setStatus] = useState("loading"); //loading , error , success
    

    useEffect(()=>{
        if (status=="loading") {
            axios.get(import.meta.env.VITE_BACKEND_URL + "/products/" + params.productId).then(
                (response)=>{
                    setProduct(response.data);
                    setStatus("success");
                }
            ).catch(
                (error)=>{
                    toast.error("Product Not found..!");
                    setStatus("error");
                }
            )
        }
    },[])

     return (

            <>
            {
                status == "loading" && <Loader/>
            }

            {
                status == "error" && <h1 className="text-center mt-10 text-2xl">Error Loading Product..!</h1>
            }


            {
                status == "success" && 
                <div className="w-full h-[calc(100vh-100px)] flex ">
                    <div className="w-1/2 h-full flex justify-center items-center">
                    <ImageSlider images={product.images}/>
                    </div>

                    <div className="w-1/2 h-full p-10 flex flex-col gap-6">
                    <h1 className="text-4xl font-semibold">{product.name}</h1>
                    <h2 className="text-lg color-text">{product.productId}</h2>
                    <h3 className="text-lg color-text flex items-center"><CgChevronRight/>{product.category}</h3>
                    <p className="text-md text-justify color-text overflow-y-auto">{product.description}</p>

                    <div className="w-full">
                        {product.labelledPrice > product.price &&(
                            <h2 className="color-text line-through decoration-amber-500">
                                LKR.{product.labelledPrice.toFixed(2)}
                            </h2>
                        )}
                        <h2 className="color-text font-semibold text-3xl">
                            LKR.{product.price.toFixed(2)}
                        </h2>
            
                    </div>

                    <div className="w-full flex flex-row gap-4 mt-4">
                        <button className="bg-accent text-text px-6 py-6 rounded hover:bg-purple-hover transition duration-300" onClick={()=>{
                            addToCart(product, 1)
                        }}>
                            Add to cart
                        </button>
                            <button className="bg-accent text-text px-6 py-6 rounded hover:bg-purple-hover transition duration-300" 
                            onClick={()=>{
                                navigate("/checkout" , {state:[{
                                    productId : product.productId,
                                    name : product.name,
                                    price : product.price,
                                    labelledPrice : product.labelledPrice,
                                    image : product.images[0],
                                    quantity: 1
                                    
                            }]})
                                
                            }}>
                            Buy now
                        </button>
                    </div>



                    </div>


                </div>
            }

            </>
     )

}