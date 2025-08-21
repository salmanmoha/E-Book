import { useState } from "react"
import { useSelector } from "react-redux"
import { Link, NavLink } from "react-router-dom"

function Nav (){

    const items = useSelector ((e)=>e.cart.item)
    const [IsOpen, setIsOpen] = useState(false)
   function HandleIsOpen (){
    if(IsOpen==false){
      setIsOpen(true)
    }
    else{
        setIsOpen(false)
    }
   }
    return <>
    <div className="flex justify-between sm:px-10 px-2 py-3 bg-red-800 text-white">
        <h1 className="text-3xl font-semibold">E-BOOK</h1>

        <div className="flex text-3xl gap-10 font-semibold" >
            <ul className="sm:flex hidden text-3xl gap-8">
             <Link to="/"> <li className="hover:scale-125 cursor-pointer">Home</li></Link> 
            <li className="hover:scale-125 cursor-pointer">About</li>  
            <Link to="/Shop"> <li className="hover:scale-125 cursor-pointer">Shop</li></Link>
            <Link to="/Contact"> <li className="hover:scale-125 cursor-pointer">Contact</li></Link>
            </ul>


   <NavLink to="/CartPage"> <i className="fa-solid fa-shopping-cart text-3xl hidden sm:block"><span className="text-xl absolute top-1">({items.length})</span></i></NavLink> 
   <i onClick={HandleIsOpen} className="fa-solid fa-bars sm:hidden "></i> 
            </div>
    </div>


    <div style={{display:IsOpen==true?"block":""}} className="bg-red-800 hidden pb-5 text-white">
        <ul className="text-center text-2xl font-semibold">
        <Link to="/"> <li className="hover:scale-125 hover:bg-orange-500  cursor-pointer">Home</li></Link> 
            <li className="hover:scale-125 cursor-pointer hover:bg-orange-500 ">About</li>  
            <Link to="/Shop"> <li className="hover:scale-125 hover:bg-orange-500 cursor-pointer">Shop</li></Link>
            <Link to="/Contact"> <li className="hover:scale-125 hover:bg-orange-500  cursor-pointer">Contact</li></Link>
            <NavLink to="/CartPage"> <i className="fa-solid fa-shopping-cart ml-44 mt-3 text-3xl sm:hidden block relative"><span className="text-xl absolute top-0">({items.length})</span></i></NavLink> 
        </ul>

    </div>
    
    </>
}
export default Nav