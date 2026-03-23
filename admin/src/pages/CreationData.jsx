// // import { backendUrl } from '../App'

// // import React, { useState, useEffect } from 'react';
// // import { ChevronDown, ChevronRight, Download, Trash2, FileText, Building, MapPin, Hash, CreditCard, Calendar } from 'lucide-react';

// // const CreationData = () => {
// //   const [creations, setCreations] = useState([]);
// //   const [expandedCreations, setExpandedCreations] = useState(new Set());
// //   const [creationPDFs, setCreationPDFs] = useState({});
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [loadingPDFs, setLoadingPDFs] = useState(new Set());

// //   // Base API URL - adjust this to match your backend
// //   // Update this to your actual API base URL

// //   // Fetch all creations on component mount
// //   useEffect(() => {
// //     fetchAllCreations();
// //   }, []);

// //   const fetchAllCreations = async () => {
// //     try {
// //       setLoading(true);
// //       const response = await fetch(`${backendUrl}/creation/getcr`);
// //       const data = await response.json();
      
// //       if (data.status && data.data) {
// //         setCreations(data.data);
// //       } else {
// //         setError('Failed to fetch creations');
// //       }
// //     } catch (err) {
// //       console.error('Error fetching creations:', err);
// //       setError('Error connecting to server');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const fetchCreationPDFs = async (creationId) => {
// //     if (creationPDFs[creationId]) {
// //       return; // Already fetched
// //     }

// //     try {
// //       setLoadingPDFs(prev => new Set([...prev, creationId]));
// //       const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`);
// //       const data = await response.json();
      
// //       if (data.status && data.data) {
// //         setCreationPDFs(prev => ({
// //           ...prev,
// //           [creationId]: data.data
// //         }));
// //       } else {
// //         setCreationPDFs(prev => ({
// //           ...prev,
// //           [creationId]: []
// //         }));
// //       }
// //     } catch (err) {
// //       console.error('Error fetching PDFs:', err);
// //       setCreationPDFs(prev => ({
// //         ...prev,
// //         [creationId]: []
// //       }));
// //     } finally {
// //       setLoadingPDFs(prev => {
// //         const newSet = new Set(prev);
// //         newSet.delete(creationId);
// //         return newSet;
// //       });
// //     }
// //   };

// //   const toggleCreationExpansion = async (creationId) => {
// //     const newExpanded = new Set(expandedCreations);
    
// //     if (newExpanded.has(creationId)) {
// //       newExpanded.delete(creationId);
// //     } else {
// //       newExpanded.add(creationId);
// //       // Fetch PDFs when expanding
// //       await fetchCreationPDFs(creationId);
// //     }
    
// //     setExpandedCreations(newExpanded);
// //   };

// //   const downloadPDF = async (pdfId, fileName) => {
// //     try {
// //       const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`);
      
// //       if (response.ok) {
// //         const blob = await response.blob();
// //         const url = window.URL.createObjectURL(blob);
// //         const a = document.createElement('a');
// //         a.style.display = 'none';
// //         a.href = url;
// //         a.download = fileName;
// //         document.body.appendChild(a);
// //         a.click();
// //         window.URL.revokeObjectURL(url);
// //         document.body.removeChild(a);
// //       } else {
// //         alert('Failed to download PDF');
// //       }
// //     } catch (err) {
// //       console.error('Error downloading PDF:', err);
// //       alert('Error downloading PDF');
// //     }
// //   };

// //   const deletePDF = async (pdfId, creationId) => {
// //     if (!window.confirm('Are you sure you want to delete this PDF?')) {
// //       return;
// //     }

// //     try {
// //       const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, {
// //         method: 'DELETE'
// //       });
      
// //       const data = await response.json();
      
// //       if (data.status) {
// //         // Refresh PDFs for this creation
// //         setCreationPDFs(prev => ({
// //           ...prev,
// //           [creationId]: prev[creationId].filter(pdf => pdf._id !== pdfId)
// //         }));
// //         alert('PDF deleted successfully');
// //       } else {
// //         alert('Failed to delete PDF');
// //       }
// //     } catch (err) {
// //       console.error('Error deleting PDF:', err);
// //       alert('Error deleting PDF');
// //     }
// //   };

// //   const deleteCreation = async (creationId) => {
// //     if (!window.confirm('Are you sure you want to delete this creation? This will also delete all associated PDFs.')) {
// //       return;
// //     }

// //     try {
// //       const response = await fetch(`${backendUrl}/creation/remove/${creationId}`, {
// //         method: 'DELETE'
// //       });
      
// //       const data = await response.json();
      
