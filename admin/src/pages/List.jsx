// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { backendUrl } from '../App';
// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';

// const List = ({ token }) => {
//   const [list, setList] = useState([]);
//   const navigate = useNavigate();

//   const fetchList = async () => {
//     try {
//       const response = await axios.get(backendUrl + "/creation/getcr", {
//         headers: { token }
//       });
      
//       if (response.data.status) {
//         setList(response.data.data);
//       } else {
//         toast.error(response.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Failed to fetch creation list");
//     }
//   };

//   const removeCreation = async (id) => {
//     try {
//       const response = await axios.delete(backendUrl + '/creation/remove/' + id, {
//         headers: { token }
//       });
//       if (response.data.status) {
//         toast.success("Creation removed successfully!");
//         await fetchList();
//       } else {
//         toast.error(response.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Failed to remove creation");
//     }
//   };

//   const handleCreateBill = (creationId, creationName) => {
//     // Navigate to CreateBilling component with creation data
//     navigate('/create-billing', { 
//       state: { 
//         creationId: creationId,
//         creationName: creationName 
//       } 
//     });
//   };

//   useEffect(() => {
//     fetchList();
//   }, []);

//   return (
//     <div className="p-2">
//       <p className="mb-4 text-lg font-semibold">All Creation List</p>

//       <div className="hidden md:grid grid-cols-[2fr_2fr_2fr_2fr_1fr_1fr] items-center py-2 px-2 border bg-gray-100 text-sm font-medium">
//         <span>Name</span>
//         <span>Address</span>
//         <span>GST No</span>
//         <span>PAN No</span>
//         <span className="text-center">Create Bill</span>
//         <span className="text-center">Action</span>
//       </div>

//       <div className="flex flex-col gap-4">
//         {list.map((item, index) => (
//           <div
//             key={index}
//             className="flex flex-col md:grid md:grid-cols-[2fr_2fr_2fr_2fr_1fr_1fr] gap-2 py-2 px-3 border rounded-lg shadow-sm"
//           >
//             {/* Mobile layout */}
//             <div className="flex md:hidden flex-col gap-2">
//               <div className="flex justify-between items-start">
//                 <div className="flex-1">
//                   <p className="font-semibold">{item.name}</p>
//                   <p className="text-xs text-gray-500">{item.address}</p>
//                   <p className="text-xs text-gray-500">GST: {item.gstno}</p>
//                   <p className="text-xs text-gray-500">PAN: {item.panno}</p>
//                   <p className="text-xs text-gray-500">State: {item.state}</p>
//                 </div>
//               </div>
//               <div className="flex gap-2 mt-2">
//                 <button
//                   onClick={() => handleCreateBill(item._id, item.name)}
//                   className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded transition duration-200"
//                 >
//                   Create Bill
//                 </button>
//                 <button
//                   onClick={() => removeCreation(item._id)}
//                   className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded transition duration-200"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>

//             {/* Desktop layout */}
//             <p className="hidden md:block">{item.name}</p>
//             <p className="hidden md:block text-sm">{item.address}</p>
//             <p className="hidden md:block">{item.gstno}</p>
//             <p className="hidden md:block">{item.panno}</p>
//             <div className="hidden md:block text-center">
//               <button
//                 onClick={() => handleCreateBill(item._id, item.name)}
//                 className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded transition duration-200"
//               >
//                 Create Bill
//               </button>
//             </div>
//             <div className="hidden md:block text-center">
//               <button
//                 onClick={() => removeCreation(item._id)}
//                 className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded transition duration-200"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default List;




import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';
import './List.css';

