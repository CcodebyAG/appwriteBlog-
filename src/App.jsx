import React, { useState, useEffect } from "react"
import { useDispatch } from 'react-redux'
import './App.css'
import authService from "./appwrite/auth"
import { login, logout , setPosts } from "./store/authSlice"
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AllPosts from './pages/AllPosts'
import AddPost from './pages/AddPost'
import Post from './pages/Post'
import EditPost from './pages/EditPost'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({
            userData: {
              name: userData.name,
              email: userData.email,
              $id: userData.$id
            }
          }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [])

  return !loading ? (
    <div className="min-h-screen flex flex-col  text-white">  
      <Header />
      <main className="grow">   
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/all-posts" element={<AllPosts />} />
          <Route path="/add-post" element={<AddPost />} />
          <Route path="/post/:slug" element={<Post />} /> 
          <Route path="/edit-post/:slug" element={<EditPost />} /> 
        </Routes>
      </main>
      <Footer />
    </div>
  ) : null;
}

export default App