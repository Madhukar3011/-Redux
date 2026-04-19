import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({item}) => {

            const dispatch = useDispatch()

            const removeFromCollection= (item) =>{
                dispatch(removeCollection(item.id))
                dispatch(removeToast())
            }
        


  return (
    <div className='w-[15vw] h-65 relative  bg-white rounded-2xl overflow-hidden'>
    <a target="_blank" className='h-full' href={item.url}>
        {item.type == 'photo'? <img className = 'h-full w-full object-cover  object-center'src={item.src}/>:''}
        {item.type == 'video'?<video className = 'h-full w-full object-cover object-center'autoPlay loop muted src={item.src}></video>:''}
    </a>
        <div id='bottom' className=' flex justify-between items-center gap-3 w-full px-4 py-6 absolute bottom-0 text-white'>
            <h2 className='text-lg h-14 overflow-hidden font-semibold capitalize'>{item.title}</h2>
            <button 
            onClick={()=>{
              removeFromCollection(item)
            }}
            className='bg-(--c1) active:scale-95 active:bg-red-600 rounded text-white  cursor-pointer px-2 py-1 font-medium'>
              Remove
              </button>
        </div>
    </div>
  )
}

export default CollectionCard