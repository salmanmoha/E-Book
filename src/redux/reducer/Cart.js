import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "Cart",
    initialState:{
        item: []
    },
    reducers:{
        addToCart:(state,xog)=>{
            const newData = xog.payload 
            state.item.push(newData)
        }
    }
})

export const {addToCart} = cartSlice.actions

export default cartSlice.reducer