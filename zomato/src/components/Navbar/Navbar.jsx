import React, {useState} from 'react'
import {assets} from '../../assets/assets'
import { useNavigate } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {

  const [menu,setMenu] = useState("delivery");
  const navigate = useNavigate;
  return (
    <div className='navbar'>
      <img src={assets.logo} alt='logo' className='logo'/>
      <ul className='navbar-menu'>
        <li onClick={() =>setMenu("dining out")} className={menu==="dining out"?"active":""}>Dining Out</li>
        <li onClick={() =>setMenu("delivery")} className={menu==="delivery"?"active":""}>Delivery</li>
        <li onClick={() =>setMenu("nightlife")} className={menu==="nightlife"?"active":""}>Nightlife</li>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon} alt="" className="" />
        <div className='navbar-search-icon'>
            <img src={assets.basket_icon} alt="" className="" />
            <div className='dot'></div>
        </div>
        <p>Sign In</p>
      </div>
    </div>
  )
}

export default Navbar
