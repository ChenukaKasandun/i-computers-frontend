import { Link } from "react-router-dom";

export default function ProductCard(props) {

    const product = props.product;

    return(
        <div className="w-[300px] h-[400px] m-4 shadow-2xl cursor-pointer relative hover:[&_.buttons]:opacity-100 hover:[&_primary-image]:opacity-0">

            <div className="w-full h-[300px] relative">

                <img src={product.images[1]} className="w-full h-[full] absolute bg-white object-cover" />
                <img src={product.images[0]} className="w-full h-[full] absolute bg-white primary-image hover:opacity-0 transition-opacity duration-300 object-cover" />
            </div>     
        

{/* Product details section */}
        <div className="w-full h-[150px] p-2 flex flex-col">
            <h1 className="text-white font-semibold text-lg text-center">{product.name}</h1>
            <div className="w-full flex flex-row justify-center">
                {
                    product.labelledPrice > product.price &&
                    <h2 className="text-white/80 line-through decoration-amber-400 decoration-2 mr-2 text-center ">
                        LKR. {product.labelledPrice.toFixed(2)}
                    </h2>
                }
 
            </div>

                <h2 className="text-white/80  mr-2 text-center ">
                        LKR. {product.price.toFixed(2)}
                </h2>
        </div>

        {/* absolute referes to overlap dev  */}

        <div className="w-full h-[150px] bottom-0 opacity-0 absolute buttons  bg-white flex flex-row justify-center items-center gap-4 transition-opacity duration-300 ">

        <Link to={"/overview/"+product.productId} className="px-4 py-2 bg-red-300 text-white rounded-md hover:bg-black transition h-[50px] w-[150px] flex justify-center items-center">View details</Link>

        </div>


        </div>
    );
}