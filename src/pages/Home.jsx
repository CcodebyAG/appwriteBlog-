import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config"
import { Container, PostCard } from '../components'
import { useSelector } from 'react-redux'

function Home() {
    const [posts, setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        if (authStatus) {                          // ✅ only fetch when logged in
            appwriteService.getPosts().then((posts) => {
                if (posts) {
                    setPosts(posts.documents)
                }
            })
        } else {
            setPosts([])                           // ✅ clear posts when logged out
        }
    }, [authStatus])                               // ✅ re-run when auth changes

    if (!authStatus) {
        return (
            <div className="w-full py-8 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-3xl text-black font-bold hover:text-red-500">
                                Login/Signup to read posts
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
            
        )
    }

    if (authStatus && posts.length === 0) {
        return (
            <div className="w-full h-screen py-8 text-center pt-50">
                
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-3xl text-black font-bold">
                                Get started by adding your first post!
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

   if(authStatus && posts.length > 0) {
    return (
        <div className="w-full h-screen py-8 text-center pt-50">
                
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-3xl text-black font-bold">
                                Check out the latest posts in All posts section.
                            </h1>
                        </div>
                    </div>
                </Container>
        </div>
    )
        
}

}

export default Home