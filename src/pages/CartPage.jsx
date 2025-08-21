import { useSelector } from "react-redux"


function CartPage (){
    const items = useSelector((e)=>e.cart.item)
    return <>
   <div className="mt-32 lg:ml-40 ml-0 gap-5 grid lg:grid-cols-2 grid-cols-1 lg:w-[60rem] w-full bg-rose-600 h-auto p-5">
    {
        items.map((data) => {
            return <div className="lg:w-[400px] w-[350px] h-40 bg-gray-100 pt-4  rounded-lg">
                <div className="flex justify-around  gap-3">
                    <img className="w-20 h-20 rounded-lg" src={data.image} alt="" />
                  
                     <h2 className="text-xl font-semibold mt-7">{data.title}</h2>
                 </div>             
                     <div className="flex justify-between px-11 mt-4">
                        <h1 className="font-semibold text-2xl">{data.price}</h1>
                        <button   className="bg-orange-500 hover:scale-110 text-white px-5 py-2 rounded-xl">remove</button>

                     </div>
                   
               
            </div>
    })
    }
    </div>
    </>
}
export default CartPage