// //       if (data.status) {
// //         setCreations(prev => prev.filter(creation => creation._id !== creationId));
// //         setCreationPDFs(prev => {
// //           const newPDFs = { ...prev };
// //           delete newPDFs[creationId];
// //           return newPDFs;
// //         });
// //         setExpandedCreations(prev => {
// //           const newExpanded = new Set(prev);
// //           newExpanded.delete(creationId);
// //           return newExpanded;
// //         });
// //         alert('Creation deleted successfully');
// //       } else {
// //         alert('Failed to delete creation');
// //       }
// //     } catch (err) {
// //       console.error('Error deleting creation:', err);
// //       alert('Error deleting creation');
// //     }
// //   };

// //   const formatDate = (dateString) => {
// //     const date = new Date(dateString);
// //     return date.toLocaleDateString('en-US', {
// //       year: 'numeric',
// //       month: 'short',
// //       day: 'numeric',
// //       hour: '2-digit',
// //       minute: '2-digit'
// //     });
// //   };

// //   const formatFileSize = (bytes) => {
// //     if (!bytes) return 'Unknown';
// //     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
// //     const i = Math.floor(Math.log(bytes) / Math.log(1024));
// //     return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
// //   };

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center min-h-64">
// //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="bg-red-50 border border-red-200 rounded-lg p-4">
// //         <div className="flex">
// //           <div className="text-red-800">
// //             <h3 className="text-lg font-medium">Error</h3>
// //             <p className="mt-1">{error}</p>
// //             <button 
// //               onClick={fetchAllCreations}
// //               className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
// //             >
// //               Retry
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="max-w-7xl mx-auto p-6">
// //       <div className="mb-8">
// //         <h1 className="text-3xl font-bold text-gray-900 mb-2">Creation Management</h1>
// //         <p className="text-gray-600">Manage your creations and their associated PDF invoices</p>
// //       </div>

// //       {creations.length === 0 ? (
// //         <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
// //           <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
// //           <h3 className="text-lg font-medium text-gray-900 mb-2">No Creations Found</h3>
// //           <p className="text-gray-600">Create your first business profile to get started.</p>
// //         </div>
// //       ) : (
// //         <div className="space-y-4">
// //           {creations.map((creation) => (
// //             <div key={creation._id} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
// //               {/* Creation Header */}
// //               <div className="p-6 border-b border-gray-200 bg-gray-50">
// //                 <div className="flex items-center justify-between">
// //                   <div className="flex items-center space-x-4">
// //                     <button
// //                       onClick={() => toggleCreationExpansion(creation._id)}
// //                       className="flex items-center space-x-2 text-left hover:bg-gray-100 p-2 rounded-md transition-colors"
// //                     >
// //                       {expandedCreations.has(creation._id) ? (
// //                         <ChevronDown className="h-5 w-5 text-gray-500" />
// //                       ) : (
// //                         <ChevronRight className="h-5 w-5 text-gray-500" />
// //                       )}
// //                       <div>
// //                         <h2 className="text-xl font-semibold text-gray-900">{creation.name}</h2>
// //                         <p className="text-sm text-gray-600">Click to view PDFs</p>
// //                       </div>
// //                     </button>
// //                   </div>
// //                   <button
// //                     onClick={() => deleteCreation(creation._id)}
// //                     className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-md transition-colors"
// //                     title="Delete Creation"
// //                   >
// //                     <Trash2 className="h-5 w-5" />
// //                   </button>
// //                 </div>

