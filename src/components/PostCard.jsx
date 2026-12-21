import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id,title,featuredImage}) {
  return (
      // variable ka naam hi $id hai niche ye appwrite ka syntax hai to likhna hi padega waise
    <Link to={`/post/${$id}`}> 
        <div className='w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                <img src={appwriteService.getFilePreviewUrl(featuredImage)} alt={title} 
                  className='rounded-xl'
                />
            </div>
            <h2 className='text-xl font-bold'>{title}</h2>
        </div>
    </Link>
  )
}

export default PostCard
