// import React from 'react'
// import {assets} from '../assets/assets'

// const Navbar = ({setToken}) => {
//   return (
//     <div className='flex items-center px-1 py-1 sm:px-6 lg:px-8 justify-between bg-white shadow-sm'>
//         {/* Logo - responsive sizing */}
//         <img 
//           className='w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain flex-shrink-0' 
//           src={assets.admin} 
//           alt="Admin Logo" 
//         />
        
//         {/* Title - responsive text and spacing */}
//         <h1 className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-700 text-center mx-2 sm:mx-4'>
//           SAHAJ CREATION
//         </h1>
        
//         {/* Logout button - responsive padding and text */}
//         <button 
//           onClick={() => setToken("")} 
//           className='bg-gray-600 hover:bg-gray-700 text-white text-sm sm:text-base 
//                      px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2.5 
//                      rounded-full transition-colors duration-200 flex-shrink-0
//                      focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2'
//         >
//           <span className='hidden sm:inline'>Logout</span>
//           <span className='sm:hidden'>Exit</span>
//         </button>
//     </div>
//   )
// }

// export default Navbar




import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({ setToken }) => {
  return (
    <div className='relative flex items-center justify-between px-6 sm:px-10 py-3 bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50'>

      {/* Logo — left */}
      <img className='w-20 h-20 object-contain' src={assets.admin} alt="Sahaj Creation Logo" />

      {/* Brand — absolute center */}
      <div className='absolute left-1/2 -translate-x-1/2 text-center leading-tight'>
        <p className='text-lg font-extrabold text-gray-800 tracking-tight'>Sahaj Creation</p>
        <p className='text-[10px] font-medium text-gray-400 uppercase tracking-widest hidden sm:block'>Admin Panel</p>
      </div>

      {/* Logout — right */}
      <button
        onClick={() => setToken("")}
        className='inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-900 active:scale-95 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-sm transition-all duration-150'
      >
        <svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
          <path strokeLinecap='round' strokeLinejoin='round' d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' />
        </svg>
        <span>Logout</span>
      </button>

    </div>
  )
}

export default Navbar