// //                 {/* Creation Details */}
// //                 <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
// //                   <div className="flex items-center space-x-2">
// //                     <MapPin className="h-4 w-4 text-gray-400" />
// //                     <div>
// //                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Address</p>
// //                       <p className="text-sm text-gray-900">{creation.address}</p>
// //                     </div>
// //                   </div>
// //                   <div className="flex items-center space-x-2">
// //                     <Hash className="h-4 w-4 text-gray-400" />
// //                     <div>
// //                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">GST No.</p>
// //                       <p className="text-sm text-gray-900">{creation.gstno}</p>
// //                     </div>
// //                   </div>
// //                   <div className="flex items-center space-x-2">
// //                     <CreditCard className="h-4 w-4 text-gray-400" />
// //                     <div>
// //                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">PAN No.</p>
// //                       <p className="text-sm text-gray-900">{creation.panno}</p>
// //                     </div>
// //                   </div>
// //                   <div className="flex items-center space-x-2">
// //                     <MapPin className="h-4 w-4 text-gray-400" />
// //                     <div>
// //                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">State</p>
// //                       <p className="text-sm text-gray-900">{creation.state}</p>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* PDF List (Expandable) */}
// //               {expandedCreations.has(creation._id) && (
// //                 <div className="p-6">
// //                   {loadingPDFs.has(creation._id) ? (
// //                     <div className="flex items-center justify-center py-8">
// //                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
// //                       <span className="ml-3 text-gray-600">Loading PDFs...</span>
// //                     </div>
// //                   ) : creationPDFs[creation._id]?.length > 0 ? (
// //                     <div>
// //                       <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
// //                         <FileText className="h-5 w-5 mr-2" />
// //                         Generated PDFs ({creationPDFs[creation._id].length})
// //                       </h3>
// //                       <div className="grid gap-4">
// //                         {creationPDFs[creation._id].map((pdf) => (
// //                           <div key={pdf._id} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
// //                             <div className="flex items-center justify-between">
// //                               <div className="flex-1">
// //                                 <div className="flex items-center space-x-3">
// //                                   <FileText className="h-6 w-6 text-red-600" />
// //                                   <div>
// //                                     <h4 className="font-medium text-gray-900">{pdf.fileName}</h4>
// //                                     <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
// //                                       {pdf.invoiceNumber && (
// //                                         <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
// //                                           {pdf.invoiceNumber}
// //                                         </span>
// //                                       )}
// //                                       <span>{formatFileSize(pdf.fileSize)}</span>
// //                                       <span className="flex items-center">
// //                                         <Calendar className="h-3 w-3 mr-1" />
// //                                         {formatDate(pdf.createdAt || pdf.generatedAt)}
// //                                       </span>
// //                                     </div>
// //                                   </div>
// //                                 </div>
// //                               </div>
// //                               <div className="flex items-center space-x-2">
// //                                 <button
// //                                   onClick={() => downloadPDF(pdf._id, pdf.fileName)}
// //                                   className="bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-1"
// //                                   title="Download PDF"
// //                                 >
// //                                   <Download className="h-4 w-4" />
// //                                   <span className="hidden sm:inline">Download</span>
// //                                 </button>
// //                                 <button
// //                                   onClick={() => deletePDF(pdf._id, creation._id)}
// //                                   className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-md transition-colors"
// //                                   title="Delete PDF"
// //                                 >
// //                                   <Trash2 className="h-4 w-4" />
// //                                 </button>
// //                               </div>
// //                             </div>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     </div>
// //                   ) : (
// //                     <div className="text-center py-8">
// //                       <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
// //                       <h3 className="text-lg font-medium text-gray-900 mb-2">No PDFs Generated</h3>
// //                       <p className="text-gray-600">No invoice PDFs have been generated for this creation yet.</p>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default CreationData;



// import { backendUrl } from '../App'

// import React, { useState, useEffect } from 'react';
// import { ChevronDown, ChevronRight, Download, Trash2, FileText, Building, MapPin, Hash, CreditCard, Calendar } from 'lucide-react';

// const CreationData = () => {
//   const [creations, setCreations] = useState([]);
//   const [expandedCreations, setExpandedCreations] = useState(new Set());
//   const [creationPDFs, setCreationPDFs] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [loadingPDFs, setLoadingPDFs] = useState(new Set());

//   // Base API URL - adjust this to match your backend
//   // Update this to your actual API base URL

//   // Fetch all creations on component mount
//   useEffect(() => {
//     fetchAllCreations();
//   }, []);

//   const fetchAllCreations = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(`${backendUrl}/creation/getcr`);
//       const data = await response.json();
      
//       if (data.status && data.data) {
//         setCreations(data.data);
//       } else {
//         setError('Failed to fetch creations');
//       }
//     } catch (err) {
//       console.error('Error fetching creations:', err);
//       setError('Error connecting to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchCreationPDFs = async (creationId) => {
//     if (creationPDFs[creationId]) {
//       return; // Already fetched
//     }

//     try {
//       setLoadingPDFs(prev => new Set([...prev, creationId]));
//       const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`);
//       const data = await response.json();
      
//       if (data.status && data.data) {
//         setCreationPDFs(prev => ({
//           ...prev,
//           [creationId]: data.data
//         }));
//       } else {
//         setCreationPDFs(prev => ({
//           ...prev,
//           [creationId]: []
//         }));
//       }
//     } catch (err) {
//       console.error('Error fetching PDFs:', err);
//       setCreationPDFs(prev => ({
//         ...prev,
//         [creationId]: []
//       }));
//     } finally {
//       setLoadingPDFs(prev => {
//         const newSet = new Set(prev);
//         newSet.delete(creationId);
//         return newSet;
//       });
//     }
//   };

//   const toggleCreationExpansion = async (creationId) => {
//     const newExpanded = new Set(expandedCreations);
    
