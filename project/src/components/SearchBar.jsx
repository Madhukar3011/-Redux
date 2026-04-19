import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {

        const [text, setText] = useState('')

        const dispatch = useDispatch()

            const submitHandler = (e)=>{
                e.preventDefault()
                dispatch(setQuery(text))
                setText('')
            }


return (
    <div>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }} className='flex gap-5 bg-(--c1) py-10 px-14' >

            <input required
            value={text}
            onChange={(e)=>{
                setText(e.target.value)
            }}
            className=' w-full border-2 px-4 py-2 text-xl rounded-2xl outline-none'
            type="text" 
            placeholder='Search anything...' />
            <button className='border-2 px-4 py-2 text-xl rounded-2xl outline-none active:scale-95 active:bg-green-700 cursor-pointer  '>
                Search
                </button>
        </form>
    </div>
  )
}

export default SearchBar