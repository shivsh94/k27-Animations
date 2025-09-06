import { Route, Routes } from 'react-router-dom'
import Agence from './pages/Agence'
import Home from './pages/Home'
import Projects from './pages/Projects'
function App() {
  
  return (
    <div className="text-white">
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/projects' element={<Projects />} />
      </Routes>
    </div>
  )
}

export default App
