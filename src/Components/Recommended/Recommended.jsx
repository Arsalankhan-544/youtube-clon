import React, { useEffect, useState } from 'react'
import './Recommended.css'
import Movie_pic1 from '../../assets/movie-pics/OIP (1).jpeg'
import Movie_pic2 from '../../assets/movie-pics/OIP (2).jpeg'
import Movie_pic3 from '../../assets/movie-pics/OIP (3).jpeg'
import Movie_pic4 from '../../assets/movie-pics/OIP (4).jpeg'
import Movie_pic5 from '../../assets/movie-pics/OIP (5).jpeg'
import Movie_pic6 from '../../assets/movie-pics/OIP (6).jpeg'
import Movie_pic7 from '../../assets/movie-pics/OIP (7).jpeg'
import Movie_pic8 from '../../assets/movie-pics/OIP (8).jpeg'
import Movie_pic9 from '../../assets/movie-pics/OIP (9).jpeg'
import Movie_pic10 from '../../assets/movie-pics/OIP (10).jpeg'
import Movie_pic11 from '../../assets/movie-pics/OIP (11).jpeg'
import { Link } from 'react-router-dom'
import { API_KEY, value_converter } from '../../Data'




function Recommended({category}) {

  const[data,setData] = useState([])

    const fetch_data= async ()=>{
    const videoList_URL = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=0&key=${API_KEY}`;
    await fetch(videoList_URL)
    .then(Response=>Response.json())
    .then(data=>setData(data.items))
  
  }



useEffect(()=>{
  fetch_data()
},[])

  return (
    <div className='recommended'>
      {data.map((item,index)=>{
        return(
          <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className='Side-video-List'>
        <img src={item.snippet.thumbnails.medium.url} alt="" />
        <div className="vid-info">
          <h4>{item.snippet.title}</h4>
          <p>{item.snippet.channelTitle}</p>
          <p>{value_converter(item.statistics.viewCount)} View</p>
        </div>
      </Link>
    
        )
      })}
      </div>
  )
}


export default Recommended
