"use client"
import React from 'react'

const Error = ({error, reset}) => {
    React.useEffect(()=>{
        console.log(error)
    }, [error]);
  return (
    <div>
        <h2>Something went wrong!</h2>
        <p>{error.message}</p>
        <button onClick={()=> reset()}> </button>
    </div>
  )
}

export default Error