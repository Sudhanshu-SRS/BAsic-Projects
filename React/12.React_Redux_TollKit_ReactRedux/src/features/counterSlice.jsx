import {createSlice} from '@reduxjs/toolkit'
 const counterSlice=createSlice({
  name:"Count",
  initialState:{
    count:0
  },
  reducers:{
    increment:(state,action)=>{
      console.log("This IS Actions",action);
      state.count++
    },
    decrement:(state,action)=>{state.count--}

  }
})


export const {increment,decrement}=counterSlice.actions
export default counterSlice.reducer
