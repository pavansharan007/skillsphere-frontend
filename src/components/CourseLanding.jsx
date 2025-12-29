import React from 'react'
import { Link } from 'react-router-dom'
function CourseLanding() {
    const name= "Full Stack Web Development"
  return (
    <div>
        <div className='flex flex-col'>
            <h1 className='text-7xl dark:text-white'> Courses</h1>
            <div className='flex '>
                <Link to={`/course/:${name}`}></Link>
                {/* {names.map((name) => {
                    (
                        <Link to={'/course/:name'}>
                        <div key={name} className='flex flex-col items-cneter justify-center'>
                            <h1 className='text-black'>{name}</h1>
                            
                        </div>
                        </Link>
                    )
                })} */}
                {/* <Course name={"Web Development"}/> */}
            </div>
        </div>
    </div>
  )
}

export default CourseLanding
