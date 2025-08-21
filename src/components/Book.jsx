import { useDispatch } from "react-redux"
import { addToCart } from "../redux/reducer/Cart"

function Book ({lesson}){
    const dispatch = useDispatch()
    function Handlepost(){
        dispatch(addToCart(lesson))
    }
    return <>

     <div className="flex justify-evenly">
    <div className="mt-20  h-[400px] w-80 p-2 rounded-lg border-2 border-black">
        <img className="w-80 h-60 hover:scale-105" src={lesson.image} alt="" />
        <div className="flex justify-between px-4 text-xl font-semibold pt-6">
            <h1 className="">{lesson.title}</h1>
            <h1 className="">{lesson.price}</h1>
        </div>
     <button onClick={Handlepost} className="bg-rose-700 hover:scale-105 cursor-pointer w-full text-3xl text-white  rounded-lg mt-12">Add to cart</button>
    </div>
  </div>
    </>
}
export default Book