//     if (newExpanded.has(creationId)) {
//       newExpanded.delete(creationId);
//     } else {
//       newExpanded.add(creationId);
//       // Fetch PDFs when expanding
//       await fetchCreationPDFs(creationId);
//     }
    
//     setExpandedCreations(newExpanded);
//   };

//   const downloadPDF = async (pdfId, fileName) => {
//     try {
//       const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`);
      
//       if (response.ok) {
//         const blob = await response.blob();
//         const url = window.URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.style.display = 'none';
//         a.href = url;
//         a.download = fileName;
//         document.body.appendChild(a);
//         a.click();
//         window.URL.revokeObjectURL(url);
//         document.body.removeChild(a);
//       } else {
//         alert('Failed to download PDF');
//       }
//     } catch (err) {
//       console.error('Error downloading PDF:', err);
//       alert('Error downloading PDF');
//     }
//   };

//   const deletePDF = async (pdfId, creationId) => {
//     if (!window.confirm('Are you sure you want to delete this PDF?')) {
//       return;
//     }

//     try {
//       const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, {
//         method: 'DELETE'
//       });
      
//       const data = await response.json();
      
//       if (data.status) {
//         // Refresh PDFs for this creation
//         setCreationPDFs(prev => ({
//           ...prev,
//           [creationId]: prev[creationId].filter(pdf => pdf._id !== pdfId)
//         }));
//         alert('PDF deleted successfully');
//       } else {
//         alert('Failed to delete PDF');
//       }
//     } catch (err) {
//       console.error('Error deleting PDF:', err);
//       alert('Error deleting PDF');
//     }
//   };

//   const deleteCreation = async (creationId) => {
//     if (!window.confirm('Are you sure you want to delete this creation? This will also delete all associated PDFs.')) {
//       return;
//     }

//     try {
//       const response = await fetch(`${backendUrl}/creation/remove/${creationId}`, {
//         method: 'DELETE'
//       });
      
//       const data = await response.json();
      
//       if (data.status) {
//         setCreations(prev => prev.filter(creation => creation._id !== creationId));
//         setCreationPDFs(prev => {
//           const newPDFs = { ...prev };
//           delete newPDFs[creationId];
//           return newPDFs;
//         });
//         setExpandedCreations(prev => {
//           const newExpanded = new Set(prev);
//           newExpanded.delete(creationId);
//           return newExpanded;
//         });
//         alert('Creation deleted successfully');
//       } else {
//         alert('Failed to delete creation');
//       }
//     } catch (err) {
//       console.error('Error deleting creation:', err);
//       alert('Error deleting creation');
//     }
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const formatFileSize = (bytes) => {
//     if (!bytes) return 'Unknown';
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(1024));
//     return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-64 px-4">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="px-4 py-6">
//         <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//           <div className="flex">
//             <div className="text-red-800">
//               <h3 className="text-lg font-medium">Error</h3>
//               <p className="mt-1">{error}</p>
//               <button 
//                 onClick={fetchAllCreations}
//                 className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
//               >
//                 Retry
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
//       <div className="mb-6 sm:mb-8">
//         <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Creation Management</h1>
//         <p className="text-sm sm:text-base text-gray-600">Manage your creations and their associated PDF invoices</p>
//       </div>

//       {creations.length === 0 ? (
//         <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 sm:p-8 text-center">
//           <Building className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-4" />
//           <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No Creations Found</h3>
//           <p className="text-sm sm:text-base text-gray-600">Create your first business profile to get started.</p>
//         </div>
//       ) : (
//         <div className="space-y-4 sm:space-y-6">
//           {creations.map((creation) => (
//             <div key={creation._id} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
//               {/* Creation Header */}
//               <div className="p-4 sm:p-6 border-b border-gray-200 bg-gray-50">
//                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                   <div className="flex items-start sm:items-center space-x-2 sm:space-x-4 flex-1">
//                     <button
//                       onClick={() => toggleCreationExpansion(creation._id)}
//                       className="flex items-start sm:items-center space-x-2 text-left hover:bg-gray-100 p-2 rounded-md transition-colors flex-1"
//                     >
//                       {expandedCreations.has(creation._id) ? (
//                         <ChevronDown className="h-5 w-5 text-gray-500 mt-0.5 sm:mt-0 flex-shrink-0" />
//                       ) : (
//                         <ChevronRight className="h-5 w-5 text-gray-500 mt-0.5 sm:mt-0 flex-shrink-0" />
//                       )}
//                       <div className="min-w-0 flex-1">
//                         <h2 className="text-lg sm:text-xl font-semibold text-gray-900 break-words">{creation.name}</h2>
//                         <p className="text-xs sm:text-sm text-gray-600">Click to view PDFs</p>
//                       </div>
//                     </button>
//                   </div>
//                   <button
//                     onClick={() => deleteCreation(creation._id)}
//                     className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-md transition-colors self-start sm:self-center flex-shrink-0"
//                     title="Delete Creation"
//                   >
//                     <Trash2 className="h-5 w-5" />
//                   </button>
//                 </div>

