import { useState } from 'react'

import {BrowserRouter,Link,Routes,Route} from 'react-router-dom'
import TextField from '@mui/material/TextField'
import Login from './login'
import Register from './Register'
import Navbar from './utilite/navbar'
import Dashboard from './Dashboard/dashboard'
import Alpha from './page/Alpha'
import Allproject from './Dashboard/Allproject'
import Meettings from './page/Meettings';
import MeetingDetails from './page/MeetingsDetails'
import Reports from './page/Report';
import Prefile from './page/Prefile';
import ProfileSettings from './page/ProfileSettings'
function App() {

  return (
    <>
  <BrowserRouter>

  <Routes>
<Route element={<Dashboard/>} path='/dashboard'></Route>
<Route element={<Allproject/>} path='/allproject'></Route>
<Route element={<Login/>} path='/'></Route>
<Route element={<Register/>} path='/register'></Route>


<Route element={<Prefile/>} path='/prefile'></Route>
<Route element={<Meettings/>} path='/mettings'></Route>
<Route path="/meetings/:id" element={<MeetingDetails />} />
<Route path="/profile/settings" element={<ProfileSettings />} />
<Route path="/projects/:id" element={<Alpha />} />
<Route path="/reports" element={<Reports />} />

  </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
