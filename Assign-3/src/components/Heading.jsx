import React from 'react'

function Heading() {
  return (
    <div className='w-full max-w-6xl rounded-[32px] border border-b-cherry-red border-t-0 border-x-0 bg-black/70 px-6 py-10 shadow-[0_0_70px_rgba(220,20,60,0.08)]'>
      <h1 className='w-full text-left text-4xl font-extrabold tracking-tight text-white sm:text-5xl'>
        STUDENT
        <span className='text-cherry-red' style={{ textShadow: '5px 5px 50px #DC143C' }}>
          SCOREBOARD
        </span>
      </h1>
    </div>
  )
}

export default Heading;