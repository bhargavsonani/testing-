// // import React from 'react'
// // import { NavLink } from 'react-router-dom'
// // import { assets } from '../assets/assets'
// // import { GrUpdate } from "react-icons/gr";

// // const Sidebar = () => {
// //         return (
// //                 <div className='w-[18%] min-h-screen border-r-2 '>
// //                         <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
// //                                 <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg' to='/add'>
// //                                         <img className='w-5 h-5' src={assets.add_icon} alt="" />
// //                                         <p className='hidden md:block'>Add Creation</p>
// //                                 </NavLink>

// //                                 <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg' to='/list'>
// //                                         <img className='w-5 h-5' src={assets.order_icon} alt="" />
// //                                         <p className='hidden md:block'>List Of Creation</p>
// //                                 </NavLink>

// //                                 <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg' to='/cdata'>

// //                                         <GrUpdate className='w-5 h-5' />
// //                                         <p className='hidden md:block'>Creation Data</p>
// //                                 </NavLink>


// //                         </div>
// //                 </div>
// //         )
// // }

// // export default Sidebar


// import React from 'react'
// import { NavLink } from 'react-router-dom'
// import { assets } from '../assets/assets'
// import { GrUpdate } from "react-icons/gr"

// const Sidebar = () => {
//   return (
//     <div className='
//       w-16 sm:w-20 md:w-64 lg:w-72 xl:w-80
//       min-h-screen 
//       border-r border-gray-200 
//       bg-white
//       shadow-sm
//     '>
//       <div className='
//         flex flex-col 
//         h-full
//         pt-4 sm:pt-6 
//         pb-4
//       '>
//         {/* Header */}
//         <div className='px-2 sm:px-4 md:px-6 mb-4 sm:mb-6 md:mb-8'>
//           <h2 className='hidden md:block text-lg font-bold text-gray-800 mb-1'>Dashboard</h2>
//           <p className='hidden md:block text-sm text-gray-500'>Admin Panel</p>
//         </div>

//         {/* Navigation Links */}
//         <nav className='flex-1 px-1 sm:px-2 md:px-4'>
//           <div className='space-y-1 sm:space-y-2'>
//             <NavLink 
//               to='/add'
//               className={({ isActive }) => `
//                 flex items-center justify-center md:justify-start
//                 gap-0 md:gap-3
//                 px-2 sm:px-3 md:px-4
//                 py-3 md:py-3.5
//                 rounded-lg
//                 text-sm font-medium
//                 transition-all duration-200 ease-in-out
//                 hover:bg-gray-50
//                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
//                 ${isActive 
//                   ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' 
//                   : 'text-gray-700 hover:text-gray-900'
//                 }
//               `}
//             >
//               <img 
//                 className='w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0' 
//                 src={assets.add_icon} 
//                 alt="Add Creation" 
//               />
//               <span className='hidden md:block truncate'>Add Creation</span>
//             </NavLink>

//             <NavLink 
//               to='/list'
//               className={({ isActive }) => `
//                 flex items-center justify-center md:justify-start
//                 gap-0 md:gap-3
//                 px-2 sm:px-3 md:px-4
//                 py-3 md:py-3.5
//                 rounded-lg
//                 text-sm font-medium
//                 transition-all duration-200 ease-in-out
//                 hover:bg-gray-50
//                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
//                 ${isActive 
//                   ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' 
//                   : 'text-gray-700 hover:text-gray-900'
//                 }
//               `}
//             >
//               <img 
//                 className='w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0' 
//                 src={assets.order_icon} 
//                 alt="List Creation" 
//               />
//               <span className='hidden md:block truncate'>List Of Creation</span>
//             </NavLink>

//             <NavLink 
//               to='/cdata'
//               className={({ isActive }) => `
//                 flex items-center justify-center md:justify-start
//                 gap-0 md:gap-3
//                 px-2 sm:px-3 md:px-4
//                 py-3 md:py-3.5
//                 rounded-lg
//                 text-sm font-medium
//                 transition-all duration-200 ease-in-out
//                 hover:bg-gray-50
//                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
//                 ${isActive 
//                   ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' 
//                   : 'text-gray-700 hover:text-gray-900'
//                 }
//               `}
//             >
//               <GrUpdate className='w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 text-current' />
//               <span className='hidden md:block truncate'>Creation Data</span>
//             </NavLink>
//           </div>
//         </nav>

//         {/* Footer */}
//         <div className='hidden md:block px-4 pt-4 border-t border-gray-100'>
//           <div className='text-center'>
//             <p className='text-xs text-gray-400'>v1.0.0</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Sidebar



import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { GrUpdate } from 'react-icons/gr'

const Sidebar = () => {
  const linkBase =
    'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group'
  const linkActive =
    'bg-blue-50 text-blue-700 border border-blue-100 shadow-sm'
  const linkInactive =
    'text-gray-500 hover:bg-gray-50 hover:text-gray-800 border border-transparent'

  return (
    <div className='w-16 md:w-56 min-h-screen bg-white border-r border-gray-100 shadow-sm flex flex-col pt-6 px-2 md:px-4 gap-1.5 flex-shrink-0'>

      {/* Section Label */}
      <p className='hidden md:block text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2'>
        Navigation
      </p>

      {/* Add Creation */}
      <NavLink
        to='/add'
        className={({ isActive }) =>
          `${linkBase} ${isActive ? linkActive : linkInactive}`
        }
      >
        <span className='flex-shrink-0 w-8 h-8 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:border-gray-200 transition-all'>
          <img className='w-4 h-4 object-contain' src={assets.add_icon} alt='' />
        </span>
        <p className='hidden md:block whitespace-nowrap'>Add Creation</p>
      </NavLink>

      {/* List Of Creations */}
      <NavLink
        to='/list'
        className={({ isActive }) =>
          `${linkBase} ${isActive ? linkActive : linkInactive}`
        }
      >
        <span className='flex-shrink-0 w-8 h-8 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:border-gray-200 transition-all'>
          <img className='w-4 h-4 object-contain' src={assets.order_icon} alt='' />
        </span>
        <p className='hidden md:block whitespace-nowrap'>List of Creations</p>
      </NavLink>

      {/* Creation Data */}
      <NavLink
        to='/cdata'
        className={({ isActive }) =>
          `${linkBase} ${isActive ? linkActive : linkInactive}`
        }
      >
        <span className='flex-shrink-0 w-8 h-8 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:border-gray-200 transition-all'>
          <GrUpdate className='w-4 h-4 text-gray-500' />
        </span>
        <p className='hidden md:block whitespace-nowrap'>Creation Data</p>
      </NavLink>

    </div>
  )
}

export default Sidebar