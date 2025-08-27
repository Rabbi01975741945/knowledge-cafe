import { useState } from 'react'
import Navbar from '../src/components/Navbar'
import Blogs from './components/Blogs'
import Bookmarks from './components/Bookmarks'

function App() {
  
const [bookmark, setBookmark] = useState([]);
const [reading, setReading] = useState(0);
// console.log(bookmark);
const handleBookmarks = (blog) => {
  if(bookmark.includes(blog)){
    alert("Blog already exits here");
    return;
  }else{
    const newBookmark = [...bookmark, blog];
    setBookmark(newBookmark);
  }
}
const handleReading = (time, id, blog) => {
if(!bookmark.includes(blog)){
  alert('Already deleted');
  return;
}

  
const reamingBookmark = bookmark.filter(data => data.id !== id);
setBookmark(reamingBookmark);
}
  return (
    <>
     <Navbar></Navbar>
     <div className='md:flex gap-2'>
      <Blogs handleReading={handleReading} handleBookmarks={handleBookmarks}></Blogs>
      <Bookmarks  bookmark={bookmark}></Bookmarks>
     </div>
    </>
  )
}

export default App
