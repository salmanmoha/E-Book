import { Route, Routes } from "react-router-dom"
import Nav from "./components/nav"
import Home from "./pages/Home"
import Shop from "./pages/shop"
import Contact from "./pages/Contact"
import CartPage from "./pages/CartPage"

function App (){
  return <>
 <Nav/>
<Routes>
  <Route path="/" element={<Home/>}></Route>
  <Route path="/Shop" element={<Shop/>}></Route>
  <Route path="/Shop" element={<Contact/>}></Route>
  <Route path="/CartPage" element={<CartPage/>}></Route>
</Routes>
  </>
}
export default App