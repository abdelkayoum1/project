import React from 'react'

const Login = () => {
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

           <input type="text"  placeholder='Usernames'/>
                      <input type="password"  placeholder='password'/>

                                 <input type="submit"  value='sign in'/>
                                 <div className="group">

                                  <a href="">Forget password</a>
                                  <a href="/register">Register </a>
                                 </div>


        </div>
      </div>
    </div>
    </div>
  )
}

export default Login
