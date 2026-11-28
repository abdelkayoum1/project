import React from 'react'
import '../index.css';
import Typography  from '@mui/material/Typography';
import { Link,NavLink } from 'react-router-dom';
import Imge from '../images/Logo EduNova avec livre et école.png';
import '../index.css'
const Navbar = () => {
  return (
    <div  className='navbar' >
        <Typography  >Collabspace</Typography>

        <div className="dash" style={{width:"500px",height:"40px",cursor:'pointer',alignItems:'center',borderRadius:'30px',padding:'10px', background:'#ecebeb', display:'flex',justifyContent:"space-between",gap:'10px'}}>
             <NavLink to='/dashboard' className='nav-link'>Dashboard</NavLink>
              <NavLink  to='/allproject' className='nav-link' >project </NavLink>
               <NavLink  to='/projects/:id' className='nav-link' >Tasks</NavLink>
                <NavLink  to='/mettings' className='nav-link' >Meetings</NavLink>
                 <NavLink to='/reports' className='nav-link' >Reports</NavLink>
        </div>

        <div className="search" style={{background:'white' , border: '1px solid #e5e7eb'}} >
            
              <i  style={{fontSize:'10px'}} className="fa-solid fa-magnifying-glass"></i>
            <input  style={{border:'none',outline:'none'}} type="text" placeholder='search'/>
          
        </div>
        <Link to='/prefile'  style={{textDecoration:'none'}}>
<div className="prefile"  style={{gap:'10px'}}>
        <div className="photo"  >
                <Typography  style={{textAlign:'end',color:'black',fontWeight:'bold'}}>Abdelkayoum</Typography>
                    <Typography  style={{textAlign:'end',color:'grey'}}>Ui/UX</Typography>
                     
        </div>
       <div className="img"  style={{background:'orange',cursor:'pointer',position:'absolute',right:'10px',top:'5px',width:"40px",height:"40px",borderRadius:'100px'}}>
         <img src={Imge} style={{position:'absolute',top:'5px'}}  width= "40px"alt="" />
       </div>
       </div>
       </Link>
    </div>
  )
}

export default Navbar
