import {useGSAP} from '@gsap/react'
import { useRef } from 'react'
import { ScrollTrigger } from 'gsap/all'
import { gsap } from 'gsap'


const Agence = () => {
 
  gsap.registerPlugin(ScrollTrigger);
 const imgDivRef = useRef(null);
 const imageRef = useRef(null);

 const imgArray=[
 'https://tse1.mm.bing.net/th/id/OIP.erMfnaqzE06_ME1PKOnpZAHaLG?pid=Api&P=0&h=180',
 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1288&q=80',
 'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
 'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
 'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
 'https://tse1.mm.bing.net/th/id/OIP.erMfnaqzE06_ME1PKOnpZAHaLG?pid=Api&P=0&h=180',
 'https://tse4.mm.bing.net/th/id/OIP.M0Uak0pyXetvVhkUU-RMOAHaEJ?pid=Api&P=0&h=180',
 'https://imgv3.fotor.com/images/gallery/AI-generated-headshot-of-a-smiling-long-haired-woman-in-gray-suit.jpg',
 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1288&q=80',
 'https://tse2.mm.bing.net/th/id/OIP.oS5CSPfafJ69JzeTEuyNuAHaHa?pid=Api&P=0&h=180',
 'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
 'https://wallpapers.com/images/hd/professional-profile-pictures-2880-x-1920-7jvygpai7v9zkg2j.jpg',
 'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
 'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
//  'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64'
 ]



useGSAP(function(){
gsap.to(imgDivRef.current,{
scrollTrigger:{
  trigger: imgDivRef.current,
  markers:true,
  start:"top 42%",
end:"top -80%",
scrub:true,
pin:true,

onUpdate:(ele)=>{
 
  let index;
  if(ele.progress<1){
index=Math.floor(ele.progress*imgArray.length);
  }
  else{
    index=imgArray.length-1;
  }

imageRef.current.src=imgArray[index]; 
}


}
})
})
 
  return (

   <div>
      <div className='section1'>
      <div ref={imgDivRef} className='rounded-3xl overflow-hidden  h-[20vw] w-[15vw] absolute top-[20vw] left-[30vw]'>
<img ref={imageRef} className='h-full object-cover w-full'  src="https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a" alt="" />
      </div>
    

   <div className='font-[font2] relative '>
       <div className='mt-[35vw]' >
      <h1 className='text-[20vw] text-center uppercase leading-[18vw] '>Seven7y <br /> Two </h1>
      
      </div>
<div className='ml-[50vw] mt-30' >
<p >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
</div>

   </div>
    </div>
    {/* <div className="section2 h-screen">
      
    </div> */}
   </div>



  )
}

export default Agence











