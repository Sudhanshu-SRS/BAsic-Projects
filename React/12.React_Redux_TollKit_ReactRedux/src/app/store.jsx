import {configureStore} from '@reduxjs/toolkit'
import  counterReducer  from '../features/counterSlice';


export const MyStore=configureStore({
  reducer:{
    counter:counterReducer
  }
})
