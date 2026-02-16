
import React from 'react'
import Tv from '../Components/Home/Tv'
import HomeHeroText from '../Components/Home/HomeHeroText'
import HomeBoottomText from '../Components/Home/HomeBoottomText'



const Home = () => {
  return (
    <div >
       
      <div className='h-screen w-screen  fixed  '>
     <Tv/>
   </div>
     <div className='h-screen w-screen  relative  justify-between flex flex-col'>
        <HomeHeroText/>
        
        <HomeBoottomText/>
        
     </div>
   
     
    
    </div>
  )
}

export default Home
