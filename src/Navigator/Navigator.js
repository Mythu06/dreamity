import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Signup from '../Signup/Signup'
import Login from '../Login/Login'
import Home from '../Home/Home'
import Application from '../Application/Application'
import ForgotPassword from '../ForgotPassword/ForgotPassword'
import Cardpage from '../Cardpage/Cardpage'
import Courses from '../Courses/Courses'

const Navigator = () => {
  return ( 
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login/>}></Route>
            <Route path="/signup" element={<Signup/>}></Route>
            <Route path="/home" element={<Home/>}></Route>
            <Route path="/application" element={<Application/>}></Route>
            <Route path="/forgotPassword" element={<ForgotPassword/>}></Route>
            <Route path="/cardpage" element={<Cardpage/>}></Route>
            <Route path="/courses" element={<Courses/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Navigator