import React from 'react'

const Blog = ({blog, handleBookmarks, handleReading}) => {
        const {id, author_name, author_image, cover_image, title, reading_time, has_tag, description} = blog;

  return (
<div class="max-w-full my-2 bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">

  <div class="relative">
    <img
      src={cover_image}
      alt="Cover for The Future of Artificial Intelligence"
      class="w-full h-44 object-cover"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
    <div class="absolute left-4 bottom-4 flex items-center gap-3">
      <img
        src="https://i.ibb.co.com/RTKgD1HY/man-5415572-1920.jpg"
        alt="Alice Johnson"
        class="w-10 h-10 rounded-full ring-2 ring-white object-cover"
      />
      <div class="text-white">
        <p class="text-sm font-medium leading-none">{author_name}</p>
        <p class="text-xs opacity-90">{reading_time} min read</p>
      </div>
    </div>
  </div>

 
  <div class="p-5">
    <div class="flex items-start justify-between gap-3">
      <h3 class="text-gray-900 text-lg font-semibold leading-snug">
      {title}
      </h3>
      <button onClick={() => handleBookmarks(blog)}
        aria-label="Save resource"
        class="p-2 rounded-md hover:bg-gray-100/60 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5 text-gray-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 5v14l7-5 7 5V5a2 2 0 00-2-2H7a2 2 0 00-2 2z"
          />
        </svg>
      </button>
    </div>

    <p class="mt-3 text-sm text-gray-600">
    {description}
    </p>

    <div class="mt-4 flex flex-wrap items-center gap-2">
      <span
        class="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-700"
        >{has_tag[0]}</span
      >
      <span
        class="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-700"
        >{has_tag[1]}</span
      >
      <span
        class="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-700"
        >{has_tag[2]}</span
      >
    </div>

    <div class="mt-5 flex items-center justify-between">
      <a onClick={() => handleReading(reading_time, id, blog)}
        href="#"
        class="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline"
      >
        Read more
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </a>

      <div class="flex items-center gap-3">
        <div class="flex items-center text-xs text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 8v4l3 3"
            />
          </svg>
          {reading_time} min
        </div>

        <button
          class="px-3 py-1.5 rounded-md bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
        >
          Open
        </button>
      </div>
    </div>
  </div>
</div>


  )
}

export default Blog