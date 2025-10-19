import React, { useState } from 'react'
import Sidebar from '../../Components/SideBar/sidebar'
import Feed from '../../Components/Feed/feed'
import './home.css'
import Recommended from '../../Components/Recommended/Recommended'
function Home({sidebar}) {

  const[category,setCategory] = useState(0)
  return (
    <>
    <Sidebar sidebar={sidebar} category={category} setCategory={setCategory}/>
    <div className={`container ${sidebar?"":'larg-container'}`}>
      <Feed category={category}/>
      <Recommended category={category}/>
    </div>
    </>
  )
}

export default Home
