import React from 'react'
import Navbar from '../component/navbar/page'
import { Outlet } from 'react-router-dom'
import Header from '../component/header/page'

const Layout = () => {
  return (
   <>
   <Header />
   <Navbar />
   <Outlet />  
   </>
  )
}

export default Layout