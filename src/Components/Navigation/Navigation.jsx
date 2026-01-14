import React from 'react'
import { Link, NavLink} from 'react-router'
import useFetch from '../../Hook/useFetch';

const Navigation = () => {

    const {data} = useFetch('https://randomuser.me/api/')

  const user = data.results?.[0];

  return (
    <div className="navbar bg-neutral shadow-sm mb-7 sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-300 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li><NavLink to={'/'}>Home</NavLink></li>
            <li><NavLink to={'about'}>About</NavLink></li>
            <li><NavLink to={'contact'}>Contact</NavLink></li>
            <li><NavLink to={'products'}>Products</NavLink></li>
          </ul>
        </div>
        <a className="btn btn-ghost text-2xl text-shadow-xs text-shadow-accent-content">Orange Flavour</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><NavLink to={'/'}>Home</NavLink></li>
            <li><NavLink to={'about'}>About</NavLink></li>
            <li><NavLink to={'contact'}>Contact</NavLink></li>
            <li><NavLink to={'products'}>Products</NavLink></li>
        </ul>
      </div>
      <div className="navbar-end">
        <img src={user?.picture.large} alt="" className='rounded-full w-10 mr-8'/>
        <Link to={'login'} className="btn btn-primary-content">Log in</Link>
      </div>
    </div>
  )
}

export default Navigation