const List = ({ token }) => {
  const navigate = useNavigate();
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchCreations = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${backendUrl}/creation/getcr`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      if (data.status) {
        setCreations(data.data);
      } else {
        toast.error(data.message || 'Failed to fetch creations');
      }
    } catch (error) {
      console.error('Error fetching creations:', error);
      toast.error(`Failed to fetch creations: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCreations(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this creation?')) return;
    if (!token) { toast.error('You are not logged in. Please login again.'); return; }
    setDeletingId(id);
    try {
      const response = await fetch(`${backendUrl}/creation/remove/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          token: token,
          Authorization: `Bearer ${token}`,
        },
      });
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        throw new Error(`Server error (${response.status}): ${text}`);
      }
      if (response.status === 401) { toast.error('Unauthorized: Please login again.'); return; }
      if (response.status === 404) { toast.error('Creation not found.'); fetchCreations(); return; }
      if (!response.ok) throw new Error(data?.message || `Request failed with status ${response.status}`);
      if (data.status) {
        setCreations((prev) => prev.filter((c) => c._id !== id));
        toast.success('Creation deleted successfully!');
      } else {
        toast.error(data.message || 'Failed to delete creation');
      }
    } catch (error) {
      console.error('Error deleting creation:', error);
      toast.error(`Failed to delete: ${error.message}`);
    } finally {
      setDeletingId(null);
    }
  };

  const handleCreateBill = (creation) => {
    navigate('/create-billing', {
      state: { creationId: creation._id, creationName: creation.name },
    });
  };

  const handleUpdate = (id) => navigate(`/update-creation/${id}`);

  // ── Icons ──
  const IconBriefcase = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
  );
  const IconDoc = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
  const IconEdit = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
  const IconTrash = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
  const IconSpinner = () => (
    <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
  );
  const IconPlus = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-100 border-t-blue-600" />
        <p className="text-sm font-medium text-gray-400 tracking-wide">Loading creations...</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 w-full">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Creations</h1>
          <p className="text-sm text-gray-400 mt-0.5">Manage clients and billing</p>
        </div>

        {/* Count Badge */}
        <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-2xl px-4 py-2.5 self-start sm:self-auto">
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white">
            <IconBriefcase />
          </div>
          <div className="leading-tight">
            <p className="text-xl font-extrabold text-blue-700">{creations.length}</p>
            <p className="text-[10px] font-semibold text-blue-400 uppercase tracking-widest">Total Creations</p>
          </div>
        </div>
      </div>

      {/* ── Empty State ── */}
      {creations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
          <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg className="w-7 h-7 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-gray-500 font-semibold text-base mb-1">No creations yet</p>
          <p className="text-gray-400 text-sm mb-5">Start by adding your first creation.</p>
          <button
            onClick={() => navigate('/add')}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow transition-all duration-150"
          >
            <IconPlus /> Add New Creation
          </button>
        </div>
      ) : (
        <>
          {/* ═══════════════════════════════════════
              DESKTOP TABLE — lg and above only
              Uses table-fixed + truncate so no
              horizontal scrollbar ever appears
          ═══════════════════════════════════════ */}
          <div className="hidden lg:block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full table-fixed text-sm">
              <colgroup>
                <col className="list-table-col-num" />
                <col className="list-table-col-name" />
                <col className="list-table-col-address" />
                <col className="list-table-col-email" />
                <col className="list-table-col-gst" />
                <col className="list-table-col-pan" />
                <col className="list-table-col-state" />
                <col className="list-table-col-actions" />
              </colgroup>
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  {['#', 'Name', 'Address', 'Email', 'GST No', 'PAN No', 'State', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {creations.map((creation, index) => (
                  <tr key={creation._id} className="hover:bg-slate-50 transition-colors duration-100">
                    <td className="px-4 py-3.5 text-gray-300 font-medium text-xs">{index + 1}</td>
                    <td className="px-4 py-3.5 font-semibold text-gray-800 truncate">{creation.name}</td>
                    <td className="px-4 py-3.5 text-gray-500 truncate" title={creation.address}>{creation.address}</td>
                    <td className="px-4 py-3.5 text-gray-500 truncate">
                      {creation.email
                        ? <a href={`mailto:${creation.email}`} className="hover:text-blue-600 transition-colors">{creation.email}</a>
                        : <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="bg-gray-100 text-gray-600 text-xs font-mono px-2 py-0.5 rounded truncate block">{creation.gstno}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      {creation.panno
                        ? <span className="bg-gray-100 text-gray-600 text-xs font-mono px-2 py-0.5 rounded truncate block">{creation.panno}</span>
                        : <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2 py-0.5 rounded-full border border-emerald-100 truncate block text-center">
                        {creation.state}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex flex-col gap-1 w-full min-w-0">
                        <button onClick={() => handleCreateBill(creation)}
                          className="inline-flex items-center justify-center gap-1 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold px-2 py-1.5 rounded-lg transition-all duration-150 whitespace-nowrap w-full">
                          <IconDoc /> Bill
                        </button>
                        <button onClick={() => handleUpdate(creation._id)}
                          className="inline-flex items-center justify-center gap-1 bg-amber-400 hover:bg-amber-500 active:scale-95 text-white text-xs font-semibold px-2 py-1.5 rounded-lg transition-all duration-150 w-full">
                          <IconEdit /> Edit
                        </button>
                        <button onClick={() => handleDelete(creation._id)} disabled={deletingId === creation._id}
                          className="inline-flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 disabled:bg-red-300 disabled:cursor-not-allowed active:scale-95 text-white text-xs font-semibold px-2 py-1.5 rounded-lg transition-all duration-150 whitespace-nowrap w-full">
                          {deletingId === creation._id ? <><IconSpinner /> ...</> : <><IconTrash /> Del</>}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Table Footer */}
            <div className="px-4 py-3 border-t border-gray-50 bg-gray-50/50 flex items-center justify-between">
              <p className="text-xs text-gray-400">
                Showing <span className="font-semibold text-gray-600">{creations.length}</span> creation{creations.length !== 1 ? 's' : ''}
              </p>
              <button onClick={() => navigate('/add')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                <IconPlus /> Add New Creation
              </button>
            </div>
          </div>

          {/* ═══════════════════════════════════════
              MOBILE / SPLIT-SCREEN CARDS
              Shown on screens below lg (< 1024px)
              Each creation = its own card with
              all fields clearly labeled
          ═══════════════════════════════════════ */}
          <div className="lg:hidden space-y-3">
            {creations.map((creation, index) => (
              <div key={creation._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">

                {/* Card Top — Name + State */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-blue-500 text-xs font-bold flex items-center justify-center border border-blue-100">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-gray-800 text-base leading-tight truncate">{creation.name}</p>
                    <span className="inline-block mt-1 bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-100">
                      {creation.state}
                    </span>
                  </div>
                </div>

                {/* Card Fields — 2-col grid on sm, 1-col on xs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <CardField label="Address" value={creation.address} />
                  <CardField
                    label="Email"
                    value={
                      creation.email
                        ? <a href={`mailto:${creation.email}`} className="text-blue-600 hover:underline break-all">{creation.email}</a>
                        : null
                    }
                  />
                  <CardField label="GST No" value={creation.gstno} mono />
                  <CardField label="PAN No" value={creation.panno} mono />
                </div>

                {/* Divider */}
                <div className="border-t border-gray-100 pt-3">
                  <div className="flex flex-col gap-2">
                    <button onClick={() => handleCreateBill(creation)}
                      className="w-full inline-flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-all duration-150">
                      <IconDoc /> Create Bill
                    </button>
                    <button onClick={() => handleUpdate(creation._id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 bg-amber-400 hover:bg-amber-500 active:scale-95 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-all duration-150">
                      <IconEdit /> Edit
                    </button>
                    <button onClick={() => handleDelete(creation._id)} disabled={deletingId === creation._id}
                      className="w-full inline-flex items-center justify-center gap-1.5 bg-red-500 hover:bg-red-600 disabled:bg-red-300 disabled:cursor-not-allowed active:scale-95 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-all duration-150">
                      {deletingId === creation._id
                        ? <><IconSpinner /> Deleting...</>
                        : <><IconTrash /> Delete</>}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Mobile — Add link at bottom */}
            <div className="flex justify-end pt-1">
              <button onClick={() => navigate('/add')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors py-2">
                <IconPlus /> Add New Creation
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// ── Reusable labeled field for mobile cards ──
const CardField = ({ label, value, mono = false }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
    {value ? (
      <span className={`text-sm text-gray-700 break-words leading-snug ${mono ? 'font-mono bg-gray-50 text-xs px-1.5 py-0.5 rounded w-fit' : ''}`}>
        {value}
      </span>
    ) : (
      <span className="text-sm text-gray-300">—</span>
    )}
  </div>
);

export default List;