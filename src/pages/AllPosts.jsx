import React ,{useState,useEffect}from 'react'
import appwriteService from "../appwrite/config"
import { Container,PostCard } from '../components'
import { useNavigate,useParams } from "react-router-dom";

function AllPosts() {
    const [posts , setPosts ] = useState([])
    const navigate = useNavigate()
    const {slug} = useParams();
    useEffect(()=>{
            appwriteService.getPosts([]).then((posts)=>{
                            if(posts){
                              setPosts(posts.rows);
                            }
                        })
                                .catch((error)=>{console.log("GetPost Error::",error)})
        },[slug,navigate])
    //console.log(posts)
  return (
    <div className='w-full py-8'>
      <Container>
          <div className='flex flex-wrap'>
                {posts && posts.map((post)=>(
                    <div key={post.$id} className='p-2 w-1/4'>
                        <PostCard {...post} />
                    </div>
              ))}
          </div>
      </Container>
    </div>
  )
}

export default AllPosts
