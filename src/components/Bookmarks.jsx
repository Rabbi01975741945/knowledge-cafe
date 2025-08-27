import React from 'react'

const Bookmarks = ({bookmark}) => {
    const totalTime = bookmark.reduce((prev, curr) => prev + curr.reading_time, 0);
    // console.log(totalTime);
  return (
    <div className='max-w-1/3 rounded-md border-gray-300 p-4 w-full border'>
        <h1>BookMark: {bookmark.length}</h1>
        <p>Reading: {totalTime}</p>
        <div className='p-2'>
            {
                bookmark.map(item => <p className='bg-slate-200 text-lg p-4 rounded-md my-3'>{item.title}</p>)
            }
        </div>
    </div>
  )
}

export default Bookmarks