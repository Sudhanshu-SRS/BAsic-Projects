import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "./features/counterSlice";



const App = () => {

  let dispath=useDispatch()
let {count}=useSelector((state)=>state.counter)


  return (
   <div>
    <h1>This Value IS From Our Store {count}</h1>
    <button onClick={()=>dispath(increment())}>Increment</button>
    <button onClick={()=>dispath(decrement())}>decerement</button>
   </div>
  )
}

export default App
