import { useContext } from "react";
import { ShoppingContext } from "../../context/ContextIndex";
import ProductTile from "../../components/productItem/ProductTile";

function ProductListPage(){

    const {loading, listOfProducts} =  useContext(ShoppingContext);

    console.log("Product List Page Rendered");
    console.log("list of products ", listOfProducts);
    
    if(loading){
        return <div>Loading Products...</div>
    }
    return(
        // <div>
        //     <h1>Product List Page</h1>
        //     <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        //         {listOfProducts && listOfProducts.length > 0 ? 
        //             listOfProducts.map((product) => {
        //                 return (
        //                     <div key={product.id} style={{ flex: '0 0 33.33%', boxSizing: 'border-box', padding: '10px' }}>
        //                         <ProductItem productData={product} />
        //                     </div>
        //                 );
        //             })
        //         : null}
        //     </div>
        // </div>
        <section className="py-12 bg-white sm:py-16 lg:py-20">
            <div className="px-4 ma-auto sm:px-6 lg:px-8 max-w-7xl">
                <div className="max-w-md mx-auto text-center">
                    <h2 className="text-3xl font-extralight text-gray-950 sm:text-4xl">Our Featured Products</h2>
                </div>
                <div className="grid grid-cols-2 gap-5 mt-10 lg:mt-16 lg:gap-8 lg:grid-cols-4">
                    {
                      listOfProducts && listOfProducts.length > 0 ? 
                        listOfProducts.map((product) => <ProductTile key={product?.id} productData={product}/>)
                      : <h3>No Products Found</h3>  
                    }
                </div>
            </div>
        </section>
    );
}
export default ProductListPage;