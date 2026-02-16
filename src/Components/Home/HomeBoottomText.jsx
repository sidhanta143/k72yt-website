

import React from 'react'
import { Link as LInk } from 'react-router-dom'

const HomeBoottomText = () => {
  return (
   <div className='font-[font2] text-white flex justify-center items-center gap-2 '>
<div className='hover:border-green-400 hover:text-emerald-400 border-3 h-44 flex items-center justify-center px-10 border-white uppercase rounded-full'>
<LInk className="text-[6.5vw] mt-6 " to='/project'> Projects</LInk>
</div>
<div className=' hover:border-green-400 hover:text-emerald-400 border-3 h-44 flex items-center justify-center px-10 border-white uppercase rounded-full'>
<LInk className="text-[6.5vw]  mt-6 " to='/agence '> Agences</LInk></div>




   </div>
  )
}

export default HomeBoottomText
