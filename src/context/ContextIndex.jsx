import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";
//create the context
//provide the state to context
//wrap context in root component
//consume the context whereever needed using useContext hook

export const ShoppingContext = createContext(null);

export default function ShoppingContextProvider({ children }) {

    const [loading, setLoading] = useState(false);
    const [listOfProducts, setListOfProducts] = useState([]);
    const [productDetails, setProductDetails] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    async function fetchListOfProducts() {
        setLoading(true);
        try {
            const response = await fetch('https://dummyjson.com/products');
            const result = await response.json();
            // console.log("Fetched products ", result);
            if (result && result.products) {
                setListOfProducts(result.products);
            }
        } catch (error) {
            console.error("Error fetching products: ", error);
        } finally {
            setLoading(false);
        }
    }

    function handleAddToCart(getProductDetails) {
        // console.log(getProductDetails);

        const exitingCartItems = [...cartItems];
        const findIndexOfCurrentItem = exitingCartItems.findIndex(item => item.id === getProductDetails.id)

        if (findIndexOfCurrentItem === -1) {
            exitingCartItems.push({
                ...getProductDetails,
                quantity: 1,
                totalPrice: getProductDetails?.price
            })
        }
        else {
            exitingCartItems[findIndexOfCurrentItem] = {
                ...exitingCartItems[findIndexOfCurrentItem],
                quantity: exitingCartItems[findIndexOfCurrentItem].quantity + 1,
                totalPrice: (exitingCartItems[findIndexOfCurrentItem].quantity + 1) * exitingCartItems[findIndexOfCurrentItem].price
            }
        }
        // console.log(exitingCartItems, "exitingCartItems");
        setCartItems(exitingCartItems);
        localStorage.setItem('cartItems', JSON.stringify(exitingCartItems));
        navigate("/cart")
    }

    // console.log(cartItems, 'cartItems');


    function handleRemoveFromCart(getProductDetails, isFullyRemoveFromCart) {
        let exitingCartItems = [...cartItems];
        const findIndexOfCurrentItem = exitingCartItems.findIndex(item => item.id === getProductDetails.id)
        if (isFullyRemoveFromCart) {
            exitingCartItems.splice(findIndexOfCurrentItem, 1);

        } else {
            exitingCartItems[findIndexOfCurrentItem] = {
                ...exitingCartItems[findIndexOfCurrentItem],
                quantity: exitingCartItems[findIndexOfCurrentItem].quantity - 1,
                totalPrice: (exitingCartItems[findIndexOfCurrentItem].quantity - 1) * exitingCartItems[findIndexOfCurrentItem].price
            }
        }

        localStorage.setItem('cartItems', JSON.stringify(exitingCartItems));
        setCartItems(exitingCartItems);
    }


    useEffect(() => {
        fetchListOfProducts();
        setCartItems(JSON.parse(localStorage.getItem('cartItems')) || []);
    }, []);

    return (
        <ShoppingContext.Provider value={
            {
                loading, setLoading,
                listOfProducts, setListOfProducts,
                productDetails, setProductDetails,
                handleAddToCart,
                cartItems,
                handleRemoveFromCart
            }}>
            {children}
        </ShoppingContext.Provider>
    );
}