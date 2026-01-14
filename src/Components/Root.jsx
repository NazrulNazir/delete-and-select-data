import React from 'react'
import Navigation from './Navigation/Navigation'
import { Outlet } from 'react-router'
import Footer from './Footer/Footer'

const Root = () => {
  return (
    <div>
      <Navigation/>
        <Outlet/>
      <Footer/>
    </div>
  )
}

export default Root