import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import UserCard from "../components/UserCard"
import { axiosInstance } from "../config/axiosInstance"

const UserPage = () => {
const [usersData, setUsersData] = useState([])
const [isLoading, setIsLoading] = useState(true)
const getUser=async()=>{
  try {
    let res=await axiosInstance.get("/users")
    setUsersData(res.data)
    setIsLoading(false)
  } catch (error) {
console.log("USer Api Error",error);
  }
}

useEffect(()=>{
  getUser()
},[])

if(isLoading) return <h1>Loading Users....</h1>
  return (
   <div className="grid grid-cols-5 gap-4" >
     {usersData.map((elm)=><UserCard user={elm} key={elm.id}/>)}
   </div>
  )
}

export default UserPage
