import React, {useId} from 'react'

const Input = React.forwardRef( function Input({
    label,
    type = "text",
    className = "w-full",
    style={},
    ...props
}, ref){
    const id = useId()
    return (
        <div className='w-full'>
            {label && <label 
            className='inline-block mb-1 pl-1 text-black dark:text-white' 
            htmlFor={id}>
                {label}
            </label>
            }
            <br />
            <input
            type={type}
            className={`px-3 py-2 text-gray-900 rounded-lg dark:bg-black outline-none dark:text-white dark:border-gray-600  duration-200 border border-black  ${className}`}
            ref={ref}
            {...props}
            id={id}
            />
        </div>
    )
})

export default Input