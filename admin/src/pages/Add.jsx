// // import React, { useState } from 'react';
// // import axios from 'axios';
// // import { toast } from 'react-toastify';
// // import { backendUrl } from '../App';

// // const Add = ({ token }) => {
// //   const [name, setName] = useState('');
// //   const [address, setAddress] = useState('');
// //   const [gstno, setGstNo] = useState('');
// //   const [panno, setPanNo] = useState('');
// //   const [state, setState] = useState('');

// //   const onSubmitHandler = async (e) => {
// //     e.preventDefault();

// //     const loadingToastId = toast.loading("Adding creation...");
// //     try {
// //       const response = await axios.post(`${backendUrl}/creation/create`, {
// //         name,
// //         address,
// //         gstno,
// //         panno,
// //         state,
// //       }, {
// //         headers: {
// //           token,
// //           'Content-Type': 'application/json',
// //         },
// //       });

// //       toast.dismiss(loadingToastId);
// //       toast.success("Creation added successfully!");
// //       console.log("Response:", response.data);

// //       // Reset form
// //       setName('');
// //       setAddress('');
// //       setGstNo('');
// //       setPanNo('');
// //       setState('');
// //     } catch (error) {
// //       toast.dismiss(loadingToastId);
// //       console.error("Error adding creation:", error);
// //       toast.error("Failed to add creation!");
// //     }
// //   };

// //   return (
// //     <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
// //       <h2 className="text-2xl font-semibold mb-6 text-center">Add Creation</h2>
// //       <form onSubmit={onSubmitHandler} className="space-y-4">
// //         <div>
// //           <label className="block mb-1 font-medium">Name</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={name}
// //             onChange={(e) => setName(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label className="block mb-1 font-medium">Address</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={address}
// //             onChange={(e) => setAddress(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label className="block mb-1 font-medium">GST No</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={gstno}
// //             onChange={(e) => setGstNo(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label className="block mb-1 font-medium">PAN No</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={panno}
// //             onChange={(e) => setPanNo(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label className="block mb-1 font-medium">State</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={state}
// //             onChange={(e) => setState(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <button
// //           type="submit"
// //           className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
// //         >
// //           Submit
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Add;



// // import React, { useState } from 'react';
// // import axios from 'axios';
// // import { toast } from 'react-toastify';
// // import { backendUrl } from '../App';

// // const Add = ({ token }) => {
// //   const [name, setName] = useState('');
// //   const [address, setAddress] = useState('');
// //   const [gstno, setGstNo] = useState('');
// //   const [panno, setPanNo] = useState('');
// //   const [state, setState] = useState('');

// //   const onSubmitHandler = async (e) => {
// //     e.preventDefault();
// //     const loadingToastId = toast.loading("Adding creation...");
// //     try {
// //       const response = await axios.post(`${backendUrl}/creation/create`, {
// //         name,
// //         address,
// //         gstno,
// //         panno,
// //         state,
// //       }, {
// //         headers: {
// //           token,
// //           'Content-Type': 'application/json',
// //         },
// //       });

// //       toast.dismiss(loadingToastId);
// //       toast.success("Creation added successfully!");
// //       console.log("Response:", response.data);

// //       // Reset form
// //       setName('');
// //       setAddress('');
// //       setGstNo('');
// //       setPanNo('');
// //       setState('');
// //     } catch (error) {
// //       toast.dismiss(loadingToastId);
// //       console.error("Error adding creation:", error);
// //       toast.error("Failed to add creation!");
// //     }
// //   };

// //   return (
// //     <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300">
// //       <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Add Creation</h2>
// //       <form onSubmit={onSubmitHandler} className="space-y-6">
// //         <div>
// //           <label className="block mb-2 font-semibold text-gray-700">Name</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
// //             value={name}
// //             onChange={(e) => setName(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div>
// //           <label className="block mb-2 font-semibold text-gray-700">Address</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
// //             value={address}
// //             onChange={(e) => setAddress(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //           <div>
// //             <label className="block mb-2 font-semibold text-gray-700">GST No</label>
// //             <input
// //               type="text"
// //               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
// //               value={gstno}
// //               onChange={(e) => setGstNo(e.target.value)}
// //               required
// //             />
// //           </div>

