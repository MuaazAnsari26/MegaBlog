import React, { useId } from 'react'

function Select({
    options,
    label,
    className="",
    ...props
},ref) {

  const id = useId();
  return (
    <div className='w-full'>
      {label &&  <label htmlFor='{id}' className=''></label>}
      <select
          {...props}
          id={id}
          ref={ref}
          className={`px-3 py-2 rounded-lg bg-white text-black outline-none
                      focus:bg-gray-50 duration-200 border border-gray-200 w-full
                      ${className}`}
      >

          {/* options pr map laga kr select me dalo lekin agr samne wale ne kuch pass nahi kiya to 
          crash kr jayega isliye check kr k map lagao jaise options?.map() */}
          {options?.map((option)=>(
              <option key={option} value={option}>
                {option}
              </option>
            ))}


      </select>
    </div>
  )
}

export default React.forwardRef(Select)
