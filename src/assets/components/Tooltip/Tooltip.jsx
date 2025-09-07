import React, { useState } from 'react'
import "./Tooltip.css"

const icons=[
 { emoji: "🏠", label: "Home" },
  { emoji: "📧", label: "Email" },
  { emoji: "⚙", label: "Settings" },

];

const Tooltip = () => {
    const [hovered,setHovered]=useState();

  return (
    <div className='tooltip-container'>
        {icons.map((icon,i)=>(
           <div
           key={i}
           className='tooltip-icon-wrapper'
           onMouseEnter={()=>setHovered(icon.label)}
           onMouseLeave={()=>setHovered(null)}
           >

            <span className='tooltip-icons'>{icon.emoji}</span>
            {hovered===icon.label && (
                <div className='tooltip-box'>{icon.label}</div>
            )}
           </div> 
        ))}
    </div>
  )
}

export default Tooltip