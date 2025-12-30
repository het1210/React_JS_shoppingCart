import { useNavigate } from "react-router-dom";
function ProductTile({productData}){

    const navigate = useNavigate();

    function handleProductDetail(productId){
        // console.log("View details for product id: ", productId);
        navigate(`/product-Detail/${productId}`);
    }

    return(
        <div className="relative group border border-cyan-600 p-6 cursor-pointer">
            <div className="overflow-hidden aspect-w-1 aspect-h-1">
                <img 
                    src={productData?.thumbnail} 
                    alt={productData?.title} 
                    className="object-cover w-full h-full transition-all duration-300 group-hover:scale-125"/>
            </div>
            <div className="flex items-start justify-between mt-4 space-x-4">
                <div className="font-bold text-gray-900 sm:text-sm text-xs md:text-base">
                    <p className="w-25 overflow-hidden text-ellipsis whitespace-nowrap">{productData?.title}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold text-gray-900 sm:text-sm md:text-[14px]">${productData?.price}</p>
                </div>
            </div>
            <button onClick={()=>handleProductDetail(productData?.id)} className="px-5 mt-5 w-full py-2 rounded-none bg-black text-white font-bold text-lg"> View Details</button>
        </div>
    );
}  
export default ProductTile;