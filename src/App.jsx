

import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Project from './pages/project'
import NavBar from './Components/Navigation/NavBar'



const App = () => {





  return (
<div>
    <NavBar/>
  <div className='text-5xl'>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/agence' element={<Agence/>}/>
    <Route path='/project' element={<Project/>}/>
   </Routes>

  
    </div>
</div>
 


    
  )
}

export default App
