import { useState } from 'react'
import TextField from '@mui/material/TextField'

function Register() {

  return (
    <>
    <div className="center">
    <div className="box">
      <div className="login">
        <div className="loginBx">
          <h2>
             <i class="fa-solid fa-right-to-bracket"></i>

           Register 
           <i class="fa-solid fa-heart"></i>
          </h2>
           <input type="text"  placeholder='Full Names'/>

           <input type="text"  placeholder='email'/>
                      <input type="password"  placeholder='password'/>

                                 <input type="submit"  value='register in'/>
                                 <div className="group">

                                  
                                  <a href="/">Sign in</a>
                                 </div>


        </div>
      </div>
    </div>
    </div>
    </>
  )
}

export default Register
