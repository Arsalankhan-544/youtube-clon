import React, { useEffect, useState } from 'react'
import './PlayContainer.css'
import Nature_video from '../../assets/movie-pics/Nature-video.mp4'
import Like_icon from '../../assets/images/Like-icon.png'
import DisLike_icon from '../../assets/images/dislike-icon.png'
import Save_icon from '../../assets/images/save-icon.png'
import Share_icon from '../../assets/images/share-icon.png'
import Publisher_img from '../../assets/Sidbar-images/man-nature.webp'
import User_pro from '../../assets/Sidbar-images/user-profile.jpg'
import { API_KEY, value_converter } from '../../Data'
import moment from 'moment'
import { useParams } from 'react-router-dom'


function PlayContainer() {


  const {videoId} = useParams()

  const[apidata,setApidata] = useState(null)
  const[channelData,setChannelData] = useState(null)
  const[commentData,setcommentData] = useState([])

  const fetchOtherData = async()=>{
  const Channel_URL = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${API_KEY}`;
  await fetch(Channel_URL)
  .then(res=>res.json())
  .then(channelData=> setChannelData(channelData.items[0]))
  }



  const fetch_data = async()=>{
   const fetch_api = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    await fetch(fetch_api)
    .then(res=> res.json())
    .then(apidata=> setApidata(apidata.items[0]))


     const fetchComment_Data = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${API_KEY}`;
    await fetch(fetchComment_Data)
    .then(res=>res.json())
    .then(commentData => setcommentData(commentData.items))
  }




  useEffect(()=>{
    fetch_data()
  },[videoId])



  useEffect(()=>{
    fetchOtherData()
  },[apidata])

  return (
    <div className='play-video'>
      <iframe  src={`https://www.youtube.com/embed/${videoId}`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <h3>{apidata?apidata.snippet.title:""}</h3>
      <div className='play-video-info'>
        <p>{value_converter(apidata?apidata.statistics.viewCount:"")} view &bull; {moment(apidata?apidata.snippet.publishedAt:"").fromNow()} </p>
        <div>
          <span><img src={Like_icon} />{value_converter(apidata?apidata.statistics.likeCount:"")}</span>
          <span><img src={DisLike_icon} alt="" /></span>
          <span><img src={Share_icon} alt="" /></span>
          <span><img src={Save_icon} alt="" /></span>

        </div>
      </div>
      <hr />
      <div className="publisher">
        <img src={channelData?channelData.snippet.thumbnails.default.url:""} alt="" />
        <div>
          <p>{apidata?apidata.snippet.channelTitle:""}</p>
          <span>{value_converter(channelData?channelData.statistics.subscriberCount:"")}</span>
        </div>
        <button>Subscriber</button>
      </div>
      <div className="vid-description">
       <p>{apidata?apidata.snippet.description:""}</p>
        <hr />
        <h4>{value_converter(apidata?apidata.statistics.commentCount:"")} Comments</h4>
       {commentData.map((item)=>{
        return(
           <div className="comments">
          <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
        <div>
          <h3>{item.snippet.topLevelComment.snippet.authorDisplayName}<span>{item.snippet.topLevelComment.snippet.publishedAt}</span></h3>
          <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
        <div className="coment-action">
          <img src={Like_icon} onClick={item.snippet.topLevelComment.snippet.likeCount+1} alt="" />
          <span>{item.snippet.topLevelComment.snippet.likeCount}</span>
          <img src={DisLike_icon} alt="" />
        </div>
        </div>
        </div>
        )
       })}
      </div>
    </div>
  )
}

export default PlayContainer
