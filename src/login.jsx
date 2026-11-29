import React, { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";
import LoginHooks from './Hooks/LoginHooks';
import { ToastContainer } from 'react-toastify';
const Login = () => {

  const [passwordshow,setpasswordshow]=useState("");
   const  [email,setemail,password,name,setname,setpassword,role,setRole,Login,Register,password_confirmation,setpasswordconfirmation]=LoginHooks();
  return (
    <div className="center">
     <div className="box">
      <div className="login">
        <div className="loginBx">
          <h2>
             <i class="fa-solid fa-right-to-bracket"></i>

           login 
           <i class="fa-solid fa-heart"></i>
          </h2>

           <div className="password"  style={{borderRadius:'5px',padding:'5px',gap:3,  display:'flex', alignItems:'center'}}>

                       <input  value={email}  onChange={(e)=>{
                        setemail(e.target.value)
                       }}style={{border:'none'}}  placeholder='email'/>
                      
                     </div>

                     {/* ---------------role */}

                       <div className="password"  style={{borderRadius:'5px',padding:'5px',gap:3,  display:'flex', alignItems:'center'}}>

                       <input  value={role}  onChange={(e)=>{
                        setRole(e.target.value)
                       }}style={{border:'none'}}  placeholder='role'/>
                      
                     </div>
                     <div className="password"  style={{borderRadius:'5px',padding:'5px',gap:3, justifyContent:'center', display:'flex', alignItems:'center'}}>

                       <input value={password}onChange={(e)=>{
                        setpassword(e.target.value)
                       }}  style={{border:'none'}} type={passwordshow?"text":"password" } placeholder='password'/>
                      
                     </div>
                      <small  style={{position:"absolute",right:'30px',bottom:'105px'}} onClick={()=>{setpasswordshow(!passwordshow)}}>
                        {passwordshow?  <Eye/>:<EyeOff/>}
                       </small>

                                 <input  onClick={()=>{
                                  Login()
                                 }} type="submit"  value='sign in'/>
                                 <div className="group">

                                  <a href="">Forget password</a>
                                  <a href="/register">Register </a>
                                 </div>


        </div>
      </div>
    </div>
    <ToastContainer/>
    </div>
  )
}

export default Login
