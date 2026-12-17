import React from 'react'

const LuckyNumber:React.FC<{number: number, multiple: number}> = ({number, multiple}) => {
  return (
    <div className='w-full max-w-[50px] h-full bg-gray-800/70 border border-gray-200 text-white text-center'>
      <div className=' flex justify-center items-center p-2 bg-gray-800/70 border border-gray-200'>
        <h1 className='text-2xl font bold'>{number}</h1>
      </div>
      <div className='bg-gray-800/70 border border-gray-200 px-1'>{multiple}x</div>
    </div>
  )
}

export default LuckyNumber