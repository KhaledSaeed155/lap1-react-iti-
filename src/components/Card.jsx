import React from 'react'
import Btn from './Btn'

const Card = ({ title, description, img }) => {
  return (
   <div className="max-w-sm bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
    <img className="w-full h-48 object-cover" src={img} alt="Card Image" />
    
    <div className="p-5">
      <span className="text-lg font-semibold text-blue-600 uppercase tracking-wider">{title}</span>
      
      <h3 className="mt-2 text-lg font-medium text-gray-900">
       {description}
      </h3>
      
  

      <Btn text="Add to card" title={title} />
    </div>
  </div>    
  )
}

export default Card