//                 {/* Creation Details */}
//                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
//                   <div className="flex items-start space-x-2">
//                     <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
//                     <div className="min-w-0 flex-1">
//                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Address</p>
//                       <p className="text-sm text-gray-900 break-words">{creation.address}</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start space-x-2">
//                     <Hash className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
//                     <div className="min-w-0 flex-1">
//                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">GST No.</p>
//                       <p className="text-sm text-gray-900 break-all">{creation.gstno}</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start space-x-2">
//                     <CreditCard className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
//                     <div className="min-w-0 flex-1">
//                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">PAN No.</p>
//                       <p className="text-sm text-gray-900 break-all">{creation.panno}</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start space-x-2">
//                     <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
//                     <div className="min-w-0 flex-1">
//                       <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">State</p>
//                       <p className="text-sm text-gray-900 break-words">{creation.state}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* PDF List (Expandable) */}
//               {expandedCreations.has(creation._id) && (
//                 <div className="p-4 sm:p-6">
//                   {loadingPDFs.has(creation._id) ? (
//                     <div className="flex items-center justify-center py-6 sm:py-8">
//                       <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-600"></div>
//                       <span className="ml-3 text-sm sm:text-base text-gray-600">Loading PDFs...</span>
//                     </div>
//                   ) : creationPDFs[creation._id]?.length > 0 ? (
//                     <div>
//                       <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 flex items-center">
//                         <FileText className="h-4 w-4 sm:h-5 sm:w-5 mr-2 flex-shrink-0" />
//                         <span className="break-words">Generated PDFs ({creationPDFs[creation._id].length})</span>
//                       </h3>
//                       <div className="space-y-3 sm:space-y-4">
//                         {creationPDFs[creation._id].map((pdf) => (
//                           <div key={pdf._id} className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
//                             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
//                               <div className="flex-1 min-w-0">
//                                 <div className="flex items-start space-x-3">
//                                   <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-red-600 mt-0.5 sm:mt-0 flex-shrink-0" />
//                                   <div className="min-w-0 flex-1">
//                                     <h4 className="font-medium text-gray-900 text-sm sm:text-base break-words">{pdf.fileName}</h4>
//                                     <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mt-1">
//                                       {pdf.invoiceNumber && (
//                                         <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium inline-block">
//                                           {pdf.invoiceNumber}
//                                         </span>
//                                       )}
//                                       <span className="whitespace-nowrap">{formatFileSize(pdf.fileSize)}</span>
//                                       <span className="flex items-center whitespace-nowrap">
//                                         <Calendar className="h-3 w-3 mr-1 flex-shrink-0" />
//                                         <span className="text-xs sm:text-sm">{formatDate(pdf.createdAt || pdf.generatedAt)}</span>
//                                       </span>
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                               <div className="flex items-center space-x-2 self-start sm:self-center flex-shrink-0">
//                                 <button
//                                   onClick={() => downloadPDF(pdf._id, pdf.fileName)}
//                                   className="bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-1 text-sm"
//                                   title="Download PDF"
//                                 >
//                                   <Download className="h-4 w-4" />
//                                   <span className="hidden xs:inline sm:hidden lg:inline">Download</span>
//                                 </button>
//                                 <button
//                                   onClick={() => deletePDF(pdf._id, creation._id)}
//                                   className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-md transition-colors"
//                                   title="Delete PDF"
//                                 >
//                                   <Trash2 className="h-4 w-4" />
//                                 </button>
//                               </div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="text-center py-6 sm:py-8">
//                       <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-4" />
//                       <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No PDFs Generated</h3>
//                       <p className="text-sm sm:text-base text-gray-600">No invoice PDFs have been generated for this creation yet.</p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default CreationData;




import { backendUrl } from '../App'
import React, { useState, useEffect } from 'react';
import {
  ChevronDown, ChevronRight, Download, Trash2, FileText,
  Building, MapPin, Hash, CreditCard, Calendar, Mail, Send, Eye
} from 'lucide-react';
import { toast } from 'react-toastify';

// ─── Reusable UI pieces ──────────────────────────────────────────────────────

const Spinner = ({ className = 'w-5 h-5', borderColor = 'border-t-current' }) => (
  <div className={`animate-spin rounded-full border-2 border-gray-200 ${borderColor} ${className}`} />
);