// //           <div>
// //             <label className="block mb-2 font-semibold text-gray-700">PAN No</label>
// //             <input
// //               type="text"
// //               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
// //               value={panno}
// //               onChange={(e) => setPanNo(e.target.value)}
// //               required
// //             />
// //           </div>
// //         </div>

// //         <div>
// //           <label className="block mb-2 font-semibold text-gray-700">State</label>
// //           <input
// //             type="text"
// //             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
// //             value={state}
// //             onChange={(e) => setState(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <button
// //           type="submit"
// //           className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
// //         >
// //           Submit
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Add;



// import React, { useState } from 'react';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { backendUrl } from '../App';

// const Add = ({ token }) => {
//   const [name, setName] = useState('');
//   const [address, setAddress] = useState('');
//   const [gstno, setGstNo] = useState('');
//   const [panno, setPanNo] = useState('');
//   const [state, setState] = useState('');

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();
//     const loadingToastId = toast.loading("Adding creation...");
//     try {
//       const response = await axios.post(`${backendUrl}/creation/create`, {
//         name,
//         address,
//         gstno,
//         panno,
//         state,
//       }, {
//         headers: {
//           token,
//           'Content-Type': 'application/json',
//         },
//       });

//       toast.dismiss(loadingToastId);
//       toast.success("Creation added successfully!");
//       console.log("Response:", response.data);

//       // Reset form
//       setName('');
//       setAddress('');
//       setGstNo('');
//       setPanNo('');
//       setState('');
//     } catch (error) {
//       toast.dismiss(loadingToastId);
//       console.error("Error adding creation:", error);
//       toast.error("Failed to add creation!");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-4 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto">
//         <div className="bg-white shadow-lg sm:shadow-xl rounded-lg sm:rounded-xl lg:rounded-2xl p-4 sm:p-6 lg:p-8 hover:shadow-2xl transition-shadow duration-300">
          
//           {/* Header */}
//           <div className="text-center mb-6 sm:mb-8">
//             <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
//               Add Creation
//             </h2>
//             <p className="text-sm sm:text-base text-gray-600">Fill in the details below</p>
//           </div>

//           {/* Form */}
//           <form onSubmit={onSubmitHandler} className="space-y-4 sm:space-y-6">
            
//             {/* Name Field */}
//             <div>
//               <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">
//                 Name <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 className="w-full border border-gray-300 rounded-md sm:rounded-lg px-3 sm:px-4 py-2 sm:py-3 
//                          text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 
//                          focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Enter creation name"
//                 required
//               />
//             </div>

//             {/* Address Field */}
//             <div>
//               <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">
//                 Address <span className="text-red-500">*</span>
//               </label>
//               <textarea
//                 className="w-full border border-gray-300 rounded-md sm:rounded-lg px-3 sm:px-4 py-2 sm:py-3 
//                          text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 
//                          focus:border-transparent transition-all duration-200 hover:border-gray-400 
//                          resize-none h-16 sm:h-20"
//                 value={address}
//                 onChange={(e) => setAddress(e.target.value)}
//                 placeholder="Enter complete address"
//                 required
//               />
//             </div>

//             {/* GST and PAN Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
//               <div>
//                 <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">
//                   GST No <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   className="w-full border border-gray-300 rounded-md sm:rounded-lg px-3 sm:px-4 py-2 sm:py-3 
//                            text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 
//                            focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                   value={gstno}
//                   onChange={(e) => setGstNo(e.target.value)}
//                   placeholder="GST Number"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">
//                   PAN No <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   className="w-full border border-gray-300 rounded-md sm:rounded-lg px-3 sm:px-4 py-2 sm:py-3 
//                            text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 
//                            focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                   value={panno}
//                   onChange={(e) => setPanNo(e.target.value)}
//                   placeholder="PAN Number"
//                   required
//                 />
//               </div>
//             </div>

//             {/* State Field */}
//             <div>
//               <label className="block mb-1 sm:mb-2 text-sm sm:text-base font-semibold text-gray-700">
//                 State <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 className="w-full border border-gray-300 rounded-md sm:rounded-lg px-3 sm:px-4 py-2 sm:py-3 
//                          text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 
//                          focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                 value={state}
//                 onChange={(e) => setState(e.target.value)}
//                 placeholder="Enter state name"
//                 required
//               />
//             </div>

//             {/* Submit Button */}
//             <div className="pt-2 sm:pt-4">
//               <button
//                 type="submit"
//                 className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
//                          text-white font-semibold text-sm sm:text-base py-2.5 sm:py-3 md:py-3.5 px-4 
//                          rounded-md sm:rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 
//                          focus:ring-blue-500 transition-all duration-200 shadow-md hover:shadow-lg 
//                          transform hover:scale-[1.02] active:scale-[0.98]"
//               >
//                 <span className="flex items-center justify-center">
//                   Submit Creation
//                 </span>
//               </button>
//             </div>
//           </form>

//           {/* Footer Note */}
//           <div className="mt-6 sm:mt-8 text-center">
//             <p className="text-xs sm:text-sm text-gray-500">
//               All fields marked with <span className="text-red-500">*</span> are required
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Add;




import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';

const InputField = ({ label, type = 'text', value, onChange, placeholder, required = false }) => (
  <div className="group flex flex-col gap-1.5">
    <label className="text-xs font-bold tracking-widest uppercase text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200">
      {label}
      {required && <span className="ml-1 text-blue-400">*</span>}
    </label>
    <input
      type={type}
      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-300
        focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:bg-white
        hover:border-gray-300 transition-all duration-200"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
    />
  </div>
);

const Add = ({ token }) => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [gstno, setGstNo] = useState('');
  const [panno, setPanNo] = useState('');
  const [state, setState] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const loadingToastId = toast.loading("Adding creation...");
    try {
      const response = await axios.post(`${backendUrl}/creation/create`, {
        name, address, email, gstno, panno, state,
      }, {
        headers: { token, 'Content-Type': 'application/json' },
      });

      toast.dismiss(loadingToastId);
      toast.success("Creation added successfully!");
      console.log("Response:", response.data);

      setName(''); setAddress(''); setEmail('');
      setGstNo(''); setPanNo(''); setState('');
    } catch (error) {
      toast.dismiss(loadingToastId);
      console.error("Error adding creation:", error);
      toast.error(error.response?.data?.message || "Failed to add creation!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/60 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-blue-100/60 border border-gray-100 overflow-hidden">

          {/* Top accent bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-blue-400 via-indigo-500 to-violet-500" />

          <div className="p-8 sm:p-10">

            {/* Header */}
            <div className="mb-8">
              <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-blue-500 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-3">
                New Entry
              </span>
              <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight">Add Creation</h2>
              <p className="mt-1 text-sm text-gray-400">Fill in the details below to register a new record.</p>
            </div>

            <form onSubmit={onSubmitHandler} className="space-y-5">

              <InputField
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                required
              />

              <InputField
                label="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, City, Pincode"
                required
              />

              <InputField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@domain.com"
                
              />

              {/* Two-column grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <InputField
                  label="GST No"
                  value={gstno}
                  onChange={(e) => setGstNo(e.target.value)}
                  placeholder="22AAAAA0000A1Z5"
                  required
                />
                <InputField
                  label="PAN No"
                  value={panno}
                  onChange={(e) => setPanNo(e.target.value)}
                  placeholder="AAAAA0000A"
                />
              </div>

              <InputField
                label="State"
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="e.g. Gujarat"
                required
              />

              {/* Divider */}
              <div className="border-t border-gray-100 pt-3" />

              {/* Submit */}
              <button
                type="submit"
                className="relative w-full group bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700
                  text-white font-semibold py-3 px-6 rounded-xl text-sm tracking-wide
                  focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
                  shadow-md shadow-blue-200 hover:shadow-lg hover:shadow-blue-300/60
                  active:scale-[0.98] transition-all duration-200 overflow-hidden"
              >
                {/* Shimmer */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span className="relative flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                  Submit Creation
                </span>
              </button>

            </form>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-4 text-center text-xs text-gray-400">
          Fields marked with <span className="text-blue-400 font-semibold">*</span> are required
        </p>

      </div>
    </div>
  );
};

export default Add;