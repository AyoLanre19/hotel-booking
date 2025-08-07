import React from 'react'

const ListRoom = () => {
    cont [roomsDummyData, setRooms]
  return (
    <div>
        <Title align = 'left' font='outfit' title='Room Listings' subTitlt='View, edit, or manage all listed rooms. keep the information up-to-date to provide the best experience for users'/>
      <p className=''>All Rooms</p>

      <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3' >
      <table className='w-full'>
       <thead className='bd-gray-50'>
      <tr>
        <th className='py-3 px-4 text-gray-800 font-medium'> Name</th>
         <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Facility</th>
         <th className='py-3 px-4 text-gray-800 font-medium '>Price / night</th>
         <th classNmae='py-3 px-4 text-gray-800 font-medium text-center'>Actions</th>
      </tr>
       </thead>
        <tbody className='text-sm'>
           {
            rooms.map(()=>(
              <tr key={index}>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                  {item.roomType}
                </td>

                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                  {item.amentie.join(', ')}
                </td>

                 <td className='py-3 px-4 text-gray-700 border-t border-gray-300 '>
                  {item.pricePerNight}
                </td>

                 <td className='py-3 px-4  border-t border-gray-300 text-center'>
                  <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                    <input type="checkbox" className='sr-only peer' checked={item.isAvailabe}/>
                    <div className="w-12 h-7 bg-slate-300 rounded-full peer-checked:bg-blue-600 transition-colors duration-200"></div>
                    <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transiton-transformed duration-200 ease-in-outpeer-checked:translate-x- "></span>
                  </label>
                </td>


              </tr>
            ))
           }
        </tbody>
      </table>
      </div>
    
    </div>
  )
}

export default ListRoom