import React from 'react'
import { Link } from 'react-router-dom'
import youtube_icon from '../../assets/images/youtube.png'
import menu_icon from '../../assets/images/manu-icon.png'
import search_icon from '../../assets/images/search-icon.png'
import upload_icon from '../../assets/images/upload-icon.png'
import App_icon from '../../assets/images/App-icon.png'
import Bell_icon from '../../assets/images/bell-icon.png'
import Profile_icon from '../../assets/images/profile.png'

import './navbar.css'


function navbar({setSidebar}) {
  return (
    <nav className='nav-dev'>
        <div className="left-navbar">
        <img src={menu_icon} onClick={()=>setSidebar(prev=>prev===false?true:false)} className='menu-icon' />
        <Link to={'/'}> 
        <img src={youtube_icon} alt="" className='youtube-icon'/>
        </Link>
        </div>
        
        <div className="center-navbar">
            <input placeholder='Search' type="search" name="" id="" />
            <img src={search_icon} className='search-icon' alt="" />
        </div>

        <div className="right-navbar">
            <img src={upload_icon} alt="" />
            <img src={App_icon} alt="" />
            <img src={Bell_icon} alt="" />
            <img src={Profile_icon} alt="" />
        </div>
    </nav>
  )
}
export default navbar
