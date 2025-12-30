import { Routes, Route } from 'react-router-dom'
import ProductListPage from './pages/productList/ProductListIndex'
import ProductDeatailPage from './pages/productDetails/ProductDetailsIndex'
import CartPageList from './pages/cartList/CartList'
function App() {


  return (
    <>
      <Routes>
        <Route path='/products' element={<ProductListPage/>}/>
        <Route path='/product-Detail/:id' element={<ProductDeatailPage/>}/>
        <Route path='/cart' element={<CartPageList/>}/>
      </Routes>
    </>
  )
}

export default App
