import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {
    const tabs = ['Photos','videos']
 
    const dispacth = useDispatch()
    const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex gap-10 p-10'>
        {tabs.map(function(elem,idx){
            return (
            < button 
            className={`${(activeTab==elem?'bg-(--c3)':' bg-(--c4)')} transition text-(--c1) uppercase px-5 py-2 text-xl rounded-2xl outline-none active:scale-95 active:bg-pink-700 cursor-pointer `} 
            key={idx} 
            onClick={()=>{
                dispacth(setActiveTabs(elem))
            }}>
                {elem}
                </button>
            )
        })}
    </div>
  )
}

export default Tabs