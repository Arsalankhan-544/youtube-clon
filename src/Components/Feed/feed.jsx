import React, { useEffect, useState } from 'react'
import './feed.css'
import Movie_1 from '../../assets/movie-pics/OIP (1).jpeg'
import Movie_2 from '../../assets/movie-pics/OIP (2).jpeg'
import Movie_3 from '../../assets/movie-pics/OIP (3).jpeg'
import Movie_4 from '../../assets/movie-pics/OIP (4).jpeg'
import Movie_5 from '../../assets/movie-pics/OIP (5).jpeg'
import Movie_6 from '../../assets/movie-pics/OIP (6).jpeg'
import Movie_7 from '../../assets/movie-pics/OIP (7).jpeg'
import Movie_8 from '../../assets/movie-pics/OIP (8).jpeg'
import { Link } from 'react-router-dom'
import { API_KEY, value_converter } from '../../Data'
import moment from 'moment'

function Feed({category}) {
  const[data,setData] = useState([])

  const fetch_data= async ()=>{
  const videoList_URL = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;
  await fetch(videoList_URL)
  .then(Response=>Response.json())
  .then(data=>setData(data.items))

}
useEffect(()=>{
  fetch_data()
},[category])

  


  return (
    <div className='feed'>
      {data.map((item,index)=>{
        return (
          <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className='card'>
      <img src={item.snippet.thumbnails.medium.url} alt="" />
      <h2>{item.snippet.title}</h2>
      <h3>{item.snippet.channelTitle}</h3>
      <p>{value_converter(item.statistics.viewCount)} view &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
    </Link>
        )
      })}
        
    </div>
    
  )
}
export default Feed
