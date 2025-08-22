import React from 'react'

function Count() {
    const [count, setCount] = React.useState(0);
  return (
    <div className='flex flex-row items-center justify-center h-screen gap-5'>
      <h1 className='text-2xl font-bold'>Count : {count}</h1>
      <button onClick={() => setCount(count + 1)} className='w-[100px] h-[50px] p-2 bg-green-500'>Increment</button>
      <button onClick={() => setCount(count - 1)} className='w-[100px] h-[50px] p-2 bg-red-400'>Decrement</button>
    </div> 
  )
}

export default Count
