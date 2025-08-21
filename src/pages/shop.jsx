
import Book from "../components/Book"
import Data from "../components/Data"
import { useState } from "react"

function Shop (){

 const [Search,setsearch] = useState("")
 const [Category,setCategory] = useState("")
 
 

  const filterData = Data.filter((xog)=>{
    const searchDta = xog.title.toLowerCase().includes(Search.toLocaleLowerCase())
    const SelectedCategory = Category ? xog.Category === Category:true
     return  searchDta && SelectedCategory
  })

    return <>

    <div  className="w-full mt-7">
        <div className="flex justify-center sm:mx-24">
        <input value={Search} onChange={(e)=>setsearch(e.target.value)} className="bg-gray-200 sm:w-[50%] w-[70%]  h-8 text-black  pl-2 "type="text" placeholder="Search" />
        <i className="fa-solid bg-black text-white sm:text-xl text-2xl flex justify-center items-center  fa-magnifying-glass"></i>
        </div>
    </div>

    <div className="flex justify-center  mt-7">
        <input value={""} onChange={(e)=>setCategory("")}  name="Category" className="w-11" type="radio" /> All
        <input value={"Knowledge"}  onChange={(e)=>setCategory("Knowledge")}  name="Category" className="w-11 ml-5" type="radio" /> Knowledge
        <input value={"Programming"} onChange={(e)=>setCategory("Programming")} name="Category" className="w-11 ml-5" type="radio" /> Programming
    </div>




<div className="grid sm:grid-cols-3 justify-evenly">
    {  
   filterData.length > 0 ? filterData.map((item)=>{
    return  <Book lesson={item}/>
   })  
   : 
  
   <p className="text-center mt-7 text-3xl">This item is currently out of stock and will be back soon</p>
  
}  
</div>
  </>
}
export default Shop