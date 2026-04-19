import CollectionPages from './pages/CollectionPages'
import HomePage from './pages/HomePage'
import { Route, Routes } from 'react-router-dom'
 import { ToastContainer } from 'react-toastify';


const App = () => {

  return (
    <div className='min-h-screen w-full text-white bg-gray-900 '>

     <Routes>
      <Route path='/' element = {<HomePage />} />
      <Route path='/collection' element = {<CollectionPages/> } />
     </Routes>

     <ToastContainer />

    </div>
  )
}

export default App