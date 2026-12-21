import React from 'react'

function Button({
    children,//ye kuch nahi hota yr button ka text hoga bs
    type = 'button',
    bgcolor = 'bg-blue-600',
    textColor = 'text-white',
    className = '',
    ...props//ham button me bydefault uper ki chize de rahe hai agr koi uske hisab se pass krega 
            //to overwrite ho jayegi aur baki bhi props pass kr rahe hai
}) {
  return (
    // jo chize pass karwaye the unhe bhi likho aur kuch prps ho wo bhi
    <button className={`px-4 py-2 rounded-lg ${bgcolor} ${textColor} ${className}`} {...props}> 
    {children}
    </button>
  )
}

export default Button
