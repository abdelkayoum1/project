import { useState } from "react";
import TextField from "@mui/material/TextField";
import { Eye, EyeOff } from "lucide-react";

import './index.css'
import LoginHooks from "./Hooks/LoginHooks";
function Register() {
const [passwordshow,setpasswordshow]=useState("")
 const  [email,setemail,password,name,setname,setpassword,role,setRole,Login,Register,password_confirmation,setpasswordconfirmation]=LoginHooks();
  return (
    <>
      <div className="center">
        <div className="box">
          <div className="login">
            <div className="loginBx">
              <h2>
                <i className="fa-solid fa-right-to-bracket"></i>
                Register
                <i className="fa-solid fa-heart"></i>
              </h2>
               <div
                className="password"
                style={{
                  borderRadius: "5px",
                  padding: "5px",
                  gap: 3,
                  justifyContent: "center",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input
                value={name}
                onChange={(e)=>{
                  setname(e.target.value)
                }}
                  style={{ border: "none" }}
                  type="text"
                  placeholder="Full Names"
                />
              </div>

                <div
                
                className="password"
                style={{
                  borderRadius: "5px",
                  padding: "5px",
                  gap: 3,
                  justifyContent: "center",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input
                value={email}
                onChange={(e)=>{
                  setemail(e.target.value)
                }}
                  style={{ border: "none" }}
                  type="text"
                  placeholder="email"
                />
              </div>
              {/* ------------------------------role */}

                <div
                
                className="password"
                style={{
                  borderRadius: "5px",
                  padding: "5px",
                  gap: 3,
                  justifyContent: "center",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input
                value={role}
                onChange={(e)=>{
                  setRole(e.target.value)
                }}
                  style={{ border: "none" }}
                  type="text"
                  placeholder="role"
                />
              </div>
             <div
                className="password"
                style={{
                  borderRadius: "5px",
                  padding: "5px",
                  gap: 3,
                  justifyContent: "center",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input

                value={password}
                onChange={(e)=>{
                  setpassword(e.target.value)
                }}
                  style={{ border: "none" }}
                  type={passwordshow ? "text" : "password"}
                  placeholder="password"
                />
              </div>
              <small
                style={{ position: "absolute", right: "20px", bottom: "170px" }}
                onClick={() => {
                  setpasswordshow(!passwordshow);
                }}
              >
                {passwordshow ? <Eye /> : <EyeOff />}
              </small>
            
             


              {/* ----------------------confirmation password */}

  <div
                className="password"
                style={{
                  borderRadius: "5px",
                  padding: "5px",
                  gap: 3,
                  justifyContent: "center",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input

                value={password_confirmation}
                onChange={(e)=>{
                  setpasswordconfirmation(e.target.value)
                }}
                  style={{ border: "none" }}
                  type={passwordshow ? "text" : "password"}
                  placeholder="confirmation_pass"
                />
              </div>
              <small
                style={{ position: "absolute", right: "20px", bottom: "105px" }}
                onClick={() => {
                  setpasswordshow(!passwordshow);
                }}
              >
                {passwordshow ? <Eye /> : <EyeOff />}
              </small>

              

              <input type="submit" value="register in"  onClick={()=>{
                Register()
              }} />
              <div className="group">
                <a href="/">Sign in</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
