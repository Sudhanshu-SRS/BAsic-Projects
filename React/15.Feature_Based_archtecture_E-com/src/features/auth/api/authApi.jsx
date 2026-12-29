import { api } from "../../../config/api";

export const loginUserApi=async(credential)=>{
  try {
    let res=await api.post("user/login",credential)
    localStorage.setItem("accessToken",res.data.accessToken)
    return res.data
  } catch (error) {
  console.log("Login User Api Error->",error);
  }
}

export const hydrateUser=async()=>{
 let token=localStorage.getItem("accessToken")

  try {
    const res= await api.get("/auth/me",{headers:{
      Authorization:`Bearer ${token}`
    }})
    return res.data
  } catch (error) {
    console.log("Hydrate Redux User Issue->",error);
  }

}



