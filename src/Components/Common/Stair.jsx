
import React from 'react'
import  { useRef } from 'react' 
// import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import {gsap} from 'gsap' 
import { useLocation } from 'react-router-dom'




const Stair = (props) => {

const locate=useLocation().pathname
const stairParentRef=useRef(null);
const pageRef=useRef(null);

useGSAP(function(){
  const time=gsap.timeline()

  time.to(stairParentRef.current,{
    display:'block'
    
  })

  time.from('.stair',{
    height:0,
    stagger:{
      amount:-0.25
    }
  })
  time.to('.stair',{
    y:'100%',
     stagger:{
      amount:-0.25
    }
  })
  time.to(stairParentRef.current,{
    display:'none'
  })
    time.to('.stair',{
    y:'0%',
    
 

  })
gsap.from(pageRef.current,{
  opacity:0,
  delay: 1
})

},[locate])

console.log(props.children);


  return (
    
<div >
      <div className='text-4xl'>

        <div ref={stairParentRef} className='h-screen w-full fixed z-20 top-0'>
   <div className='h-full w-full flex fixed '>
  <div className='stair h-full w-1/5 bg-black'></div>
  <div className='stair h-full w-1/5 bg-white'></div>
  <div className='stair h-full w-1/5 bg-black'></div>
  <div className='stair h-full w-1/5 bg-white'></div>
  <div className='stair h-full w-1/5 bg-black'></div>
 </div>
</div>
  </div>
 <div ref={pageRef}>
     {props.children}
 </div>
</div>

    
  )
}

export default Stair
