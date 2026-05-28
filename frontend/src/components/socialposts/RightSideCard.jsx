
import React from 'react'

const RightSideCard = (props) => {
  
  
  return (
    <>
    <div  className="flex items-center  mb-6 bg-white">
          <div className="flex items-center">
            <div className="w-16 h-14 bg-gray-100 rounded-full mr-3">
                <img src={props.profileImg} alt="Profile" className="w-16 h-16 rounded-full mr-4" />
            </div>
            <div>
              <p className="font-bold text-lg">{props.name}</p>
              <p className="text-gray-400">@{props.name.toLowerCase().replaceAll(' ','')}</p>
            </div>
          </div>
          {/* <button className="border border-white hover:bg-gray-900 transition-colors duration-200 px-4 py-2 rounded">Follow</button> */}
        </div>
    </>
  )
}

export default RightSideCard
