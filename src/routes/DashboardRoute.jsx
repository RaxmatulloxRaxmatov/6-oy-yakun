import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { DashboardHome, Tables } from '../modules'
import { Login, Register } from '../pages'

const DshboardRoute = () => {
  return (

<Routes>
    <Route path='/' element={<DashboardHome/>}/>
    <Route path='/billing' element={<DashboardHome/>}/>
    <Route path='/rtl' element={<DashboardHome/>}/>
    <Route path='/accounts' element={<DashboardHome/>}/>
    <Route path='/signin' element={<Login/>}/>
    <Route path='/signup' element={<Register/>}/>
    <Route path='/tables' element={<Tables/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/register' element={<Register/>}/>
</Routes>
)
}

export default DshboardRoute