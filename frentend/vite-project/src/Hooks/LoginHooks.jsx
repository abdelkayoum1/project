import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import notify  from '../useNotication'
const LoginHooks = () => {
   const [email,setemail]=useState("")
   const [password,setpassword]=useState("")

      const [password_confirmation,setpasswordconfirmation]=useState("")
      const [name,setname]=useState("")

   const [role,setRole]=useState("")
   const navigate=useNavigate()

    async  function Login(){
  console.log("login")
    try {
        const  login=await fetch("http://127.0.0.1:5000/api/v1/auth/login",{
            method:"POST",

            headers:{
                "Content-type":"Application/json",
                Authorization:`Bearer ${localStorage.getItem("token")}`
            },
            body:JSON.stringify({
         email,password,role

            })
        })

        console.log("33333333333")

        console.log(login)
        console.log("44444444444'")
if(login.status===200){

    notify("تم  التسجيل بنجاح","success")
setTimeout(()=>{

navigate("/dashboard")
},[1500])

}else  if(login.status===403){
    console.log("le role  est incorrect")
    notify("المعلومات خاظئة","warn")
    return
}
        const data =await  login.json();
        console.log(data);
        console.log("data")
    } catch (error) {
        console.log(error)
    }
    }

     async  function Register(){

    try {
        const  register=await fetch("http://127.0.0.1:5000/api/v1/auth/register",{
            method:"POST",

            headers:{
                "Content-type":"Application/json",
               
            },
            body:JSON.stringify({
        name, email,password,password_confirmation,role

            })
        })

        const data =await  register.json();
        console.log(data)
        console.log(data.token)
         localStorage.setItem("tokenproject",data.token)
         localStorage.setItem("userproject",JSON.stringify(data.user))
        console.log(data);
    } catch (error) {
        console.log(error)
    }
    }
  return  [email,setemail,password,name,setname,setpassword,role,setRole,Login,Register,password_confirmation,setpasswordconfirmation]
}

export default LoginHooks