const DetailChip = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-2.5 min-w-0">
    <div className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center">
      <Icon className="w-3.5 h-3.5 text-blue-400" />
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400">{label}</p>
      <p className="text-sm font-medium text-gray-700 truncate mt-0.5">{value || 'N/A'}</p>
    </div>
  </div>
);

const btnVariants = {
  green:  'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-100',
  purple: 'bg-violet-600 hover:bg-violet-700 text-white shadow-sm shadow-violet-100',
  blue:   'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-100',
  danger: 'text-red-400 hover:text-white hover:bg-red-500 border border-red-200 hover:border-transparent',
};

const ActionBtn = ({ onClick, disabled, title, variant = 'blue', children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={title}
    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold
      transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed
      ${btnVariants[variant]}`}
  >
    {children}
  </button>
);

// ─── Main Component ──────────────────────────────────────────────────────────

const CreationData = ({ token }) => {
  const [creations, setCreations] = useState([]);
  const [expandedCreations, setExpandedCreations] = useState(new Set());
  const [creationPDFs, setCreationPDFs] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingPDFs, setLoadingPDFs] = useState(new Set());
  const [sendingEmailId, setSendingEmailId] = useState(null);
  const [deletingCreationId, setDeletingCreationId] = useState(null);
  const [deletingPdfId, setDeletingPdfId] = useState(null);
  const [viewingPdfId, setViewingPdfId] = useState(null);

  const authHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { token, Authorization: `Bearer ${token}` } : {}),
  };

  const safeJson = async (response) => {
    const ct = response.headers.get('content-type');
    if (ct?.includes('application/json')) return response.json();
    const text = await response.text();
    throw new Error(`Server error (${response.status}): ${text}`);
  };

  useEffect(() => { fetchAllCreations(); }, []);

  const fetchAllCreations = async () => {
    try {
      setLoading(true); setError(null);
      const response = await fetch(`${backendUrl}/creation/getcr`, { headers: { 'Content-Type': 'application/json' } });
      const data = await safeJson(response);
      if (data.status && data.data) setCreations(data.data);
      else setError(data.message || 'Failed to fetch creations');
    } catch { setError('Error connecting to server'); }
    finally { setLoading(false); }
  };

  const fetchCreationPDFs = async (creationId) => {
    if (creationPDFs[creationId]) return;
    try {
      setLoadingPDFs(prev => new Set([...prev, creationId]));
      const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`, { headers: { 'Content-Type': 'application/json' } });
      const data = await safeJson(response);
      setCreationPDFs(prev => ({ ...prev, [creationId]: data.status && data.data ? data.data : [] }));
    } catch { setCreationPDFs(prev => ({ ...prev, [creationId]: [] })); }
    finally { setLoadingPDFs(prev => { const s = new Set(prev); s.delete(creationId); return s; }); }
  };

  const toggleCreationExpansion = async (creationId) => {
    const next = new Set(expandedCreations);
    if (next.has(creationId)) next.delete(creationId);
    else { next.add(creationId); await fetchCreationPDFs(creationId); }
    setExpandedCreations(next);
  };

  const viewPDF = async (pdfId, fileName) => {
    const newTab = window.open('', '_blank');
    if (!newTab) { toast.error('Popup blocked — allow popups and try again.'); return; }
    newTab.document.write(`<html><head><title>Loading ${fileName}…</title></head>
      <body style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;color:#555;">
        Loading PDF, please wait…</body></html>`);
    setViewingPdfId(pdfId);
    try {
      const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`, {
        headers: { ...(token ? { token, Authorization: `Bearer ${token}` } : {}) },
      });
      if (!response.ok) { newTab.close(); toast.error(`Failed to load PDF (${response.status})`); return; }
      const blobUrl = URL.createObjectURL(await response.blob());
      newTab.location.href = blobUrl;
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch (err) { newTab.close(); toast.error(`Error loading PDF: ${err.message}`); }
    finally { setViewingPdfId(null); }
  };

  const downloadPDF = async (pdfId, fileName) => {
    try {
      const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`);
      if (!response.ok) { toast.error('Failed to download PDF'); return; }
      const url = URL.createObjectURL(await response.blob());
      const a = Object.assign(document.createElement('a'), { href: url, download: fileName, style: 'display:none' });
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('PDF downloaded!');
    } catch { toast.error('Error downloading PDF'); }
  };

  const deletePDF = async (pdfId, creationId) => {
    if (!window.confirm('Delete this PDF?')) return;
    if (!token) { toast.error('Please login again.'); return; }
    setDeletingPdfId(pdfId);
    try {
      const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, { method: 'DELETE', headers: authHeaders });
      if (response.status === 401) { toast.error('Unauthorized — please login again.'); return; }
      const data = await safeJson(response);
      if (!response.ok) throw new Error(data?.message || `Status ${response.status}`);
      if (data.status) {
        setCreationPDFs(prev => ({ ...prev, [creationId]: prev[creationId].filter(p => p._id !== pdfId) }));
        toast.success('PDF deleted!');
      } else toast.error(data.message || 'Failed to delete PDF');
    } catch (err) { toast.error(`Failed to delete: ${err.message}`); }
    finally { setDeletingPdfId(null); }
  };

  const deleteCreation = async (creationId) => {
    if (!window.confirm('Delete this creation and all its PDFs?')) return;
    if (!token) { toast.error('Please login again.'); return; }
    setDeletingCreationId(creationId);
    try {
      const response = await fetch(`${backendUrl}/creation/remove/${creationId}`, { method: 'DELETE', headers: authHeaders });
      if (response.status === 401) { toast.error('Unauthorized — please login again.'); return; }
      const data = await safeJson(response);
      if (!response.ok) throw new Error(data?.message || `Status ${response.status}`);
      if (data.status) {
        setCreations(prev => prev.filter(c => c._id !== creationId));
        setCreationPDFs(prev => { const u = { ...prev }; delete u[creationId]; return u; });
        setExpandedCreations(prev => { const u = new Set(prev); u.delete(creationId); return u; });
        toast.success('Creation deleted!');
      } else toast.error(data.message || 'Failed to delete creation');
    } catch (err) { toast.error(`Failed to delete: ${err.message}`); }
    finally { setDeletingCreationId(null); }
  };

  const sendPdfEmail = async (pdfId) => {
    setSendingEmailId(pdfId);
    try {
      const response = await fetch(`${backendUrl}/pdf/resend-email/${pdfId}`, { method: 'POST', headers: authHeaders });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.status) toast.success(data.message || 'Email sent!');
      else toast.error(data.message || 'Failed to send email');
    } catch { toast.error('Error sending email'); }
    finally { setSendingEmailId(null); }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown';
    const s = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${Math.round(bytes / Math.pow(1024, i) * 100) / 100} ${s[i]}`;
  };

  // ── Loading ──
  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/40 flex items-center justify-center">
      <div className="text-center">
        <Spinner className="w-10 h-10 mx-auto" borderColor="border-t-blue-600" />
        <p className="mt-4 text-sm text-gray-400 font-medium">Loading creations…</p>
      </div>
    </div>
  );

  // ── Error ──
  if (error) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/40 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg border border-red-100 p-8 max-w-sm w-full text-center">
        <div className="w-12 h-12 bg-red-50 border border-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-red-400 text-xl">⚠</span>
        </div>
        <p className="font-bold text-gray-800 mb-1">Something went wrong</p>
        <p className="text-sm text-gray-400 mb-6">{error}</p>
        <button onClick={fetchAllCreations}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200">
          Try Again
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">

        {/* ── Page Header ── */}
        <div className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-500 mb-1.5">Dashboard</p>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Creation Management</h1>
          <p className="text-sm text-gray-400 mt-1">Manage your creations and their associated PDF invoices</p>
        </div>

        {/* ── Empty State ── */}
        {creations.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
            <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Building className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-700 mb-1.5">No Creations Found</h3>
            <p className="text-sm text-gray-400">Create your first business profile to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {creations.map((creation) => {
              const isExpanded = expandedCreations.has(creation._id);
              const isDeleting = deletingCreationId === creation._id;

              return (
                <div key={creation._id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">

                  {/* ── Card header ── */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">

                      {/* Expand toggle */}
                      <button onClick={() => toggleCreationExpansion(creation._id)}
                        className="flex items-center gap-3 text-left group flex-1 min-w-0">
                        <div className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-200
                          ${isExpanded
                            ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200'
                            : 'bg-gray-50 border-gray-200 text-gray-400 group-hover:border-blue-300 group-hover:text-blue-500'}`}>
                          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-lg font-bold text-gray-800 truncate group-hover:text-blue-600 transition-colors duration-200">
                            {creation.name}
                          </h2>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {isExpanded ? 'Click to collapse' : 'Click to view PDFs'}
                          </p>
                        </div>
                      </button>

                      {/* Delete creation */}
                      <button onClick={() => deleteCreation(creation._id)} disabled={isDeleting}
                        className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl border border-red-100
                          text-red-400 hover:text-white hover:bg-red-500 hover:border-red-500
                          transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                        title="Delete Creation">
                        {isDeleting
                          ? <Spinner className="w-4 h-4" borderColor="border-t-red-500" />
                          : <Trash2 className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Detail chips */}
                    <div className="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                      <DetailChip icon={MapPin}     label="Address" value={creation.address} />
                      <DetailChip icon={Mail}       label="Email"   value={creation.email || 'Not provided'} />
                      <DetailChip icon={Hash}       label="GST No"  value={creation.gstno} />
                      <DetailChip icon={CreditCard} label="PAN No"  value={creation.panno} />
                      <DetailChip icon={MapPin}     label="State"   value={creation.state} />
                    </div>
                  </div>

                  {/* ── PDF tray ── */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 bg-gray-50/60 p-5 sm:p-6">

                      {loadingPDFs.has(creation._id) ? (
                        <div className="flex items-center justify-center py-10 gap-3">
                          <Spinner className="w-5 h-5" borderColor="border-t-blue-500" />
                          <span className="text-sm text-gray-400 font-medium">Loading PDFs…</span>
                        </div>

                      ) : creationPDFs[creation._id]?.length > 0 ? (
                        <>
                          <div className="flex items-center gap-2 mb-4">
                            <FileText className="w-4 h-4 text-gray-400" />
                            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-400">Generated PDFs</h3>
                            <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                              {creationPDFs[creation._id].length}
                            </span>
                          </div>

                          <div className="space-y-3">
                            {creationPDFs[creation._id].map((pdf) => (
                              <div key={pdf._id}
                                className="bg-white rounded-xl border border-gray-100 shadow-sm p-4
                                  flex items-center justify-between gap-4 flex-wrap">

                                {/* PDF info */}
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                  <div className="flex-shrink-0 w-10 h-10 bg-red-50 border border-red-100 rounded-xl flex items-center justify-center">
                                    <FileText className="w-5 h-5 text-red-500" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-sm font-semibold text-gray-800 truncate">{pdf.fileName}</p>
                                    <div className="flex flex-wrap items-center gap-2 mt-1">
                                      {pdf.invoiceNumber && (
                                        <span className="text-[10px] font-bold tracking-wide bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-full">
                                          {pdf.invoiceNumber}
                                        </span>
                                      )}
                                      <span className="text-xs text-gray-400">{formatFileSize(pdf.fileSize)}</span>
                                      <span className="flex items-center gap-1 text-xs text-gray-400">
                                        <Calendar className="w-3 h-3" />
                                        {formatDate(pdf.createdAt || pdf.generatedAt)}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* Action buttons */}
                                <div className="flex items-center flex-wrap gap-2">

                                  <ActionBtn
                                    onClick={() => sendPdfEmail(pdf._id)}
                                    disabled={!creation.email || sendingEmailId === pdf._id}
                                    title={creation.email ? 'Email PDF to customer' : 'No email on this creation'}
                                    variant="green"
                                  >
                                    {sendingEmailId === pdf._id
                                      ? <><Spinner className="w-3.5 h-3.5" borderColor="border-t-white" /><span className="hidden sm:inline">Sending…</span></>
                                      : <><Send className="w-3.5 h-3.5" /><span className="hidden sm:inline">Send Email</span></>}
                                  </ActionBtn>

                                  <ActionBtn
                                    onClick={() => viewPDF(pdf._id, pdf.fileName)}
                                    disabled={viewingPdfId === pdf._id}
                                    title="View PDF in new tab"
                                    variant="purple"
                                  >
                                    {viewingPdfId === pdf._id
                                      ? <><Spinner className="w-3.5 h-3.5" borderColor="border-t-white" /><span className="hidden sm:inline">Opening…</span></>
                                      : <><Eye className="w-3.5 h-3.5" /><span className="hidden sm:inline">View PDF</span></>}
                                  </ActionBtn>

                                  <ActionBtn onClick={() => downloadPDF(pdf._id, pdf.fileName)} title="Download PDF" variant="blue">
                                    <Download className="w-3.5 h-3.5" />
                                    <span className="hidden sm:inline">Download</span>
                                  </ActionBtn>

                                  <ActionBtn
                                    onClick={() => deletePDF(pdf._id, creation._id)}
                                    disabled={deletingPdfId === pdf._id}
                                    title="Delete PDF"
                                    variant="danger"
                                  >
                                    {deletingPdfId === pdf._id
                                      ? <Spinner className="w-3.5 h-3.5" borderColor="border-t-red-500" />
                                      : <Trash2 className="w-3.5 h-3.5" />}
                                  </ActionBtn>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>

                      ) : (
                        <div className="text-center py-10">
                          <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <FileText className="w-6 h-6 text-gray-300" />
                          </div>
                          <p className="text-sm font-semibold text-gray-600 mb-1">No PDFs Generated</p>
                          <p className="text-xs text-gray-400">No invoice PDFs have been generated for this creation yet.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreationData;