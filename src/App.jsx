import { useState,useEffect } from 'react'
import { useDispatch } from 'react-redux'
import './App.css'
import authservice from './appwrite/auth.js'
import {login,logout} from './store/authSlice.js'
import { Header , Footer } from './components/index.js'
import { Outlet } from 'react-router-dom'

function App() {

  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  //console.log(process.env.REACT_APP_APPWRITE_URL)//accessing the environment variable but
  //it is for create react app and not for vite so it will not work in vite
  //console.log(import.meta.env.VITE_APP_APPWRITE_URL)//accessing the environment variable for vite

  useEffect(() => {
    authservice.getCurrentUser()
               .then((userData) => {
                  if(userData){
                    dispatch(login({userData}));
                  }
                  else {
                    dispatch(logout());
                  }
                })
               .finally(setLoading(false))

  },[])

  //return !loading ? () : null; null ki jagah ham custom component bana denge jisme loading ka animation hoga

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between  bg-gray-400'>
      <div className='w-full block'>
        <Header />
          <main>
            {/* <Outlet/> */}
          </main>
        <Footer />
      </div>
    </div>
  ) : null;
}

export default App
