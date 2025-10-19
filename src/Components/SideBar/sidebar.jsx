import React from 'react'
import Home_icon from '../../assets/Sidbar-images/home-icon.png'
import Game_icon from '../../assets/Sidbar-images/game-icon.png'
import Automobiles_icon from '../../assets/Sidbar-images/automobiles-icon.png'
import Sports_icon from '../../assets/Sidbar-images/sports-icon.png'
import Intertainment_icon from '../../assets/Sidbar-images/intertainment-icon.png'
import Tecnology_icon from '../../assets/Sidbar-images/tecnology-icon.png'
import Blog_icon from '../../assets/Sidbar-images/blog-icon.png'
import News_icon from '../../assets/Sidbar-images/news-icon.png'
import Music_icon from '../../assets/Sidbar-images/music-icon.png'

import pevDiepie from '../../assets/Sidbar-images/pewDiepie.webp'
import Mr_beast from '../../assets/Sidbar-images/mr-beast.webp'
import Justin_bieber from '../../assets/Sidbar-images/justinBeber.webp'
import Megan from '../../assets/Sidbar-images/5-minute-craft.webp'
import Cameron from '../../assets/Sidbar-images/Nas-daily.webp'

import './sidebar.css'

function Sidebar({sidebar,category,setCategory}) {



  return (
    <div className={`Sidebar ${sidebar?"":"small-sidebar"}`}>
      <div className='side-icon'>
      <div className={`side-link ${category===0?"active":""}`} onClick={()=> setCategory(0)}>
        <img src={Home_icon} alt="" /><p>Home</p>
      </div>
      <div className={`side-link ${category===20?"active":""}`} onClick={()=> setCategory(20)}>
        <img src={Game_icon} alt="" /><p>Game</p>
      </div>
      <div className={`side-link ${category===10?"active":""}`} onClick={()=> setCategory(10)}>
        <img src={Music_icon} alt="" /><p>Music</p>
      </div>
      <div className={`side-link ${category===2?"active":""}`} onClick={()=> setCategory(2)}>
        <img src={Automobiles_icon} alt="" /><p>Automobiles</p>
      </div>
      <div className={`side-link ${category===17?"active":""}`} onClick={()=> setCategory(17)}>
        <img src={Sports_icon} alt="" /><p>Sports</p>
      </div>
      <div  className={`side-link ${category===24?"active":""}`} onClick={()=> setCategory(24)}>
        <img src={Intertainment_icon} alt="" /><p>Intertainment</p>
      </div>
      <div className={`side-link ${category===28?"active":""}`} onClick={()=> setCategory(28)}>
        <img src={Tecnology_icon} alt="" /><p>Tecnology</p>
      </div>
      <div className={`side-link ${category===22?"active":""}`} onClick={()=> setCategory(22)}>
        <img src={Blog_icon} alt="" /><p>Blogs</p>
      </div>
      <div className={`side-link ${category===25?"active":""}`} onClick={()=> setCategory(25)}>
        <img src={News_icon} alt="" /><p>News</p>
      </div>
      <hr/>
    </div>
    <div className='Subscribed-link'>
      <h3>Subscribed</h3>
      <div className='side-link'>
        <img src={pevDiepie} alt="" /><p>PevDiepie</p>
      </div>
      <div className='side-link'>
        <img src={Mr_beast} alt="" /><p>Mr Beast</p>
      </div>
      <div className='side-link'>
        <img src={Justin_bieber} alt="" /><p>Justin Bebier</p>
      </div>
      <div className='side-link'>
        <img src={Megan} alt="" /><p>5 minutes craft</p>
      </div>
      <div className='side-link'>
        <img src={Cameron} alt="" /><p>Nas daily</p>
      </div>
    </div>
    </div>
  )
}

export default Sidebar
