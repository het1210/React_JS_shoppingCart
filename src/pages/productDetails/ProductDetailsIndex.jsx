import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useContext } from 'react';
import { ShoppingContext } from '../../context/ContextIndex';
function ProductDeatailPage(){
    const {id} =  useParams();
    const {productDetails,setProductDetails,loading,setLoading, handleAddToCart, cartItems} = useContext(ShoppingContext);
    const navigate = useNavigate();
    
    const fetchProductDetails =async (productId) => {
        try{
            setLoading(true);
            const response = await fetch(`https://dummyjson.com/products/${productId}`);
            const result = await response.json();
            // console.log("Fetched product details: ", result);
            if(result){
                setProductDetails(result);
                setLoading(false);
            }
        }catch(error){
            console.error("Error fetching product details: ", error);
            setLoading(false);
        }finally{
            setLoading(false);  
        }    
    }

    useEffect(()=>{
        fetchProductDetails(id);
    },[id]);
    // const onAddToCart = ()=>{
    //     navigate('/cart')
    // }
    
    if(loading){
        return <div>Loading Product Details...</div>
    }

    return(
        <div className='p-6 lg:max-w-7xl max-w-4xl mx-auto'>
            <div className='grid grid-cols-1 items-center lg:grid-cols-5 ggap-12 shadow-sm p-6'>
                <div className='lg:col-span-3 w-full lg:sticky top-0 text-center'>
                    <div className='px-4 py-10 rounded-xl shadow-lg relative'>
                        <img 
                        className='w-4/5 rounded object-cover'
                        src={productDetails?.thumbnail} alt={productDetails?.title} />
                    </div>
                    <div className='mt-6 flex flex-wrap justify-center gap-6 mx-auto'> 
                        {
                            productDetails?.images?.length ?
                            productDetails?.images.map(imageItem=>
                                <div className='rounded-xl p-4 shadow-md' key={imageItem}>
                                    <img 
                                    className='w-24 cursor-pointer'
                                    src={imageItem} alt="Product Second Image" />
                                </div>
                            ):null
                        }
                    </div>
                </div>

                <div className='lg:col-span-2 mx-5'>
                        <h2 className='text-2xl font-extrabold text=[#333]'>
                            {productDetails?.title}
                        </h2>
                    <div className='flex flex-wrap gap-4 mt-4'>
                        <p className='text-xl font-bold'> ${productDetails?.price}</p>
                    </div>
                    <div>
                        <button 
                        disabled = { !productDetails || cartItems.findIndex(items => items.id === productDetails.id) > -1 }
                        onClick={()=>handleAddToCart(productDetails)} 
                        className='disabled:opacity-65 mt-5 min-w-[200px] px-4 py-3 border border-[#333] bg-transparent text-sm font-semibold rounded'>Add to cart</button>
                    </div>
                </div>  
                
            </div>
        </div>
    );
}
export default ProductDeatailPage;