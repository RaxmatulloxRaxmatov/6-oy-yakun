import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Home, Login, Register } from '../pages'
import { DashboardIcon, Logo, ProfileIcon, SignInIcon, SignUpIcon } from '../assets/icons'

const LoginRoutes = () => {
  return (
    <>
        <div className='flex justify-center'>
          <div className='absolute text-white p-[23px] top-[24px] z-1 bg-transparent flex justify-between items-center glass-effect rounded-[20px] w-[750px] h-[55px]'>
              <Logo/>
              <div className='flex gap-[29px]'>
                <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><DashboardIcon/>DASHBOARD</p>
                <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><ProfileIcon/>PROFILE</p>
                <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><SignUpIcon/>SIGN UP</p>
                <p className='flex gap-[4px] font-bold text-[9px] leading-[150%] text-center text-white'><SignInIcon/>SIGN IN</p>
              </div>
              <button className='bg-[#0075ff] w-[150px] h-[34px] backdrop-blur-[120px] px-[7px] py-0 rounded-xl font-bold text-[9px] leading-[150%] text-center text-white'>Free Download</button>
          </div>
        </div>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/login' element={<Login/>}/>
        </Routes>
    </>

  )
}

export default LoginRoutes