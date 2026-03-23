
// // // // // -------------------------------------------------------------------------------------------

// // // // import React, { useState, useEffect } from 'react';
// // // // import { useLocation } from 'react-router-dom';
// // // // import { toast } from 'react-toastify';
// // // // import { backendUrl } from '../App';

// // // // // Currency formatting function
// // // // const formatCurrency = (amount) => {
// // // //   return `Rs. ${parseFloat(amount).toFixed(2)}`;
// // // // };

// // // // // Main CreateBilling Component
// // // // const CreateBilling = ({ token }) => {
// // // //   const location = useLocation();
// // // //   const { creationId, creationName } = location.state || {};

// // // //   const [creationData, setCreationData] = useState(null);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState(null);
// // // //   const [invoiceData, setInvoiceData] = useState({
// // // //     invoiceNumber: ``,
// // // //   });

// // // //   // Current session items (for current billing)
// // // //   const [currentSessionItems, setCurrentSessionItems] = useState([]);
// // // //   // All historical items (for display/reference)
// // // //   const [allHistoricalItems, setAllHistoricalItems] = useState([]);
// // // //   const [savedPDFs, setSavedPDFs] = useState([]);
// // // //   const [pdfLoading, setPdfLoading] = useState(false);
// // // //   const [showHistoricalItems, setShowHistoricalItems] = useState(false);

// // // //   // Manual discount state
// // // //   const [discountPercentage, setDiscountPercentage] = useState(5); // Default 5%

// // // //   const [newItem, setNewItem] = useState({
// // // //     description: '',
// // // //     quantity: '',
// // // //     rate: '',
// // // //   });

// // // //   // Function to generate next invoice number based on existing PDFs
// // // //   const generateNextInvoiceNumber = (pdfCount) => {
// // // //     const nextNumber = pdfCount + 1;
// // // //     return `BILL NO.${nextNumber}`;
// // // //   };

// // // //   // Fetch creation data from API
// // // //   useEffect(() => {
// // // //     const fetchCreationData = async () => {
// // // //       if (!creationId) {
// // // //         setError('Creation ID is required');
// // // //         setLoading(false);
// // // //         return;
// // // //       }

// // // //       try {
// // // //         setLoading(true);
// // // //         setError(null);

// // // //         const response = await fetch(`${backendUrl}/creation/singleCr/${creationId}`, {
// // // //           method: 'GET',
// // // //           headers: {
// // // //             'Content-Type': 'application/json',
// // // //             ...(token && { 'Authorization': `Bearer ${token}` })
// // // //           }
// // // //         });

// // // //         if (!response.ok) {
// // // //           throw new Error(`HTTP error! status: ${response.status}`);
// // // //         }

// // // //         const data = await response.json();

// // // //         if (data.status && data.creationdata) {
// // // //           setCreationData(data.creationdata);
// // // //           // Fetch historical items for reference
// // // //           await fetchHistoricalItems(creationId);
// // // //           // Fetch saved PDFs and set invoice number based on count
// // // //           await fetchSavedPDFs(creationId);
// // // //         } else {
// // // //           throw new Error(data.message || 'Failed to fetch creation data');
// // // //         }
// // // //       } catch (error) {
// // // //         console.error('Error fetching creation data:', error);
// // // //         setError(error.message || 'Failed to fetch creation data');
// // // //         toast.error(`Failed to fetch creation data: ${error.message}`);
// // // //       } finally {
// // // //         setLoading(false);
// // // //       }
// // // //     };

// // // //     fetchCreationData();
// // // //   }, [creationId, token]);

// // // //   // Fetch historical items for reference only
// // // //   const fetchHistoricalItems = async (creationId) => {
// // // //     try {
// // // //       const response = await fetch(`${backendUrl}/items/creation/${creationId}`, {
// // // //         method: 'GET',
// // // //         headers: {
// // // //           'Content-Type': 'application/json',
// // // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // // //         }
// // // //       });

// // // //       if (response.ok) {
// // // //         const data = await response.json();
// // // //         if (data.status && data.data) {
// // // //           const formattedItems = data.data.map(item => ({
// // // //             id: item._id,
// // // //             _id: item._id,
// // // //             description: item.itemName,
// // // //             quantity: item.quantity,
// // // //             rate: item.rate,
// // // //             createdAt: item.createdAt
// // // //           }));
// // // //           setAllHistoricalItems(formattedItems);
// // // //         }
// // // //       }
// // // //     } catch (error) {
// // // //       console.error('Error fetching historical items:', error);
// // // //     }
// // // //   };

// // // //   // Fetch saved PDFs for the creation and set invoice number
// // // //   const fetchSavedPDFs = async (creationId) => {
// // // //     try {
// // // //       const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`, {
// // // //         method: 'GET',
// // // //         headers: {
// // // //           'Content-Type': 'application/json',
// // // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // // //         }
// // // //       });

// // // //       if (response.ok) {
// // // //         const data = await response.json();
// // // //         if (data.status && data.data) {
// // // //           setSavedPDFs(data.data);
// // // //           // Auto-generate next invoice number based on PDF count
// // // //           const nextInvoiceNumber = generateNextInvoiceNumber(data.data.length);
// // // //           setInvoiceData(prev => ({
// // // //             ...prev,
// // // //             invoiceNumber: nextInvoiceNumber
// // // //           }));
// // // //         } else {
// // // //           // If no PDFs exist, start with BILL NO.1
// // // //           const nextInvoiceNumber = generateNextInvoiceNumber(0);
// // // //           setInvoiceData(prev => ({
// // // //             ...prev,
// // // //             invoiceNumber: nextInvoiceNumber
// // // //           }));
// // // //         }
// // // //       }
// // // //     } catch (error) {
// // // //       console.error('Error fetching saved PDFs:', error);
// // // //       // If error occurs, still set a default invoice number
// // // //       const nextInvoiceNumber = generateNextInvoiceNumber(0);
// // // //       setInvoiceData(prev => ({
// // // //         ...prev,
// // // //         invoiceNumber: nextInvoiceNumber
// // // //       }));
// // // //     }
// // // //   };

// // // //   // Add item to current session only
// // // //   const addItem = async (generatePDF = false) => {
// // // //     // Validate all fields
// // // //     const description = newItem.description?.trim();
// // // //     const quantity = parseFloat(newItem.quantity);
// // // //     const rate = parseFloat(newItem.rate);

// // // //     if (!description) {
// // // //       toast.error('Please enter item description');
// // // //       return;
// // // //     }
// // // //     if (!newItem.quantity || quantity <= 0) {
// // // //       toast.error('Please enter a valid quantity greater than 0');
// // // //       return;
// // // //     }
// // // //     if (!newItem.rate || rate <= 0) {
// // // //       toast.error('Please enter a valid rate greater than 0');
// // // //       return;
// // // //     }

// // // //     try {
// // // //       setPdfLoading(generatePDF);

// // // //       if (generatePDF) {
// // // //         // For PDF generation, send current session items to backend
// // // //         const response = await fetch(`${backendUrl}/items/addWithCurrentSessionPdf`, {
// // // //           method: 'POST',
// // // //           headers: {
// // // //             'Content-Type': 'application/json',
// // // //             ...(token && { 'Authorization': `Bearer ${token}` })
// // // //           },
// // // //           body: JSON.stringify({
// // // //             creationId: creationId,
// // // //             itemName: description,
// // // //             quantity: quantity,
// // // //             rate: rate,
// // // //             currentSessionItems: currentSessionItems,
// // // //             invoiceNumber: invoiceData.invoiceNumber,
// // // //             discountPercentage: discountPercentage // Include discount percentage
// // // //           })
// // // //         });

// // // //         if (!response.ok) {
// // // //           throw new Error(`HTTP error! status: ${response.status}`);
// // // //         }

// // // //         const data = await response.json();

// // // //         if (data.status) {
// // // //           // Add item to current session
// // // //           const itemToAdd = {
// // // //             id: Date.now(), // Temporary ID for new session items
// // // //             description: description,
// // // //             quantity: quantity,
// // // //             rate: rate,
// // // //             isCurrentSession: true
// // // //           };

// // // //           setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
// // // //           setNewItem({
// // // //             description: '',
// // // //             quantity: '',
// // // //             rate: '',
// // // //           });

// // // //           if (data.pdfGenerated) {
// // // //             toast.success('Item added and PDF generated successfully!');
// // // //             await fetchSavedPDFs(creationId); // This will also update the invoice number
// // // //           } else if (data.pdfError) {
// // // //             toast.warning(`Item added but PDF generation failed: ${data.pdfError}`);
// // // //           } else {
// // // //             toast.success('Item added successfully!');
// // // //           }
// // // //         } else {
// // // //           throw new Error(data.message || 'Failed to add item');
// // // //         }
// // // //       } else {
// // // //         // Just add to current session without backend call
// // // //         const itemToAdd = {
// // // //           id: Date.now(), // Temporary ID for new session items
// // // //           description: description,
// // // //           quantity: quantity,
// // // //           rate: rate,
// // // //           isCurrentSession: true
// // // //         };

// // // //         setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
// // // //         setNewItem({
// // // //           description: '',
// // // //           quantity: '',
// // // //           rate: '',
// // // //         });
// // // //         toast.success('Item added to current session!');
// // // //       }
// // // //     } catch (error) {
// // // //       console.error('Error adding item:', error);
// // // //       toast.error(`Failed to add item: ${error.message}`);
// // // //     } finally {
// // // //       setPdfLoading(false);
// // // //     }
// // // //   };

// // // //   // Remove item from current session
// // // //   const removeItem = (itemId, index) => {
// // // //     setCurrentSessionItems(prevItems => prevItems.filter((_, i) => i !== index));
// // // //     toast.success('Item removed from current session!');
// // // //   };

// // // //   // Generate PDF for current session items only
// // // //   const generatePDFForCurrentSession = async () => {
// // // //     if (!currentSessionItems || currentSessionItems.length === 0) {
// // // //       toast.error('Please add at least one item to current session before generating PDF');
// // // //       return;
// // // //     }

// // // //     try {
// // // //       setPdfLoading(true);

// // // //       const response = await fetch(`${backendUrl}/pdf/generateCurrentSession`, {
// // // //         method: 'POST',
// // // //         headers: {
// // // //           'Content-Type': 'application/json',
// // // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // // //         },
// // // //         body: JSON.stringify({
// // // //           creationId: creationId,
// // // //           invoiceNumber: invoiceData.invoiceNumber,
// // // //           currentSessionItems: currentSessionItems,
// // // //           discountPercentage: discountPercentage // Include discount percentage
// // // //         })
// // // //       });

// // // //       if (!response.ok) {
// // // //         throw new Error(`HTTP error! status: ${response.status}`);
// // // //       }

// // // //       // Get the PDF as blob
// // // //       const blob = await response.blob();

// // // //       // Create download link
// // // //       const url = window.URL.createObjectURL(blob);
// // // //       const link = document.createElement('a');
// // // //       link.href = url;
// // // //       link.download = `invoice-${creationData.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
// // // //       document.body.appendChild(link);
// // // //       link.click();
// // // //       document.body.removeChild(link);
// // // //       window.URL.revokeObjectURL(url);

// // // //       toast.success('PDF generated and downloaded successfully!');

// // // //       // Clear current session items after successful PDF generation
// // // //       setCurrentSessionItems([]);

// // // //       // Refresh saved PDFs list and update invoice number
// // // //       await fetchSavedPDFs(creationId);

// // // //     } catch (error) {
// // // //       console.error('Error generating PDF:', error);
// // // //       toast.error(`Failed to generate PDF: ${error.message}`);
// // // //     } finally {
// // // //       setPdfLoading(false);
// // // //     }
// // // //   };

// // // //   // Download saved PDF
// // // //   const downloadSavedPDF = async (pdfId, fileName) => {
// // // //     try {
// // // //       const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`, {
// // // //         method: 'GET',
// // // //         headers: {
// // // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // // //         }
// // // //       });

// // // //       if (!response.ok) {
// // // //         throw new Error(`HTTP error! status: ${response.status}`);
// // // //       }

// // // //       const blob = await response.blob();
// // // //       const url = window.URL.createObjectURL(blob);
// // // //       const link = document.createElement('a');
// // // //       link.href = url;
// // // //       link.download = fileName;
// // // //       document.body.appendChild(link);
// // // //       link.click();
// // // //       document.body.removeChild(link);
// // // //       window.URL.revokeObjectURL(url);

// // // //       toast.success('PDF downloaded successfully!');
// // // //     } catch (error) {
// // // //       console.error('Error downloading PDF:', error);
// // // //       toast.error(`Failed to download PDF: ${error.message}`);
// // // //     }
// // // //   };

// // // //   // Delete saved PDF
// // // //   const deleteSavedPDF = async (pdfId) => {
// // // //     if (!window.confirm('Are you sure you want to delete this PDF?')) {
// // // //       return;
// // // //     }

// // // //     try {
// // // //       const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, {
// // // //         method: 'DELETE',
// // // //         headers: {
// // // //           'Content-Type': 'application/json',
// // // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // // //         }
// // // //       });

// // // //       if (!response.ok) {
// // // //         throw new Error(`HTTP error! status: ${response.status}`);
// // // //       }

// // // //       const data = await response.json();

// // // //       if (data.status) {
// // // //         setSavedPDFs(prevPDFs => prevPDFs.filter(pdf => pdf._id !== pdfId));
// // // //         toast.success('PDF deleted successfully!');

// // // //         // Update invoice number after deletion
// // // //         const updatedPDFs = savedPDFs.filter(pdf => pdf._id !== pdfId);
// // // //         const nextInvoiceNumber = generateNextInvoiceNumber(updatedPDFs.length);
// // // //         setInvoiceData(prev => ({
// // // //           ...prev,
// // // //           invoiceNumber: nextInvoiceNumber
// // // //         }));
// // // //       } else {
// // // //         throw new Error(data.message || 'Failed to delete PDF');
// // // //       }
// // // //     } catch (error) {
// // // //       console.error('Error deleting PDF:', error);
// // // //       toast.error(`Failed to delete PDF: ${error.message}`);
// // // //     }
// // // //   };

// // // //   // Handle discount percentage change
// // // //   const handleDiscountChange = (e) => {
// // // //     const value = e.target.value;

// // // //     // Allow empty string for clearing the field
// // // //     if (value === '') {
// // // //       setDiscountPercentage(0);
// // // //       return;
// // // //     }

// // // //     // Convert to number and validate
// // // //     const numValue = parseFloat(value);
// // // //     if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
// // // //       setDiscountPercentage(numValue);
// // // //     }
// // // //   };

// // // //   // Calculate totals for current session only
// // // //   const calculateCurrentSessionTotals = () => {
// // // //     if (!currentSessionItems || currentSessionItems.length === 0) {
// // // //       return {
// // // //         subtotal: 0,
// // // //         discount: 0,
// // // //         discountedAmount: 0,
// // // //         tax: 0,
// // // //         total: 0
// // // //       };
// // // //     }

// // // //     const subtotal = currentSessionItems.reduce((sum, item) => {
// // // //       const quantity = parseFloat(item.quantity) || 0;
// // // //       const rate = parseFloat(item.rate) || 0;
// // // //       return sum + (quantity * rate);
// // // //     }, 0);

// // // //     const discount = subtotal * (discountPercentage / 100); // Use manual discount percentage
// // // //     const discountedAmount = subtotal - discount;
// // // //     const tax = discountedAmount * 0.05; // 5% GST on discounted amount
// // // //     const total = discountedAmount + tax;

// // // //     return {
// // // //       subtotal,
// // // //       discount,
// // // //       discountedAmount,
// // // //       tax,
// // // //       total
// // // //     };
// // // //   };

// // // //   const currentSessionTotals = calculateCurrentSessionTotals();

// // // //   // Loading state
// // // //   if (loading) {
// // // //     return (
// // // //       <div className="p-6">
// // // //         <div className="text-center">
// // // //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
// // // //           <p className="text-lg text-gray-600">Loading creation data...</p>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   // Error state
// // // //   if (error) {
// // // //     return (
// // // //       <div className="p-6">
// // // //         <div className="text-center">
// // // //           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
// // // //             <strong className="font-bold">Error: </strong>
// // // //             <span className="block sm:inline">{error}</span>
// // // //           </div>
// // // //           <button 
// // // //             onClick={() => window.location.reload()} 
// // // //             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
// // // //           >
// // // //             Retry
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   // No data state
// // // //   if (!creationData) {
// // // //     return (
// // // //       <div className="p-6">
// // // //         <div className="text-center">
// // // //           <p className="text-lg text-gray-600">No creation data found</p>
// // // //         </div>
// // // //       </div>
// // // //     );
// // // //   }
// // // //   return (
// // // //     <div className="p-6 max-w-6xl mx-auto">
// // // //       <div className="bg-white rounded-lg shadow-lg p-6">
// // // //         <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
// // // //           Create Bill for {creationData.name}
// // // //         </h1>

// // // //         {/* Invoice Information */}
// // // //         <div className="mb-6 p-4 bg-gray-50 rounded-lg">
// // // //           <h2 className="text-lg font-semibold mb-3">Invoice Information</h2>
// // // //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// // // //             <div>
// // // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // // //                 Invoice Number
// // // //               </label>
// // // //               <input
// // // //                 type="text"
// // // //                 value={invoiceData.invoiceNumber}
// // // //                 onChange={(e) => setInvoiceData({...invoiceData, invoiceNumber: e.target.value})}
// // // //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // // //                 placeholder="Auto-generated based on existing PDFs"
// // // //               />
// // // //               <p className="text-xs text-gray-500 mt-1">
// // // //                 Total PDFs: {savedPDFs.length} | Next: {savedPDFs.length + 1}
// // // //               </p>
// // // //             </div>
// // // //             <div>
// // // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // // //                 Discount Percentage (%)
// // // //               </label>
// // // //               <input
// // // //                 type="number"
// // // //                 min="0"
// // // //                 max="100"
// // // //                 step="0.1"
// // // //                 value={discountPercentage}
// // // //                 onChange={handleDiscountChange}
// // // //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // // //                 placeholder="5.0"
// // // //               />
// // // //             </div>
// // // //             <div className="flex items-center">
// // // //               <div className="text-sm text-gray-600">
// // // //                 <p>Current discount: <strong>{discountPercentage}%</strong></p>
// // // //                 <p className="text-xs">Range: 0% - 100%</p>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* Creation Details */}
// // // //         <div className="mb-6 p-4 bg-blue-50 rounded-lg">
// // // //           <h2 className="text-lg font-semibold mb-3">Creation Details</h2>
// // // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // // //             <div>
// // // //               <p><strong>Name:</strong> {creationData.name}</p>
// // // //               <p><strong>Address:</strong> {creationData.address}</p>
// // // //             </div>
// // // //             <div>
// // // //               <p><strong>GST No:</strong> {creationData.gstno}</p>
// // // //               <p><strong>PAN No:</strong> {creationData.panno}</p>
// // // //               <p><strong>State:</strong> {creationData.state}</p>
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* Add New Item */}
// // // //         <div className="mb-6 p-4 bg-green-50 rounded-lg">
// // // //           <h2 className="text-lg font-semibold mb-3">Add Item to Current Bill</h2>
// // // //           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// // // //             <div>
// // // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // // //                 Description
// // // //               </label>
// // // //               <input
// // // //                 type="text"
// // // //                 value={newItem.description}
// // // //                 onChange={(e) => setNewItem({...newItem, description: e.target.value})}
// // // //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // // //                 placeholder="Item description"
// // // //               />
// // // //             </div>
// // // //             <div>
// // // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // // //                 Quantity
// // // //               </label>
// // // //               <input
// // // //                 type="number"
// // // //                 min="0"
// // // //                 step="1"
// // // //                 value={newItem.quantity}
// // // //                 onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
// // // //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // // //                 placeholder="0"
// // // //               />
// // // //             </div>
// // // //             <div>
// // // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // // //                 Rate
// // // //               </label>
// // // //               <input
// // // //                 type="number"
// // // //                 min="0"
// // // //                 step="0.01"
// // // //                 value={newItem.rate}
// // // //                 onChange={(e) => setNewItem({...newItem, rate: e.target.value})}
// // // //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // // //                 placeholder="0.00"
// // // //               />
// // // //             </div>
// // // //             <div className="flex flex-col gap-2">
// // // //               <button
// // // //                 onClick={() => addItem(false)}
// // // //                 disabled={pdfLoading}
// // // //                 className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200"
// // // //               >
// // // //                 Add to Current Bill
// // // //               </button>
// // // //               <button
// // // //                 onClick={() => addItem(true)}
// // // //                 disabled={pdfLoading}
// // // //                 className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200 text-sm"
// // // //               >
// // // //                 {pdfLoading ? 'Processing...' : 'Add & Generate PDF'}
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* Current Session Items */}
// // // //         <div className="mb-6">
// // // //           <h2 className="text-lg font-semibold mb-3 text-green-700">Current Bill Items</h2>
// // // //           <div className="overflow-x-auto">
// // // //             <table className="min-w-full bg-white border border-gray-300">
// // // //               <thead className="bg-green-50">
// // // //                 <tr>
// // // //                   <th className="px-4 py-2 border-b text-left">Description</th>
// // // //                   <th className="px-4 py-2 border-b text-center">Quantity</th>
// // // //                   <th className="px-4 py-2 border-b text-center">Rate</th>
// // // //                   <th className="px-4 py-2 border-b text-right">Amount</th>
// // // //                   <th className="px-4 py-2 border-b text-center">Action</th>
// // // //                 </tr>
// // // //               </thead>
// // // //               <tbody>
// // // //                 {currentSessionItems.length > 0 ? (
// // // //                   currentSessionItems.map((item, index) => (
// // // //                     <tr key={item.id || index} className="hover:bg-gray-50">
// // // //                       <td className="px-4 py-2 border-b">{item.description || ''}</td>
// // // //                       <td className="px-4 py-2 border-b text-center">{parseFloat(item.quantity || 0).toFixed(2)}</td>
// // // //                       <td className="px-4 py-2 border-b text-center">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
// // // //                       <td className="px-4 py-2 border-b text-right">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
// // // //                       <td className="px-4 py-2 border-b text-center">
// // // //                         <button
// // // //                           onClick={() => removeItem(item.id, index)}
// // // //                           className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm transition duration-200"
// // // //                         >
// // // //                           Remove
// // // //                         </button>
// // // //                       </td>
// // // //                     </tr>
// // // //                   ))
// // // //                 ) : (
// // // //                   <tr>
// // // //                     <td colSpan="5" className="px-4 py-8 text-center text-gray-500 italic">
// // // //                       No items in current bill. Use the form above to add items to this invoice.
// // // //                     </td>
// // // //                   </tr>
// // // //                 )}
// // // //               </tbody>
// // // //             </table>
// // // //           </div>
// // // //         </div>

// // // //         {/* Current Session Totals Summary */}
// // // //         {currentSessionItems.length > 0 && (
// // // //           <div className="mb-6 p-4 bg-green-50 rounded-lg">
// // // //             <h2 className="text-lg font-semibold mb-3">Current Bill Summary</h2>
// // // //             <div className="space-y-2">
// // // //               <div className="flex justify-between">
// // // //                 <span>Subtotal:</span>
// // // //                 <span>Rs. {currentSessionTotals.subtotal.toFixed(2)}</span>
// // // //               </div>
// // // //               <div className="flex justify-between text-red-600">
// // // //                 <span>Discount ({discountPercentage}%):</span>
// // // //                 <span>- Rs. {currentSessionTotals.discount.toFixed(2)}</span>
// // // //               </div>
// // // //               <div className="flex justify-between">
// // // //                 <span>Amount after Discount:</span>
// // // //                 <span>Rs. {currentSessionTotals.discountedAmount.toFixed(2)}</span>
// // // //               </div>
// // // //               <div className="flex justify-between">
// // // //                 <span>GST (5%):</span>
// // // //                 <span>Rs. {currentSessionTotals.tax.toFixed(2)}</span>
// // // //               </div>
// // // //               <div className="flex justify-between text-lg font-bold border-t pt-2">
// // // //                 <span>Total Amount:</span>
// // // //                 <span>Rs. {currentSessionTotals.total.toFixed(2)}</span>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         )}

// // // //         {/* Generate PDF Button */}
// // // //         <div className="text-center mb-6">
// // // //           {currentSessionItems.length > 0 ? (
// // // //             <button
// // // //               onClick={generatePDFForCurrentSession}
// // // //               disabled={pdfLoading}
// // // //               className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition duration-200"
// // // //             >
// // // //               {pdfLoading ? 'Generating PDF...' : 'Generate & Download Current Bill PDF'}
// // // //             </button>
// // // //           ) : (
// // // //             <button
// // // //               disabled
// // // //               className="bg-gray-400 text-gray-200 cursor-not-allowed px-8 py-3 rounded-lg font-semibold"
// // // //             >
// // // //               Add items to current bill to generate PDF
// // // //             </button>
// // // //           )}
// // // //           {currentSessionItems.length === 0 && (
// // // //             <p className="text-sm text-gray-500 mt-2">
// // // //               Please add at least one item to current bill before generating the PDF
// // // //             </p>
// // // //           )}
// // // //         </div>

// // // //         {/* Historical Items Toggle */}
// // // //         {allHistoricalItems.length > 0 && (
// // // //           <div className="mb-6">
// // // //             <button
// // // //               onClick={() => setShowHistoricalItems(!showHistoricalItems)}
// // // //               className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition duration-200"
// // // //             >
// // // //               {showHistoricalItems ? 'Hide' : 'Show'} Historical Items ({allHistoricalItems.length})
// // // //             </button>

// // // //             {showHistoricalItems && (
// // // //               <div className="mt-4 p-4 bg-gray-50 rounded-lg">
// // // //                 <h3 className="text-md font-semibold mb-3 text-gray-700">Historical Items (Reference Only)</h3>
// // // //                 <div className="overflow-x-auto">
// // // //                   <table className="min-w-full bg-white border border-gray-300">
// // // //                     <thead className="bg-gray-100">
// // // //                       <tr>
// // // //                         <th className="px-4 py-2 border-b text-left">Description</th>
// // // //                         <th className="px-4 py-2 border-b text-center">Quantity</th>
// // // //                         <th className="px-4 py-2 border-b text-center">Rate</th>
// // // //                         <th className="px-4 py-2 border-b text-right">Amount</th>
// // // //                         <th className="px-4 py-2 border-b text-center">Date Added</th>
// // // //                       </tr>
// // // //                     </thead>
// // // //                     <tbody>
// // // //                       {allHistoricalItems.map((item, index) => (
// // // //                         <tr key={item.id || index} className="hover:bg-gray-50">
// // // //                           <td className="px-4 py-2 border-b">{item.description || ''}</td>
// // // //                           <td className="px-4 py-2 border-b text-center">{parseFloat(item.quantity || 0).toFixed(2)}</td>
// // // //                           <td className="px-4 py-2 border-b text-center">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
// // // //                           <td className="px-4 py-2 border-b text-right">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
// // // //                           <td className="px-4 py-2 border-b text-center text-sm text-gray-500">
// // // //                             {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
// // // //                           </td>
// // // //                         </tr>
// // // //                       ))}
// // // //                     </tbody>
// // // //                   </table>
// // // //                 </div>
// // // //                 <p className="text-sm text-gray-500 mt-2 italic">
// // // //                   * These are historical items from previous bills and are not included in the current bill
// // // //                 </p>
// // // //               </div>
// // // //             )}
// // // //           </div>
// // // //         )}

// // // //         {/* Saved PDFs Section */}
// // // //         {savedPDFs.length > 0 && (
// // // //           <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
// // // //             <h2 className="text-lg font-semibold mb-3">Saved PDFs</h2>
// // // //             <div className="space-y-2">
// // // //               {savedPDFs.map((pdf) => (
// // // //                 <div key={pdf._id} className="flex items-center justify-between p-3 bg-white rounded border">
// // // //                   <div>
// // // //                     <p className="font-medium">{pdf.fileName}</p>
// // // //                     <p className="text-sm text-gray-500">
// // // //                       Size: {(pdf.fileSize / 1024).toFixed(2)} KB | 
// // // //                       Created: {new Date(pdf.createdAt).toLocaleDateString()}
// // // //                     </p>
// // // //                   </div>
// // // //                   <div className="flex gap-2">
// // // //                     <button
// // // //                       onClick={() => downloadSavedPDF(pdf._id, pdf.fileName)}
// // // //                       className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition duration-200"
// // // //                     >
// // // //                       Download
// // // //                     </button>
// // // //                     <button
// // // //                       onClick={() => deleteSavedPDF(pdf._id)}
// // // //                       className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition duration-200"
// // // //                     >
// // // //                       Delete
// // // //                     </button>
// // // //                   </div>
// // // //                 </div>
// // // //               ))}
// // // //             </div>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );



// // // //   };

// // // //   export default CreateBilling;




// // // // -------------------------------------------------------------------------------------------

// // // import React, { useState, useEffect } from 'react';
// // // import { useLocation } from 'react-router-dom';
// // // import { toast } from 'react-toastify';
// // // import { backendUrl } from '../App';

// // // // Currency formatting function
// // // const formatCurrency = (amount) => {
// // //   return `Rs. ${parseFloat(amount).toFixed(2)}`;
// // // };

// // // // Main CreateBilling Component
// // // const CreateBilling = ({ token }) => {
// // //   const location = useLocation();
// // //   const { creationId, creationName } = location.state || {};

// // //   const [creationData, setCreationData] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);
// // //   const [invoiceData, setInvoiceData] = useState({
// // //     invoiceNumber: ``,
// // //   });

// // //   // Current session items (for current billing)
// // //   const [currentSessionItems, setCurrentSessionItems] = useState([]);
// // //   // All historical items (for display/reference)
// // //   const [allHistoricalItems, setAllHistoricalItems] = useState([]);
// // //   const [savedPDFs, setSavedPDFs] = useState([]);
// // //   const [pdfLoading, setPdfLoading] = useState(false);
// // //   const [showHistoricalItems, setShowHistoricalItems] = useState(false);

// // //   // Manual discount state
// // //   const [discountPercentage, setDiscountPercentage] = useState(5); // Default 5%

// // //   const [newItem, setNewItem] = useState({
// // //     description: '',
// // //     quantity: '',
// // //     rate: '',
// // //   });

// // //   // Function to generate next invoice number based on existing PDFs
// // //   const generateNextInvoiceNumber = (pdfCount) => {
// // //     const nextNumber = pdfCount + 1;
// // //     return `BILL NO.${nextNumber}`;
// // //   };

// // //   // Fetch creation data from API
// // //   useEffect(() => {
// // //     const fetchCreationData = async () => {
// // //       if (!creationId) {
// // //         setError('Creation ID is required');
// // //         setLoading(false);
// // //         return;
// // //       }

// // //       try {
// // //         setLoading(true);
// // //         setError(null);

// // //         const response = await fetch(`${backendUrl}/creation/singleCr/${creationId}`, {
// // //           method: 'GET',
// // //           headers: {
// // //             'Content-Type': 'application/json',
// // //             ...(token && { 'Authorization': `Bearer ${token}` })
// // //           }
// // //         });

// // //         if (!response.ok) {
// // //           throw new Error(`HTTP error! status: ${response.status}`);
// // //         }

// // //         const data = await response.json();

// // //         if (data.status && data.creationdata) {
// // //           setCreationData(data.creationdata);
// // //           // Fetch historical items for reference
// // //           await fetchHistoricalItems(creationId);
// // //           // Fetch saved PDFs and set invoice number based on count
// // //           await fetchSavedPDFs(creationId);
// // //         } else {
// // //           throw new Error(data.message || 'Failed to fetch creation data');
// // //         }
// // //       } catch (error) {
// // //         console.error('Error fetching creation data:', error);
// // //         setError(error.message || 'Failed to fetch creation data');
// // //         toast.error(`Failed to fetch creation data: ${error.message}`);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchCreationData();
// // //   }, [creationId, token]);

// // //   // Fetch historical items for reference only
// // //   const fetchHistoricalItems = async (creationId) => {
// // //     try {
// // //       const response = await fetch(`${backendUrl}/items/creation/${creationId}`, {
// // //         method: 'GET',
// // //         headers: {
// // //           'Content-Type': 'application/json',
// // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // //         }
// // //       });

// // //       if (response.ok) {
// // //         const data = await response.json();
// // //         if (data.status && data.data) {
// // //           const formattedItems = data.data.map(item => ({
// // //             id: item._id,
// // //             _id: item._id,
// // //             description: item.itemName,
// // //             quantity: item.quantity,
// // //             rate: item.rate,
// // //             createdAt: item.createdAt
// // //           }));
// // //           setAllHistoricalItems(formattedItems);
// // //         }
// // //       }
// // //     } catch (error) {
// // //       console.error('Error fetching historical items:', error);
// // //     }
// // //   };

// // //   // Fetch saved PDFs for the creation and set invoice number
// // //   const fetchSavedPDFs = async (creationId) => {
// // //     try {
// // //       const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`, {
// // //         method: 'GET',
// // //         headers: {
// // //           'Content-Type': 'application/json',
// // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // //         }
// // //       });

// // //       if (response.ok) {
// // //         const data = await response.json();
// // //         if (data.status && data.data) {
// // //           setSavedPDFs(data.data);
// // //           // Auto-generate next invoice number based on PDF count
// // //           const nextInvoiceNumber = generateNextInvoiceNumber(data.data.length);
// // //           setInvoiceData(prev => ({
// // //             ...prev,
// // //             invoiceNumber: nextInvoiceNumber
// // //           }));
// // //         } else {
// // //           // If no PDFs exist, start with BILL NO.1
// // //           const nextInvoiceNumber = generateNextInvoiceNumber(0);
// // //           setInvoiceData(prev => ({
// // //             ...prev,
// // //             invoiceNumber: nextInvoiceNumber
// // //           }));
// // //         }
// // //       }
// // //     } catch (error) {
// // //       console.error('Error fetching saved PDFs:', error);
// // //       // If error occurs, still set a default invoice number
// // //       const nextInvoiceNumber = generateNextInvoiceNumber(0);
// // //       setInvoiceData(prev => ({
// // //         ...prev,
// // //         invoiceNumber: nextInvoiceNumber
// // //       }));
// // //     }
// // //   };

// // //   // Add item to current session only
// // //   const addItem = async (generatePDF = false) => {
// // //     // Validate all fields
// // //     const description = newItem.description?.trim();
// // //     const quantity = parseFloat(newItem.quantity);
// // //     const rate = parseFloat(newItem.rate);

// // //     if (!description) {
// // //       toast.error('Please enter item description');
// // //       return;
// // //     }
// // //     if (!newItem.quantity || quantity <= 0) {
// // //       toast.error('Please enter a valid quantity greater than 0');
// // //       return;
// // //     }
// // //     if (!newItem.rate || rate <= 0) {
// // //       toast.error('Please enter a valid rate greater than 0');
// // //       return;
// // //     }

// // //     try {
// // //       setPdfLoading(generatePDF);

// // //       if (generatePDF) {
// // //         // For PDF generation, send current session items to backend
// // //         const response = await fetch(`${backendUrl}/items/addWithCurrentSessionPdf`, {
// // //           method: 'POST',
// // //           headers: {
// // //             'Content-Type': 'application/json',
// // //             ...(token && { 'Authorization': `Bearer ${token}` })
// // //           },
// // //           body: JSON.stringify({
// // //             creationId: creationId,
// // //             itemName: description,
// // //             quantity: quantity,
// // //             rate: rate,
// // //             currentSessionItems: currentSessionItems,
// // //             invoiceNumber: invoiceData.invoiceNumber,
// // //             discountPercentage: discountPercentage // Include discount percentage
// // //           })
// // //         });

// // //         if (!response.ok) {
// // //           throw new Error(`HTTP error! status: ${response.status}`);
// // //         }

// // //         const data = await response.json();

// // //         if (data.status) {
// // //           // Add item to current session
// // //           const itemToAdd = {
// // //             id: Date.now(), // Temporary ID for new session items
// // //             description: description,
// // //             quantity: quantity,
// // //             rate: rate,
// // //             isCurrentSession: true
// // //           };

// // //           setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
// // //           setNewItem({
// // //             description: '',
// // //             quantity: '',
// // //             rate: '',
// // //           });

// // //           if (data.pdfGenerated) {
// // //             toast.success('Item added and PDF generated successfully!');
// // //             await fetchSavedPDFs(creationId); // This will also update the invoice number
// // //           } else if (data.pdfError) {
// // //             toast.warning(`Item added but PDF generation failed: ${data.pdfError}`);
// // //           } else {
// // //             toast.success('Item added successfully!');
// // //           }
// // //         } else {
// // //           throw new Error(data.message || 'Failed to add item');
// // //         }
// // //       } else {
// // //         // Just add to current session without backend call
// // //         const itemToAdd = {
// // //           id: Date.now(), // Temporary ID for new session items
// // //           description: description,
// // //           quantity: quantity,
// // //           rate: rate,
// // //           isCurrentSession: true
// // //         };

// // //         setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
// // //         setNewItem({
// // //           description: '',
// // //           quantity: '',
// // //           rate: '',
// // //         });
// // //         toast.success('Item added to current session!');
// // //       }
// // //     } catch (error) {
// // //       console.error('Error adding item:', error);
// // //       toast.error(`Failed to add item: ${error.message}`);
// // //     } finally {
// // //       setPdfLoading(false);
// // //     }
// // //   };

// // //   // Remove item from current session
// // //   const removeItem = (itemId, index) => {
// // //     setCurrentSessionItems(prevItems => prevItems.filter((_, i) => i !== index));
// // //     toast.success('Item removed from current session!');
// // //   };

// // //   // Generate PDF for current session items only
// // //   const generatePDFForCurrentSession = async () => {
// // //     if (!currentSessionItems || currentSessionItems.length === 0) {
// // //       toast.error('Please add at least one item to current session before generating PDF');
// // //       return;
// // //     }

// // //     try {
// // //       setPdfLoading(true);

// // //       const response = await fetch(`${backendUrl}/pdf/generateCurrentSession`, {
// // //         method: 'POST',
// // //         headers: {
// // //           'Content-Type': 'application/json',
// // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // //         },
// // //         body: JSON.stringify({
// // //           creationId: creationId,
// // //           invoiceNumber: invoiceData.invoiceNumber,
// // //           currentSessionItems: currentSessionItems,
// // //           discountPercentage: discountPercentage // Include discount percentage
// // //         })
// // //       });

// // //       if (!response.ok) {
// // //         throw new Error(`HTTP error! status: ${response.status}`);
// // //       }

// // //       // Get the PDF as blob
// // //       const blob = await response.blob();

// // //       // Create download link
// // //       const url = window.URL.createObjectURL(blob);
// // //       const link = document.createElement('a');
// // //       link.href = url;
// // //       link.download = `invoice-${creationData.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
// // //       document.body.appendChild(link);
// // //       link.click();
// // //       document.body.removeChild(link);
// // //       window.URL.revokeObjectURL(url);

// // //       toast.success('PDF generated and downloaded successfully!');

// // //       // Clear current session items after successful PDF generation
// // //       setCurrentSessionItems([]);

// // //       // Refresh saved PDFs list and update invoice number
// // //       await fetchSavedPDFs(creationId);

// // //     } catch (error) {
// // //       console.error('Error generating PDF:', error);
// // //       toast.error(`Failed to generate PDF: ${error.message}`);
// // //     } finally {
// // //       setPdfLoading(false);
// // //     }
// // //   };

// // //   // Download saved PDF
// // //   const downloadSavedPDF = async (pdfId, fileName) => {
// // //     try {
// // //       const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`, {
// // //         method: 'GET',
// // //         headers: {
// // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // //         }
// // //       });

// // //       if (!response.ok) {
// // //         throw new Error(`HTTP error! status: ${response.status}`);
// // //       }

// // //       const blob = await response.blob();
// // //       const url = window.URL.createObjectURL(blob);
// // //       const link = document.createElement('a');
// // //       link.href = url;
// // //       link.download = fileName;
// // //       document.body.appendChild(link);
// // //       link.click();
// // //       document.body.removeChild(link);
// // //       window.URL.revokeObjectURL(url);

// // //       toast.success('PDF downloaded successfully!');
// // //     } catch (error) {
// // //       console.error('Error downloading PDF:', error);
// // //       toast.error(`Failed to download PDF: ${error.message}`);
// // //     }
// // //   };

// // //   // Delete saved PDF
// // //   const deleteSavedPDF = async (pdfId) => {
// // //     if (!window.confirm('Are you sure you want to delete this PDF?')) {
// // //       return;
// // //     }

// // //     try {
// // //       const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, {
// // //         method: 'DELETE',
// // //         headers: {
// // //           'Content-Type': 'application/json',
// // //           ...(token && { 'Authorization': `Bearer ${token}` })
// // //         }
// // //       });

// // //       if (!response.ok) {
// // //         throw new Error(`HTTP error! status: ${response.status}`);
// // //       }

// // //       const data = await response.json();

// // //       if (data.status) {
// // //         setSavedPDFs(prevPDFs => prevPDFs.filter(pdf => pdf._id !== pdfId));
// // //         toast.success('PDF deleted successfully!');

// // //         // Update invoice number after deletion
// // //         const updatedPDFs = savedPDFs.filter(pdf => pdf._id !== pdfId);
// // //         const nextInvoiceNumber = generateNextInvoiceNumber(updatedPDFs.length);
// // //         setInvoiceData(prev => ({
// // //           ...prev,
// // //           invoiceNumber: nextInvoiceNumber
// // //         }));
// // //       } else {
// // //         throw new Error(data.message || 'Failed to delete PDF');
// // //       }
// // //     } catch (error) {
// // //       console.error('Error deleting PDF:', error);
// // //       toast.error(`Failed to delete PDF: ${error.message}`);
// // //     }
// // //   };

// // //   // Handle discount percentage change
// // //   const handleDiscountChange = (e) => {
// // //     const value = e.target.value;

// // //     // Allow empty string for clearing the field
// // //     if (value === '') {
// // //       setDiscountPercentage(0);
// // //       return;
// // //     }

// // //     // Convert to number and validate
// // //     const numValue = parseFloat(value);
// // //     if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
// // //       setDiscountPercentage(numValue);
// // //     }
// // //   };

// // //   // Calculate totals for current session only
// // //   const calculateCurrentSessionTotals = () => {
// // //     if (!currentSessionItems || currentSessionItems.length === 0) {
// // //       return {
// // //         subtotal: 0,
// // //         discount: 0,
// // //         discountedAmount: 0,
// // //         tax: 0,
// // //         total: 0
// // //       };
// // //     }

// // //     const subtotal = currentSessionItems.reduce((sum, item) => {
// // //       const quantity = parseFloat(item.quantity) || 0;
// // //       const rate = parseFloat(item.rate) || 0;
// // //       return sum + (quantity * rate);
// // //     }, 0);

// // //     const discount = subtotal * (discountPercentage / 100); // Use manual discount percentage
// // //     const discountedAmount = subtotal - discount;
// // //     const tax = discountedAmount * 0.05; // 5% GST on discounted amount
// // //     const total = discountedAmount + tax;

// // //     return {
// // //       subtotal,
// // //       discount,
// // //       discountedAmount,
// // //       tax,
// // //       total
// // //     };
// // //   };

// // //   const currentSessionTotals = calculateCurrentSessionTotals();

// // //   // Loading state
// // //   if (loading) {
// // //     return (
// // //       <div className="p-4 sm:p-6">
// // //         <div className="text-center">
// // //           <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
// // //           <p className="text-base sm:text-lg text-gray-600">Loading creation data...</p>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   // Error state
// // //   if (error) {
// // //     return (
// // //       <div className="p-4 sm:p-6">
// // //         <div className="text-center">
// // //           <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 sm:px-4 sm:py-3 rounded mb-4">
// // //             <strong className="font-bold">Error: </strong>
// // //             <span className="block sm:inline">{error}</span>
// // //           </div>
// // //           <button
// // //             onClick={() => window.location.reload()}
// // //             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200 text-sm sm:text-base"
// // //           >
// // //             Retry
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   // No data state
// // //   if (!creationData) {
// // //     return (
// // //       <div className="p-4 sm:p-6">
// // //         <div className="text-center">
// // //           <p className="text-base sm:text-lg text-gray-600">No creation data found</p>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="p-4 sm:p-6 max-w-7xl mx-auto">
// // //       <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
// // //         <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center text-gray-800">
// // //           Create Bill for {creationData.name}
// // //         </h1>

// // //         {/* Invoice Information */}
// // //         <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gray-50 rounded-lg">
// // //           <h2 className="text-base sm:text-lg font-semibold mb-3">Invoice Information</h2>
// // //           <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
// // //             <div className="lg:col-span-1">
// // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                 Invoice Number
// // //               </label>
// // //               <input
// // //                 type="text"
// // //                 value={invoiceData.invoiceNumber}
// // //                 onChange={(e) => setInvoiceData({ ...invoiceData, invoiceNumber: e.target.value })}
// // //                 className="w-full p-2 text-sm sm:text-base border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // //                 placeholder="Auto-generated based on existing PDFs"
// // //               />
// // //               <p className="text-xs text-gray-500 mt-1">
// // //                 Total PDFs: {savedPDFs.length} | Next: {savedPDFs.length + 1}
// // //               </p>
// // //             </div>
// // //             <div className="lg:col-span-1">
// // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                 Discount Percentage (%)
// // //               </label>
// // //               <input
// // //                 type="number"
// // //                 min="0"
// // //                 max="100"
// // //                 step="0.1"
// // //                 value={discountPercentage}
// // //                 onChange={handleDiscountChange}
// // //                 className="w-full p-2 text-sm sm:text-base border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // //                 placeholder="5.0"
// // //               />
// // //             </div>
// // //             <div className="lg:col-span-1 flex items-center">
// // //               <div className="text-sm text-gray-600 w-full">
// // //                 <p>Current discount: <strong>{discountPercentage}%</strong></p>
// // //                 <p className="text-xs">Range: 0% - 100%</p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Creation Details */}
// // //         <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-blue-50 rounded-lg">
// // //           <h2 className="text-base sm:text-lg font-semibold mb-3">Creation Details</h2>
// // //           <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
// // //             <div className="space-y-1">
// // //               <p className="text-sm sm:text-base"><strong>Name:</strong> {creationData.name}</p>
// // //               <p className="text-sm sm:text-base"><strong>Address:</strong> {creationData.address}</p>
// // //             </div>
// // //             <div className="space-y-1">
// // //               <p className="text-sm sm:text-base"><strong>GST No:</strong> {creationData.gstno}</p>
// // //               <p className="text-sm sm:text-base"><strong>PAN No:</strong> {creationData.panno}</p>
// // //               <p className="text-sm sm:text-base"><strong>State:</strong> {creationData.state}</p>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Add New Item */}
// // //         <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-green-50 rounded-lg">
// // //           <h2 className="text-base sm:text-lg font-semibold mb-3">Add Item to Current Bill</h2>
// // //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
// // //             <div className="sm:col-span-2 lg:col-span-1">
// // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                 Description
// // //               </label>
// // //               <input
// // //                 type="text"
// // //                 value={newItem.description}
// // //                 onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
// // //                 className="w-full p-2 text-sm sm:text-base border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // //                 placeholder="Item description"
// // //               />
// // //             </div>
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                 Quantity
// // //               </label>
// // //               <input
// // //                 type="number"
// // //                 min="0"
// // //                 step="1"
// // //                 value={newItem.quantity}
// // //                 onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
// // //                 className="w-full p-2 text-sm sm:text-base border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // //                 placeholder="0"
// // //               />
// // //             </div>
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700 mb-1">
// // //                 Rate
// // //               </label>
// // //               <input
// // //                 type="number"
// // //                 min="0"
// // //                 step="0.01"
// // //                 value={newItem.rate}
// // //                 onChange={(e) => setNewItem({ ...newItem, rate: e.target.value })}
// // //                 className="w-full p-2 text-sm sm:text-base border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// // //                 placeholder="0.00"
// // //               />
// // //             </div>
// // //             <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-2">
// // //               <button
// // //                 onClick={() => addItem(false)}
// // //                 disabled={pdfLoading}
// // //                 className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-2 rounded-md transition duration-200 text-sm sm:text-base"
// // //               >
// // //                 Add to Current Bill
// // //               </button>
// // //               <button
// // //                 onClick={() => addItem(true)}
// // //                 disabled={pdfLoading}
// // //                 className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-3 py-2 rounded-md transition duration-200 text-xs sm:text-sm"
// // //               >
// // //                 {pdfLoading ? 'Processing...' : 'Add & Generate PDF'}
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Current Session Items */}
// // //         <div className="mb-4 sm:mb-6">
// // //           <h2 className="text-base sm:text-lg font-semibold mb-3 text-green-700">Current Bill Items</h2>

// // //           {/* Mobile Card View */}
// // //           <div className="block sm:hidden space-y-3">
// // //             {currentSessionItems.length > 0 ? (
// // //               currentSessionItems.map((item, index) => (
// // //                 <div key={item.id || index} className="bg-white border border-gray-300 rounded-lg p-3">
// // //                   <div className="space-y-2">
// // //                     <div>
// // //                       <span className="text-xs text-gray-500">Description:</span>
// // //                       <p className="font-medium">{item.description || ''}</p>
// // //                     </div>
// // //                     <div className="grid grid-cols-2 gap-2 text-sm">
// // //                       <div>
// // //                         <span className="text-xs text-gray-500">Quantity:</span>
// // //                         <p>{parseFloat(item.quantity || 0).toFixed(2)}</p>
// // //                       </div>
// // //                       <div>
// // //                         <span className="text-xs text-gray-500">Rate:</span>
// // //                         <p>Rs. {parseFloat(item.rate || 0).toFixed(2)}</p>
// // //                       </div>
// // //                     </div>
// // //                     <div className="flex justify-between items-center pt-2 border-t">
// // //                       <div>
// // //                         <span className="text-xs text-gray-500">Amount:</span>
// // //                         <p className="font-semibold">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</p>
// // //                       </div>
// // //                       <button
// // //                         onClick={() => removeItem(item.id, index)}
// // //                         className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-xs transition duration-200"
// // //                       >
// // //                         Remove
// // //                       </button>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               ))
// // //             ) : (
// // //               <div className="bg-white border border-gray-300 rounded-lg p-6 text-center">
// // //                 <p className="text-gray-500 italic text-sm">
// // //                   No items in current bill. Use the form above to add items to this invoice.
// // //                 </p>
// // //               </div>
// // //             )}
// // //           </div>

// // //           {/* Desktop Table View */}
// // //           <div className="hidden sm:block overflow-x-auto">
// // //             <table className="min-w-full bg-white border border-gray-300">
// // //               <thead className="bg-green-50">
// // //                 <tr>
// // //                   <th className="px-3 sm:px-4 py-2 border-b text-left text-sm">Description</th>
// // //                   <th className="px-3 sm:px-4 py-2 border-b text-center text-sm">Quantity</th>
// // //                   <th className="px-3 sm:px-4 py-2 border-b text-center text-sm">Rate</th>
// // //                   <th className="px-3 sm:px-4 py-2 border-b text-right text-sm">Amount</th>
// // //                   <th className="px-3 sm:px-4 py-2 border-b text-center text-sm">Action</th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {currentSessionItems.length > 0 ? (
// // //                   currentSessionItems.map((item, index) => (
// // //                     <tr key={item.id || index} className="hover:bg-gray-50">
// // //                       <td className="px-3 sm:px-4 py-2 border-b text-sm">{item.description || ''}</td>
// // //                       <td className="px-3 sm:px-4 py-2 border-b text-center text-sm">{parseFloat(item.quantity || 0).toFixed(2)}</td>
// // //                       <td className="px-3 sm:px-4 py-2 border-b text-center text-sm">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
// // //                       <td className="px-3 sm:px-4 py-2 border-b text-right text-sm">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
// // //                       <td className="px-3 sm:px-4 py-2 border-b text-center">
// // //                         <button
// // //                           onClick={() => removeItem(item.id, index)}
// // //                           className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-xs sm:text-sm transition duration-200"
// // //                         >
// // //                           Remove
// // //                         </button>
// // //                       </td>
// // //                     </tr>
// // //                   ))
// // //                 ) : (
// // //                   <tr>
// // //                     <td colSpan="5" className="px-4 py-8 text-center text-gray-500 italic text-sm">
// // //                       No items in current bill. Use the form above to add items to this invoice.
// // //                     </td>
// // //                   </tr>
// // //                 )}
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>

// // //         {/* Current Session Totals Summary */}
// // //         {currentSessionItems.length > 0 && (
// // //           <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-green-50 rounded-lg">
// // //             <h2 className="text-base sm:text-lg font-semibold mb-3">Current Bill Summary</h2>
// // //             <div className="space-y-2 text-sm sm:text-base">
// // //               <div className="flex justify-between">
// // //                 <span>Subtotal:</span>
// // //                 <span>Rs. {currentSessionTotals.subtotal.toFixed(2)}</span>
// // //               </div>
// // //               <div className="flex justify-between text-red-600">
// // //                 <span>Discount ({discountPercentage}%):</span>
// // //                 <span>- Rs. {currentSessionTotals.discount.toFixed(2)}</span>
// // //               </div>
// // //               <div className="flex justify-between">
// // //                 <span>Amount after Discount:</span>
// // //                 <span>Rs. {currentSessionTotals.discountedAmount.toFixed(2)}</span>
// // //               </div>
// // //               <div className="flex justify-between">
// // //                 <span>GST (5%):</span>
// // //                 <span>Rs. {currentSessionTotals.tax.toFixed(2)}</span>
// // //               </div>
// // //               <div className="flex justify-between text-base sm:text-lg font-bold border-t pt-2">
// // //                 <span>Total Amount:</span>
// // //                 <span>Rs. {currentSessionTotals.total.toFixed(2)}</span>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* Generate PDF Button */}
// // //         <div className="text-center mb-4 sm:mb-6">
// // //           {currentSessionItems.length > 0 ? (
// // //             <button
// // //               onClick={generatePDFForCurrentSession}
// // //               disabled={pdfLoading}
// // //               className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition duration-200 text-sm sm:text-base"
// // //             >
// // //               {pdfLoading ? 'Generating PDF...' : 'Generate & Download Current Bill PDF'}
// // //             </button>
// // //           ) : (
// // //             <button
// // //               disabled
// // //               className="w-full sm:w-auto bg-gray-400 text-gray-200 cursor-not-allowed px-6 sm:px-8 py-3 rounded-lg font-semibold text-sm sm:text-base"
// // //             >
// // //               Add items to current bill to generate PDF
// // //             </button>
// // //           )}
// // //           {currentSessionItems.length === 0 && (
// // //             <p className="text-xs sm:text-sm text-gray-500 mt-2">
// // //               Please add at least one item to current bill before generating the PDF
// // //             </p>
// // //           )}
// // //         </div>

// // //         {/* Historical Items Toggle */}
// // //         {allHistoricalItems.length > 0 && (
// // //           <div className="mb-4 sm:mb-6">
// // //             <button
// // //               onClick={() => setShowHistoricalItems(!showHistoricalItems)}
// // //               className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition duration-200 text-sm sm:text-base"
// // //             >
// // //               {showHistoricalItems ? 'Hide' : 'Show'} Historical Items ({allHistoricalItems.length})
// // //             </button>

// // //             {showHistoricalItems && (
// // //               <div className="mt-4 p-3 sm:p-4 bg-gray-50 rounded-lg">
// // //                 <h3 className="text-sm sm:text-md font-semibold mb-3 text-gray-700">Historical Items (Reference Only)</h3>

// // //                 {/* Mobile Card View for Historical Items */}
// // //                 <div className="block sm:hidden space-y-3">
// // //                   {allHistoricalItems.map((item, index) => (
// // //                     <div key={item.id || index} className="bg-white border border-gray-300 rounded-lg p-3">
// // //                       <div className="space-y-2">
// // //                         <div>
// // //                           <span className="text-xs text-gray-500">Description:</span>
// // //                           <p className="font-medium text-sm">{item.description || ''}</p>
// // //                         </div>
// // //                         <div className="grid grid-cols-2 gap-2 text-sm">
// // //                           <div>
// // //                             <span className="text-xs text-gray-500">Quantity:</span>
// // //                             <p>{parseFloat(item.quantity || 0).toFixed(2)}</p>
// // //                           </div>
// // //                           <div>
// // //                             <span className="text-xs text-gray-500">Rate:</span>
// // //                             <p>Rs. {parseFloat(item.rate || 0).toFixed(2)}</p>
// // //                           </div>
// // //                         </div>
// // //                         <div className="flex justify-between items-center pt-2 border-t">
// // //                           <div>
// // //                             <span className="text-xs text-gray-500">Amount:</span>
// // //                             <p className="font-semibold text-sm">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</p>
// // //                           </div>
// // //                           <div>
// // //                             <span className="text-xs text-gray-500">Date:</span>
// // //                             <p className="text-xs">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}</p>
// // //                           </div>
// // //                         </div>
// // //                       </div>
// // //                     </div>
// // //                   ))}
// // //                 </div>

// // //                 {/* Desktop Table View for Historical Items */}
// // //                 <div className="hidden sm:block overflow-x-auto">
// // //                   <table className="min-w-full bg-white border border-gray-300">
// // //                     <thead className="bg-gray-100">
// // //                       <tr>
// // //                         <th className="px-3 sm:px-4 py-2 border-b text-left text-sm">Description</th>
// // //                         <th className="px-3 sm:px-4 py-2 border-b text-center text-sm">Quantity</th>
// // //                         <th className="px-3 sm:px-4 py-2 border-b text-center text-sm">Rate</th>
// // //                         <th className="px-3 sm:px-4 py-2 border-b text-right text-sm">Amount</th>
// // //                         <th className="px-3 sm:px-4 py-2 border-b text-center text-sm">Date Added</th>
// // //                       </tr>
// // //                     </thead>
// // //                     <tbody>
// // //                       {allHistoricalItems.map((item, index) => (
// // //                         <tr key={item.id || index} className="hover:bg-gray-50">
// // //                           <td className="px-3 sm:px-4 py-2 border-b text-sm">{item.description || ''}</td>
// // //                           <td className="px-3 sm:px-4 py-2 border-b text-center text-sm">{parseFloat(item.quantity || 0).toFixed(2)}</td>
// // //                           <td className="px-3 sm:px-4 py-2 border-b text-center text-sm">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
// // //                           <td className="px-3 sm:px-4 py-2 border-b text-right text-sm">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
// // //                           <td className="px-3 sm:px-4 py-2 border-b text-center text-xs text-gray-500">
// // //                             {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
// // //                           </td>
// // //                         </tr>
// // //                       ))}
// // //                     </tbody>
// // //                   </table>
// // //                 </div>
// // //                 <p className="text-xs sm:text-sm text-gray-500 mt-2 italic">
// // //                   * These are historical items from previous bills and are not included in the current bill
// // //                 </p>
// // //               </div>
// // //             )}
// // //           </div>
// // //         )}

// // //         {/* Saved PDFs Section */}
// // //         {savedPDFs.length > 0 && (
// // //           <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-yellow-50 rounded-lg">
// // //             <h2 className="text-base sm:text-lg font-semibold mb-3">Saved PDFs</h2>
// // //             <div className="space-y-3">
// // //               {savedPDFs.map((pdf) => (
// // //                 <div key={pdf._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white rounded border gap-3">
// // //                   <div className="flex-1">
// // //                     <p className="font-medium text-sm sm:text-base">{pdf.fileName}</p>
// // //                     <p className="text-xs sm:text-sm text-gray-500">
// // //                       Size: {(pdf.fileSize / 1024).toFixed(2)} KB |
// // //                       Created: {new Date(pdf.createdAt).toLocaleDateString()}
// // //                     </p>
// // //                   </div>
// // //                   <div className="flex gap-2">
// // //                     <button
// // //                       onClick={() => downloadSavedPDF(pdf._id, pdf.fileName)}
// // //                       className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs sm:text-sm transition duration-200"
// // //                     >
// // //                       Download
// // //                     </button>
// // //                     <button
// // //                       onClick={() => deleteSavedPDF(pdf._id)}
// // //                       className="flex-1 sm:flex-none bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs sm:text-sm transition duration-200"
// // //                     >
// // //                       Delete
// // //                     </button>
// // //                   </div>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );


// // // };

// // // export default CreateBilling;



// // import React, { useState, useEffect } from 'react';
// // import { useLocation } from 'react-router-dom';
// // import { toast } from 'react-toastify';
// // import { backendUrl } from '../App';

// // // Currency formatting function
// // const formatCurrency = (amount) => {
// //   return `Rs. ${parseFloat(amount).toFixed(2)}`;
// // };

// // // Main CreateBilling Component
// // const CreateBilling = ({ token }) => {
// //   const location = useLocation();
// //   const { creationId, creationName } = location.state || {};
  
// //   const [creationData, setCreationData] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [invoiceData, setInvoiceData] = useState({
// //     invoiceNumber: ``,
// //   });
  
// //   // Current session items (for current billing)
// //   const [currentSessionItems, setCurrentSessionItems] = useState([]);
// //   // All historical items (for display/reference)
// //   const [allHistoricalItems, setAllHistoricalItems] = useState([]);
// //   const [savedPDFs, setSavedPDFs] = useState([]);
// //   const [pdfLoading, setPdfLoading] = useState(false);
// //   const [totalPDFCount, setTotalPDFCount] = useState(0); // Changed from "" to 0
// //   const [showHistoricalItems, setShowHistoricalItems] = useState(false);

// //   // Manual discount state
// //   const [discountPercentage, setDiscountPercentage] = useState(5); // Default 5%

// //   const [newItem, setNewItem] = useState({
// //     description: '',
// //     quantity: '',
// //     rate: '',
// //   });

// //   // Function to generate next invoice number based on existing PDFs
// //   const generateNextInvoiceNumber = (pdfCount) => {
// //     const nextNumber = pdfCount + 1;
// //     return `BILL NO.${nextNumber}`;
// //   };

// //   // Fetch creation data from API
// //   useEffect(() => {
// //     const fetchCreationData = async () => {
// //       if (!creationId) {
// //         setError('Creation ID is required');
// //         setLoading(false);
// //         return;
// //       }

// //       try {
// //         setLoading(true);
// //         setError(null);

// //         const response = await fetch(`${backendUrl}/creation/singleCr/${creationId}`, {
// //           method: 'GET',
// //           headers: {
// //             'Content-Type': 'application/json',
// //             ...(token && { 'Authorization': `Bearer ${token}` })
// //           }
// //         });

// //         if (!response.ok) {
// //           throw new Error(`HTTP error! status: ${response.status}`);
// //         }

// //         const data = await response.json();

// //         if (data.status && data.creationdata) {
// //           setCreationData(data.creationdata);
// //           // Fetch historical items for reference
// //           await fetchHistoricalItems(creationId);
// //           // Fetch total PDF count first, then fallback to creation-specific count
// //           await fetchTotalPDFCount();
// //         } else {
// //           throw new Error(data.message || 'Failed to fetch creation data');
// //         }
// //       } catch (error) {
// //         console.error('Error fetching creation data:', error);
// //         setError(error.message || 'Failed to fetch creation data');
// //         toast.error(`Failed to fetch creation data: ${error.message}`);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchCreationData();
// //   }, [creationId, token]);

// //   // Fetch historical items for reference only
// //   const fetchHistoricalItems = async (creationId) => {
// //     try {
// //       const response = await fetch(`${backendUrl}/items/creation/${creationId}`, {
// //         method: 'GET',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           ...(token && { 'Authorization': `Bearer ${token}` })
// //         }
// //       });

// //       if (response.ok) {
// //         const data = await response.json();
// //         if (data.status && data.data) {
// //           const formattedItems = data.data.map(item => ({
// //             id: item._id,
// //             _id: item._id,
// //             description: item.itemName,
// //             quantity: item.quantity,
// //             rate: item.rate,
// //             createdAt: item.createdAt
// //           }));
// //           setAllHistoricalItems(formattedItems);
// //         }
// //       }
// //     } catch (error) {
// //       console.error('Error fetching historical items:', error);
// //     }
// //   };

// //   // Fetch total PDF count from backend - FIXED VERSION
// //   const fetchTotalPDFCount = async () => {
// //     try {
// //       const response = await fetch(`${backendUrl}/pdf/count`, {
// //         method: 'GET',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           ...(token && { 'Authorization': `Bearer ${token}` })
// //         }
// //       });
      
// //       console.log('Fetching total PDF count from backend...');

// //       if (response.ok) {
// //         const data = await response.json();
// //         console.log('PDF count response:', data);
        
// //         if (data.status && data.data) {
// //           setTotalPDFCount(data.data.totalPDFs);
// //           // Generate next invoice number based on total PDF count
// //           const nextInvoiceNumber = generateNextInvoiceNumber(data.data.totalPDFs);
// //           setInvoiceData(prev => ({
// //             ...prev,
// //             invoiceNumber: nextInvoiceNumber
// //           }));
// //         }
// //       } else {
// //         console.error('Failed to fetch total PDF count');
// //         // Fallback to creation-specific count
// //         await fetchSavedPDFs(creationId);
// //       }
// //     } catch (error) {
// //       console.error('Error fetching total PDF count:', error);
// //       // Fallback to creation-specific count
// //       await fetchSavedPDFs(creationId);
// //     }
// //   };

// //   // Fetch saved PDFs for the creation and set invoice number
// //   const fetchSavedPDFs = async (creationId) => {
// //     try {
// //       const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`, {
// //         method: 'GET',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           ...(token && { 'Authorization': `Bearer ${token}` })
// //         }
// //       });

// //       if (response.ok) {
// //         const data = await response.json();
// //         if (data.status && data.data) {
// //           setSavedPDFs(data.data);
// //           // Only set invoice number if totalPDFCount is not already set
// //           if (totalPDFCount === 0) {
// //             // Auto-generate next invoice number based on PDF count
// //             const nextInvoiceNumber = generateNextInvoiceNumber(data.data.length);
// //             setInvoiceData(prev => ({
// //               ...prev,
// //               invoiceNumber: nextInvoiceNumber
// //             }));
// //           }
// //         } else {
// //           // If no PDFs exist and totalPDFCount is not set, start with BILL NO.1
// //           if (totalPDFCount === 0) {
// //             const nextInvoiceNumber = generateNextInvoiceNumber(0);
// //             setInvoiceData(prev => ({
// //               ...prev,
// //               invoiceNumber: nextInvoiceNumber
// //             }));
// //           }
// //         }
// //       }
// //     } catch (error) {
// //       console.error('Error fetching saved PDFs:', error);
// //       // If error occurs and totalPDFCount is not set, still set a default invoice number
// //       if (totalPDFCount === 0) {
// //         const nextInvoiceNumber = generateNextInvoiceNumber(0);
// //         setInvoiceData(prev => ({
// //           ...prev,
// //           invoiceNumber: nextInvoiceNumber
// //         }));
// //       }
// //     }
// //   };

// //   // Add item to current session only
// //   const addItem = async (generatePDF = false) => {
// //     // Validate all fields
// //     const description = newItem.description?.trim();
// //     const quantity = parseFloat(newItem.quantity);
// //     const rate = parseFloat(newItem.rate);

// //     if (!description) {
// //       toast.error('Please enter item description');
// //       return;
// //     }
// //     if (!newItem.quantity || quantity <= 0) {
// //       toast.error('Please enter a valid quantity greater than 0');
// //       return;
// //     }
// //     if (!newItem.rate || rate <= 0) {
// //       toast.error('Please enter a valid rate greater than 0');
// //       return;
// //     }

// //     try {
// //       setPdfLoading(generatePDF);
      
// //       if (generatePDF) {
// //         // For PDF generation, send current session items to backend
// //         const response = await fetch(`${backendUrl}/items/addWithCurrentSessionPdf`, {
// //           method: 'POST',
// //           headers: {
// //             'Content-Type': 'application/json',
// //             ...(token && { 'Authorization': `Bearer ${token}` })
// //           },
// //           body: JSON.stringify({
// //             creationId: creationId,
// //             itemName: description,
// //             quantity: quantity,
// //             rate: rate,
// //             currentSessionItems: currentSessionItems,
// //             invoiceNumber: invoiceData.invoiceNumber,
// //             discountPercentage: discountPercentage // Include discount percentage
// //           })
// //         });

// //         if (!response.ok) {
// //           throw new Error(`HTTP error! status: ${response.status}`);
// //         }

// //         const data = await response.json();

// //         if (data.status) {
// //           // Add item to current session
// //           const itemToAdd = {
// //             id: Date.now(), // Temporary ID for new session items
// //             description: description,
// //             quantity: quantity,
// //             rate: rate,
// //             isCurrentSession: true
// //           };

// //           setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
// //           setNewItem({
// //             description: '',
// //             quantity: '',
// //             rate: '',
// //           });

// //           if (data.pdfGenerated) {
// //             toast.success('Item added and PDF generated successfully!');
// //             // Refresh total PDF count and invoice number
// //             await fetchTotalPDFCount();
// //             await fetchSavedPDFs(creationId);
// //           } else if (data.pdfError) {
// //             toast.warning(`Item added but PDF generation failed: ${data.pdfError}`);
// //           } else {
// //             toast.success('Item added successfully!');
// //           }
// //         } else {
// //           throw new Error(data.message || 'Failed to add item');
// //         }
// //       } else {
// //         // Just add to current session without backend call
// //         const itemToAdd = {
// //           id: Date.now(), // Temporary ID for new session items
// //           description: description,
// //           quantity: quantity,
// //           rate: rate,
// //           isCurrentSession: true
// //         };

// //         setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
// //         setNewItem({
// //           description: '',
// //           quantity: '',
// //           rate: '',
// //         });
// //         toast.success('Item added to current session!');
// //       }
// //     } catch (error) {
// //       console.error('Error adding item:', error);
// //       toast.error(`Failed to add item: ${error.message}`);
// //     } finally {
// //       setPdfLoading(false);
// //     }
// //   };

// //   // Remove item from current session
// //   const removeItem = (itemId, index) => {
// //     setCurrentSessionItems(prevItems => prevItems.filter((_, i) => i !== index));
// //     toast.success('Item removed from current session!');
// //   };

// //   // Generate PDF for current session items only
// //   const generatePDFForCurrentSession = async () => {
// //     if (!currentSessionItems || currentSessionItems.length === 0) {
// //       toast.error('Please add at least one item to current session before generating PDF');
// //       return;
// //     }

// //     try {
// //       setPdfLoading(true);
      
// //       const response = await fetch(`${backendUrl}/pdf/generateCurrentSession`, {
// //         method: 'POST',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           ...(token && { 'Authorization': `Bearer ${token}` })
// //         },
// //         body: JSON.stringify({
// //           creationId: creationId,
// //           invoiceNumber: invoiceData.invoiceNumber,
// //           currentSessionItems: currentSessionItems,
// //           discountPercentage: discountPercentage // Include discount percentage
// //         })
// //       });

// //       if (!response.ok) {
// //         throw new Error(`HTTP error! status: ${response.status}`);
// //       }

// //       // Get the PDF as blob
// //       const blob = await response.blob();
      
// //       // Create download link
// //       const url = window.URL.createObjectURL(blob);
// //       const link = document.createElement('a');
// //       link.href = url;
// //       link.download = `invoice-${creationData.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
// //       document.body.appendChild(link);
// //       link.click();
// //       document.body.removeChild(link);
// //       window.URL.revokeObjectURL(url);

// //       toast.success('PDF generated and downloaded successfully!');
      
// //       // Clear current session items after successful PDF generation
// //       setCurrentSessionItems([]);
      
// //       // Refresh total PDF count and saved PDFs list
// //       await fetchTotalPDFCount();
// //       await fetchSavedPDFs(creationId);
      
// //     } catch (error) {
// //       console.error('Error generating PDF:', error);
// //       toast.error(`Failed to generate PDF: ${error.message}`);
// //     } finally {
// //       setPdfLoading(false);
// //     }
// //   };

// //   // Download saved PDF
// //   const downloadSavedPDF = async (pdfId, fileName) => {
// //     try {
// //       const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`, {
// //         method: 'GET',
// //         headers: {
// //           ...(token && { 'Authorization': `Bearer ${token}` })
// //         }
// //       });

// //       if (!response.ok) {
// //         throw new Error(`HTTP error! status: ${response.status}`);
// //       }

// //       const blob = await response.blob();
// //       const url = window.URL.createObjectURL(blob);
// //       const link = document.createElement('a');
// //       link.href = url;
// //       link.download = fileName;
// //       document.body.appendChild(link);
// //       link.click();
// //       document.body.removeChild(link);
// //       window.URL.revokeObjectURL(url);

// //       toast.success('PDF downloaded successfully!');
// //     } catch (error) {
// //       console.error('Error downloading PDF:', error);
// //       toast.error(`Failed to download PDF: ${error.message}`);
// //     }
// //   };

// //   // Delete saved PDF
// //   const deleteSavedPDF = async (pdfId) => {
// //     if (!window.confirm('Are you sure you want to delete this PDF?')) {
// //       return;
// //     }

// //     try {
// //       const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, {
// //         method: 'DELETE',
// //         headers: {
// //           'Content-Type': 'application/json',
// //           ...(token && { 'Authorization': `Bearer ${token}` })
// //         }
// //       });

// //       if (!response.ok) {
// //         throw new Error(`HTTP error! status: ${response.status}`);
// //       }

// //       const data = await response.json();

// //       if (data.status) {
// //         setSavedPDFs(prevPDFs => prevPDFs.filter(pdf => pdf._id !== pdfId));
// //         toast.success('PDF deleted successfully!');
        
// //         // Refresh total PDF count after deletion
// //         await fetchTotalPDFCount();
// //       } else {
// //         throw new Error(data.message || 'Failed to delete PDF');
// //       }
// //     } catch (error) {
// //       console.error('Error deleting PDF:', error);
// //       toast.error(`Failed to delete PDF: ${error.message}`);
// //     }
// //   };

// //   // Handle discount percentage change
// //   const handleDiscountChange = (e) => {
// //     const value = e.target.value;
    
// //     // Allow empty string for clearing the field
// //     if (value === '') {
// //       setDiscountPercentage(0);
// //       return;
// //     }
    
// //     // Convert to number and validate
// //     const numValue = parseFloat(value);
// //     if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
// //       setDiscountPercentage(numValue);
// //     }
// //   };

// //   // Calculate totals for current session only
// //   const calculateCurrentSessionTotals = () => {
// //     if (!currentSessionItems || currentSessionItems.length === 0) {
// //       return {
// //         subtotal: 0,
// //         discount: 0,
// //         discountedAmount: 0,
// //         tax: 0,
// //         total: 0
// //       };
// //     }

// //     const subtotal = currentSessionItems.reduce((sum, item) => {
// //       const quantity = parseFloat(item.quantity) || 0;
// //       const rate = parseFloat(item.rate) || 0;
// //       return sum + (quantity * rate);
// //     }, 0);

// //     const discount = subtotal * (discountPercentage / 100); // Use manual discount percentage
// //     const discountedAmount = subtotal - discount;
// //     const tax = discountedAmount * 0.05; // 5% GST on discounted amount
// //     const total = discountedAmount + tax;

// //     return {
// //       subtotal,
// //       discount,
// //       discountedAmount,
// //       tax,
// //       total
// //     };
// //   };

// //   const currentSessionTotals = calculateCurrentSessionTotals();

// //   // Loading state
// //   if (loading) {
// //     return (
// //       <div className="p-6">
// //         <div className="text-center">
// //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
// //           <p className="text-lg text-gray-600">Loading creation data...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // Error state
// //   if (error) {
// //     return (
// //       <div className="p-6">
// //         <div className="text-center">
// //           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
// //             <strong className="font-bold">Error: </strong>
// //             <span className="block sm:inline">{error}</span>
// //           </div>
// //           <button 
// //             onClick={() => window.location.reload()} 
// //             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
// //           >
// //             Retry
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // No data state
// //   if (!creationData) {
// //     return (
// //       <div className="p-6">
// //         <div className="text-center">
// //           <p className="text-lg text-gray-600">No creation data found</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="p-6 max-w-6xl mx-auto">
// //       <div className="bg-white rounded-lg shadow-lg p-6">
// //         <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
// //           Create Bill for {creationData.name}
// //         </h1>
  
// //         {/* Invoice Information */}
// //         <div className="mb-6 p-4 bg-gray-50 rounded-lg">
// //           <h2 className="text-lg font-semibold mb-3">Invoice Information</h2>
// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Invoice Number
// //               </label>
// //               <input
// //                 type="text"
// //                 value={invoiceData.invoiceNumber}
// //                 onChange={(e) => setInvoiceData({...invoiceData, invoiceNumber: e.target.value})}
// //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// //                 placeholder="Auto-generated based on existing PDFs"
// //               />
// //               <p className="text-xs text-gray-500 mt-1">
// //                 Total PDFs: {totalPDFCount} | Next: {totalPDFCount + 1}
// //               </p>
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Discount Percentage (%)
// //               </label>
// //               <input
// //                 type="number"
// //                 min="0"
// //                 max="100"
// //                 step="0.1"
// //                 value={discountPercentage}
// //                 onChange={handleDiscountChange}
// //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// //                 placeholder="5.0"
// //               />
// //             </div>
// //             <div className="flex items-center">
// //               <div className="text-sm text-gray-600">
// //                 <p>Current discount: <strong>{discountPercentage}%</strong></p>
// //                 <p className="text-xs">Range: 0% - 100%</p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
  
// //         {/* Creation Details */}
// //         <div className="mb-6 p-4 bg-blue-50 rounded-lg">
// //           <h2 className="text-lg font-semibold mb-3">Creation Details</h2>
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //             <div>
// //               <p><strong>Name:</strong> {creationData.name}</p>
// //               <p><strong>Address:</strong> {creationData.address}</p>
// //             </div>
// //             <div>
// //               <p><strong>GST No:</strong> {creationData.gstno}</p>
// //               <p><strong>PAN No:</strong> {creationData.panno}</p>
// //               <p><strong>State:</strong> {creationData.state}</p>
// //             </div>
// //           </div>
// //         </div>
  
// //         {/* Add New Item */}
// //         <div className="mb-6 p-4 bg-green-50 rounded-lg">
// //           <h2 className="text-lg font-semibold mb-3">Add Item to Current Bill</h2>
// //           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Description
// //               </label>
// //               <input
// //                 type="text"
// //                 value={newItem.description}
// //                 onChange={(e) => setNewItem({...newItem, description: e.target.value})}
// //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// //                 placeholder="Item description"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Quantity
// //               </label>
// //               <input
// //                 type="number"
// //                 min="0"
// //                 step="1"
// //                 value={newItem.quantity}
// //                 onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
// //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// //                 placeholder="0"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-1">
// //                 Rate
// //               </label>
// //               <input
// //                 type="number"
// //                 min="0"
// //                 step="0.01"
// //                 value={newItem.rate}
// //                 onChange={(e) => setNewItem({...newItem, rate: e.target.value})}
// //                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
// //                 placeholder="0.00"
// //               />
// //             </div>
// //             <div className="flex flex-col gap-2">
// //               <button
// //                 onClick={() => addItem(false)}
// //                 disabled={pdfLoading}
// //                 className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200"
// //               >
// //                 Add to Current Bill
// //               </button>
// //               <button
// //                 onClick={() => addItem(true)}
// //                 disabled={pdfLoading}
// //                 className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200 text-sm"
// //               >
// //                 {pdfLoading ? 'Processing...' : 'Add & Generate PDF'}
// //               </button>
// //             </div>
// //           </div>
// //         </div>
  
// //         {/* Current Session Items */}
// //         <div className="mb-6">
// //           <h2 className="text-lg font-semibold mb-3 text-green-700">Current Bill Items</h2>
// //           <div className="overflow-x-auto">
// //             <table className="min-w-full bg-white border border-gray-300">
// //               <thead className="bg-green-50">
// //                 <tr>
// //                   <th className="px-4 py-2 border-b text-left">Description</th>
// //                   <th className="px-4 py-2 border-b text-center">Quantity</th>
// //                   <th className="px-4 py-2 border-b text-center">Rate</th>
// //                   <th className="px-4 py-2 border-b text-right">Amount</th>
// //                   <th className="px-4 py-2 border-b text-center">Action</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {currentSessionItems.length > 0 ? (
// //                   currentSessionItems.map((item, index) => (
// //                     <tr key={item.id || index} className="hover:bg-gray-50">
// //                       <td className="px-4 py-2 border-b">{item.description || ''}</td>
// //                       <td className="px-4 py-2 border-b text-center">{parseFloat(item.quantity || 0).toFixed(2)}</td>
// //                       <td className="px-4 py-2 border-b text-center">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
// //                       <td className="px-4 py-2 border-b text-right">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
// //                       <td className="px-4 py-2 border-b text-center">
// //                         <button
// //                           onClick={() => removeItem(item.id, index)}
// //                           className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm transition duration-200"
// //                         >
// //                           Remove
// //                         </button>
// //                       </td>
// //                     </tr>
// //                   ))
// //                 ) : (
// //                   <tr>
// //                     <td colSpan="5" className="px-4 py-8 text-center text-gray-500 italic">
// //                       No items in current bill. Use the form above to add items to this invoice.
// //                     </td>
// //                   </tr>
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
  
// //         {/* Current Session Totals Summary */}
// //         {currentSessionItems.length > 0 && (
// //           <div className="mb-6 p-4 bg-green-50 rounded-lg">
// //             <h2 className="text-lg font-semibold mb-3">Current Bill Summary</h2>
// //             <div className="space-y-2">
// //               <div className="flex justify-between">
// //                 <span>Subtotal:</span>
// //                 <span>Rs. {currentSessionTotals.subtotal.toFixed(2)}</span>
// //               </div>
// //               <div className="flex justify-between text-red-600">
// //                 <span>Discount ({discountPercentage}%):</span>
// //                 <span>- Rs. {currentSessionTotals.discount.toFixed(2)}</span>
// //               </div>
// //               <div className="flex justify-between">
// //                 <span>Amount after Discount:</span>
// //                 <span>Rs. {currentSessionTotals.discountedAmount.toFixed(2)}</span>
// //               </div>
// //               <div className="flex justify-between">
// //                 <span>GST (5%):</span>
// //                 <span>Rs. {currentSessionTotals.tax.toFixed(2)}</span>
// //               </div>
// //               <div className="flex justify-between text-lg font-bold border-t pt-2">
// //                 <span>Total Amount:</span>
// //                 <span>Rs. {currentSessionTotals.total.toFixed(2)}</span>
// //               </div>
// //             </div>
// //           </div>
// //         )}
  
// //         {/* Generate PDF Button */}
// //         <div className="text-center mb-6">
// //           {currentSessionItems.length > 0 ? (
// //             <button
// //               onClick={generatePDFForCurrentSession}
// //               disabled={pdfLoading}
// //               className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition duration-200"
// //             >
// //               {pdfLoading ? 'Generating PDF...' : 'Generate & Download Current Bill PDF'}
// //             </button>
// //           ) : (
// //             <button
// //               disabled
// //               className="bg-gray-400 text-gray-200 cursor-not-allowed px-8 py-3 rounded-lg font-semibold"
// //             >
// //               Add items to current bill to generate PDF
// //             </button>
// //           )}
// //           {currentSessionItems.length === 0 && (
// //             <p className="text-sm text-gray-500 mt-2">
// //               Please add at least one item to current bill before generating the PDF
// //             </p>
// //           )}
// //         </div>
  
// //         {/* Historical Items Toggle */}
// //         {allHistoricalItems.length > 0 && (
// //           <div className="mb-6">
// //             <button
// //               onClick={() => setShowHistoricalItems(!showHistoricalItems)}
// //               className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition duration-200"
// //             >
// //               {showHistoricalItems ? 'Hide' : 'Show'} Historical Items ({allHistoricalItems.length})
// //             </button>
            
// //             {showHistoricalItems && (
// //               <div className="mt-4 p-4 bg-gray-50 rounded-lg">
// //                 <h3 className="text-md font-semibold mb-3 text-gray-700">Historical Items (Reference Only)</h3>
// //                 <div className="overflow-x-auto">
// //                   <table className="min-w-full bg-white border border-gray-300">
// //                     <thead className="bg-gray-100">
// //                       <tr>
// //                         <th className="px-4 py-2 border-b text-left">Description</th>
// //                         <th className="px-4 py-2 border-b text-center">Quantity</th>
// //                         <th className="px-4 py-2 border-b text-center">Rate</th>
// //                         <th className="px-4 py-2 border-b text-right">Amount</th>
// //                         <th className="px-4 py-2 border-b text-center">Date Added</th>
// //                       </tr>
// //                     </thead>
// //                     <tbody>
// //                       {allHistoricalItems.map((item, index) => (
// //                         <tr key={item.id || index} className="hover:bg-gray-50">
// //                           <td className="px-4 py-2 border-b">{item.description || ''}</td>
// //                           <td className="px-4 py-2 border-b text-center">{parseFloat(item.quantity || 0).toFixed(2)}</td>
// //                           <td className="px-4 py-2 border-b text-center">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
// //                           <td className="px-4 py-2 border-b text-right">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
// //                           <td className="px-4 py-2 border-b text-center text-sm text-gray-500">
// //                             {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
// //                           </td>
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
// //                 </div>
// //                 <p className="text-sm text-gray-500 mt-2 italic">
// //                   * These are historical items from previous bills and are not included in the current bill
// //                 </p>
// //               </div>
// //             )}
// //           </div>
// //         )}
  
// //         {/* Saved PDFs Section */}
// //         {savedPDFs.length > 0 && (
// //           <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
// //             <h2 className="text-lg font-semibold mb-3">Saved PDFs</h2>
// //             <div className="space-y-2">
// //               {savedPDFs.map((pdf) => (
// //                 <div key={pdf._id} className="flex items-center justify-between p-3 bg-white rounded border">
// //                   <div>
// //                     <p className="font-medium">{pdf.fileName}</p>
// //                     <p className="text-sm text-gray-500">
// //                       Size: {(pdf.fileSize / 1024).toFixed(2)} KB | 
// //                       Created: {new Date(pdf.createdAt).toLocaleDateString()}
// //                     </p>
// //                   </div>
// //                   <div className="flex gap-2">
// //                     <button
// //                       onClick={() => downloadSavedPDF(pdf._id, pdf.fileName)}
// //                       className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition duration-200"
// //                     >
// //                       Download
// //                     </button>
// //                     <button
// //                       onClick={() => deleteSavedPDF(pdf._id)}
// //                       className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition duration-200"
// //                     >
// //                       Delete
// //                     </button>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );



// //   };
  
// //   export default CreateBilling;




// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import { backendUrl } from '../App';

// // Currency formatting function
// const formatCurrency = (amount) => {
//   return `Rs. ${parseFloat(amount).toFixed(2)}`;
// };

// // Date formatting function
// const formatDate = (dateString) => {
//   if (!dateString) return 'N/A';
//   return new Date(dateString).toLocaleDateString();
// };

// // Main CreateBilling Component
// const CreateBilling = ({ token }) => {
//   const location = useLocation();
//   const { creationId, creationName } = location.state || {};
  
//   const [creationData, setCreationData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [invoiceData, setInvoiceData] = useState({
//     invoiceNumber: ``,
//   });
  
//   // Current session items (for current billing)
//   const [currentSessionItems, setCurrentSessionItems] = useState([]);
//   // All historical items (for display/reference)
//   const [allHistoricalItems, setAllHistoricalItems] = useState([]);
//   const [savedPDFs, setSavedPDFs] = useState([]);
//   const [pdfLoading, setPdfLoading] = useState(false);
//   const [totalPDFCount, setTotalPDFCount] = useState(0);
//   const [showHistoricalItems, setShowHistoricalItems] = useState(false);

//   // Manual discount state
//   const [discountPercentage, setDiscountPercentage] = useState(5); // Default 5%

//  const [newItem, setNewItem] = useState({
//   description: '',
//   quantity: '',
//   rate: '',
//   date: new Date().toISOString().split('T')[0] // Default to today's date
// });

//   // Function to generate next invoice number based on existing PDFs
//   const generateNextInvoiceNumber = (pdfCount) => {
//     const nextNumber = pdfCount + 1;
//     return `BILL NO.${nextNumber}`;
//   };

//   // Fetch creation data from API
//   useEffect(() => {
//     const fetchCreationData = async () => {
//       if (!creationId) {
//         setError('Creation ID is required');
//         setLoading(false);
//         return;
//       }

//       try {
//         setLoading(true);
//         setError(null);

//         const response = await fetch(`${backendUrl}/creation/singleCr/${creationId}`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             ...(token && { 'Authorization': `Bearer ${token}` })
//           }
//         });

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }

//         const data = await response.json();

//         if (data.status && data.creationdata) {
//           setCreationData(data.creationdata);
//           // Fetch historical items for reference
//           await fetchHistoricalItems(creationId);
//           // Fetch total PDF count first, then fallback to creation-specific count
//           await fetchTotalPDFCount();
//         } else {
//           throw new Error(data.message || 'Failed to fetch creation data');
//         }
//       } catch (error) {
//         console.error('Error fetching creation data:', error);
//         setError(error.message || 'Failed to fetch creation data');
//         toast.error(`Failed to fetch creation data: ${error.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCreationData();
//   }, [creationId, token]);

//   // Fetch historical items for reference only
//   const fetchHistoricalItems = async (creationId) => {
//     try {
//       const response = await fetch(`${backendUrl}/items/creation/${creationId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           ...(token && { 'Authorization': `Bearer ${token}` })
//         }
//       });

//       if (response.ok) {
//         const data = await response.json();
//         if (data.status && data.data) {
//           const formattedItems = data.data.map(item => ({
//             id: item._id,
//             _id: item._id,
//             description: item.itemName,
//             quantity: item.quantity,
//             rate: item.rate,
//             date: item.date,
//             createdAt: item.createdAt
//           }));
//           setAllHistoricalItems(formattedItems);
//         }
//       }
//     } catch (error) {
//       console.error('Error fetching historical items:', error);
//     }
//   };

//   // Fetch total PDF count from backend - FIXED VERSION
//   const fetchTotalPDFCount = async () => {
//     try {
//       const response = await fetch(`${backendUrl}/pdf/count`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           ...(token && { 'Authorization': `Bearer ${token}` })
//         }
//       });
      
//       console.log('Fetching total PDF count from backend...');

//       if (response.ok) {
//         const data = await response.json();
//         console.log('PDF count response:', data);
        
//         if (data.status && data.data) {
//           setTotalPDFCount(data.data.totalPDFs);
//           // Generate next invoice number based on total PDF count
//           const nextInvoiceNumber = generateNextInvoiceNumber(data.data.totalPDFs);
//           setInvoiceData(prev => ({
//             ...prev,
//             invoiceNumber: nextInvoiceNumber
//           }));
//         }
//       } else {
//         console.error('Failed to fetch total PDF count');
//         // Fallback to creation-specific count
//         await fetchSavedPDFs(creationId);
//       }
//     } catch (error) {
//       console.error('Error fetching total PDF count:', error);
//       // Fallback to creation-specific count
//       await fetchSavedPDFs(creationId);
//     }
//   };

//   // Fetch saved PDFs for the creation and set invoice number
//   const fetchSavedPDFs = async (creationId) => {
//     try {
//       const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           ...(token && { 'Authorization': `Bearer ${token}` })
//         }
//       });

//       if (response.ok) {
//         const data = await response.json();
//         if (data.status && data.data) {
//           setSavedPDFs(data.data);
//           // Only set invoice number if totalPDFCount is not already set
//           if (totalPDFCount === 0) {
//             // Auto-generate next invoice number based on PDF count
//             const nextInvoiceNumber = generateNextInvoiceNumber(data.data.length);
//             setInvoiceData(prev => ({
//               ...prev,
//               invoiceNumber: nextInvoiceNumber
//             }));
//           }
//         } else {
//           // If no PDFs exist and totalPDFCount is not set, start with BILL NO.1
//           if (totalPDFCount === 0) {
//             const nextInvoiceNumber = generateNextInvoiceNumber(0);
//             setInvoiceData(prev => ({
//               ...prev,
//               invoiceNumber: nextInvoiceNumber
//             }));
//           }
//         }
//       }
//     } catch (error) {
//       console.error('Error fetching saved PDFs:', error);
//       // If error occurs and totalPDFCount is not set, still set a default invoice number
//       if (totalPDFCount === 0) {
//         const nextInvoiceNumber = generateNextInvoiceNumber(0);
//         setInvoiceData(prev => ({
//           ...prev,
//           invoiceNumber: nextInvoiceNumber
//         }));
//       }
//     }
//   };



// const addItem = async (generatePDF = false) => {
//   // Validate all fields
//   const description = newItem.description?.trim();
//   const quantity = parseFloat(newItem.quantity);
//   const rate = parseFloat(newItem.rate);
//   const itemDate = newItem.date;

//   if (!description) {
//     toast.error('Please enter item description');
//     return;
//   }
//   if (!newItem.quantity || quantity <= 0) {
//     toast.error('Please enter a valid quantity greater than 0');
//     return;
//   }
//   if (!newItem.rate || rate <= 0) {
//     toast.error('Please enter a valid rate greater than 0');
//     return;
//   }
//   if (!itemDate) {
//     toast.error('Please select a date');
//     return;
//   }

//   try {
//     setPdfLoading(generatePDF);
    
//     if (generatePDF) {
//       // For PDF generation, send current session items to backend
//       const response = await fetch(`${backendUrl}/items/addWithCurrentSessionPdf`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           ...(token && { 'Authorization': `Bearer ${token}` })
//         },
//         body: JSON.stringify({
//           creationId: creationId,
//           itemName: description,
//           quantity: quantity,
//           rate: rate,
//           currentSessionItems: currentSessionItems,
//           invoiceNumber: invoiceData.invoiceNumber,
//           discountPercentage: discountPercentage,
//           date: itemDate // Include date in the request
//         })
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();

//       if (data.status) {
//         // Add item to current session
//         const itemToAdd = {
//           id: Date.now(), // Temporary ID for new session items
//           description: description,
//           quantity: quantity,
//           rate: rate,
//           date: itemDate, // Include date
//           isCurrentSession: true
//         };

//         setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
//         setNewItem({
//           description: '',
//           quantity: '',
//           rate: '',
//           date: new Date().toISOString().split('T')[0] // Reset to today's date
//         });

//         if (data.pdfGenerated) {
//           toast.success('Item added and PDF generated successfully!');
//           // Refresh total PDF count and invoice number
//           await fetchTotalPDFCount();
//           await fetchSavedPDFs(creationId);
//         } else if (data.pdfError) {
//           toast.warning(`Item added but PDF generation failed: ${data.pdfError}`);
//         } else {
//           toast.success('Item added successfully!');
//         }
//       } else {
//         throw new Error(data.message || 'Failed to add item');
//       }
//     } else {
//       // Just add to current session without backend call
//       const itemToAdd = {
//         id: Date.now(), // Temporary ID for new session items
//         description: description,
//         quantity: quantity,
//         rate: rate,
//         date: itemDate, // Include date
//         isCurrentSession: true
//       };

//       setCurrentSessionItems(prevItems => [...prevItems, itemToAdd]);
//       setNewItem({
//         description: '',
//         quantity: '',
//         rate: '',
//         date: new Date().toISOString().split('T')[0] // Reset to today's date
//       });
//       toast.success('Item added to current session!');
//     }
//   } catch (error) {
//     console.error('Error adding item:', error);
//     toast.error(`Failed to add item: ${error.message}`);
//   } finally {
//     setPdfLoading(false);
//   }
// };

// // 3. Update the generatePDFForCurrentSession function to include invoiceDate
// const generatePDFForCurrentSession = async () => {
//   if (!currentSessionItems || currentSessionItems.length === 0) {
//     toast.error('Please add at least one item to current session before generating PDF');
//     return;
//   }

//   try {
//     setPdfLoading(true);
    
//     // Use the most recent item's date as invoice date
//     const mostRecentDate = currentSessionItems.length > 0 ? 
//       currentSessionItems[currentSessionItems.length - 1].date : 
//       new Date().toISOString().split('T')[0];
    
//     const response = await fetch(`${backendUrl}/pdf/generateCurrentSession`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         ...(token && { 'Authorization': `Bearer ${token}` })
//       },
//       body: JSON.stringify({
//         creationId: creationId,
//         invoiceNumber: invoiceData.invoiceNumber,
//         currentSessionItems: currentSessionItems,
//         discountPercentage: discountPercentage,
//         invoiceDate: mostRecentDate // Include invoice date
//       })
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     // Get the PDF as blob
//     const blob = await response.blob();
    
//     // Create download link
//     const url = window.URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = `invoice-${creationData.name.replace(/\s+/g, '-')}-${mostRecentDate}.pdf`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//     window.URL.revokeObjectURL(url);

//     toast.success('PDF generated and downloaded successfully!');
    
//     // Clear current session items after successful PDF generation
//     setCurrentSessionItems([]);
    
//     // Refresh total PDF count and saved PDFs list
//     await fetchTotalPDFCount();
//     await fetchSavedPDFs(creationId);
    
//   } catch (error) {
//     console.error('Error generating PDF:', error);
//     toast.error(`Failed to generate PDF: ${error.message}`);
//   } finally {
//     setPdfLoading(false);
//   }
// };


// // ✅ ADD: Function to add item without PDF (regular add)
// const addItemOnly = async () => {
//   const description = newItem.description?.trim();
//   const quantity = parseFloat(newItem.quantity);
//   const rate = parseFloat(newItem.rate);
//   const itemDate = newItem.date;

//   if (!description) {
//     toast.error('Please enter item description');
//     return;
//   }
//   if (!newItem.quantity || quantity <= 0) {
//     toast.error('Please enter a valid quantity greater than 0');
//     return;
//   }
//   if (!newItem.rate || rate <= 0) {
//     toast.error('Please enter a valid rate greater than 0');
//     return;
//   }
//   if (!itemDate) {
//     toast.error('Please select a date for the item');
//     return;
//   }

//   try {
//     const response = await fetch(`${backendUrl}/items/add`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         ...(token && { 'Authorization': `Bearer ${token}` })
//       },
//       body: JSON.stringify({
//         creationId: creationId,
//         itemName: description,
//         quantity: quantity,
//         rate: rate,
//         invoiceDate: itemDate // ✅ Use invoiceDate to match backend
//       })
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     const data = await response.json();

//     if (data.status) {
//       // Reset form
//       setNewItem({
//         description: '',
//         quantity: '',
//         rate: '',
//         date: new Date().toISOString().split('T')[0],
//       });
      
//       // Refresh historical items
//       await fetchHistoricalItems(creationId);
      
//       toast.success('Item saved successfully!');
//     } else {
//       throw new Error(data.message || 'Failed to add item');
//     }
//   } catch (error) {
//     console.error('Error adding item:', error);
//     toast.error(`Failed to add item: ${error.message}`);
//   }
// };

//   // Remove item from current session
//   const removeItem = (itemId, index) => {
//     setCurrentSessionItems(prevItems => prevItems.filter((_, i) => i !== index));
//     toast.success('Item removed from current session!');
//   };


//   // Download saved PDF
//   const downloadSavedPDF = async (pdfId, fileName) => {
//     try {
//       const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`, {
//         method: 'GET',
//         headers: {
//           ...(token && { 'Authorization': `Bearer ${token}` })
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.download = fileName;
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       window.URL.revokeObjectURL(url);

//       toast.success('PDF downloaded successfully!');
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       toast.error(`Failed to download PDF: ${error.message}`);
//     }
//   };

//   // Delete saved PDF
//   const deleteSavedPDF = async (pdfId) => {
//     if (!window.confirm('Are you sure you want to delete this PDF?')) {
//       return;
//     }

//     try {
//       const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, {
//         method: 'DELETE',
//         headers: {
//           'Content-Type': 'application/json',
//           ...(token && { 'Authorization': `Bearer ${token}` })
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();

//       if (data.status) {
//         setSavedPDFs(prevPDFs => prevPDFs.filter(pdf => pdf._id !== pdfId));
//         toast.success('PDF deleted successfully!');
        
//         // Refresh total PDF count after deletion
//         await fetchTotalPDFCount();
//       } else {
//         throw new Error(data.message || 'Failed to delete PDF');
//       }
//     } catch (error) {
//       console.error('Error deleting PDF:', error);
//       toast.error(`Failed to delete PDF: ${error.message}`);
//     }
//   };

//   // Handle discount percentage change
//   const handleDiscountChange = (e) => {
//     const value = e.target.value;
    
//     // Allow empty string for clearing the field
//     if (value === '') {
//       setDiscountPercentage(0);
//       return;
//     }
    
//     // Convert to number and validate
//     const numValue = parseFloat(value);
//     if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
//       setDiscountPercentage(numValue);
//     }
//   };

//   // Calculate totals for current session only
//   const calculateCurrentSessionTotals = () => {
//     if (!currentSessionItems || currentSessionItems.length === 0) {
//       return {
//         subtotal: 0,
//         discount: 0,
//         discountedAmount: 0,
//         tax: 0,
//         total: 0
//       };
//     }

//     const subtotal = currentSessionItems.reduce((sum, item) => {
//       const quantity = parseFloat(item.quantity) || 0;
//       const rate = parseFloat(item.rate) || 0;
//       return sum + (quantity * rate);
//     }, 0);

//     const discount = subtotal * (discountPercentage / 100); // Use manual discount percentage
//     const discountedAmount = subtotal - discount;
//     const tax = discountedAmount * 0.05; // 5% GST on discounted amount
//     const total = discountedAmount + tax;

//     return {
//       subtotal,
//       discount,
//       discountedAmount,
//       tax,
//       total
//     };
//   };

//   const currentSessionTotals = calculateCurrentSessionTotals();

//   // Loading state
//   if (loading) {
//     return (
//       <div className="p-6">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <p className="text-lg text-gray-600">Loading creation data...</p>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div className="p-6">
//         <div className="text-center">
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
//             <strong className="font-bold">Error: </strong>
//             <span className="block sm:inline">{error}</span>
//           </div>
//           <button 
//             onClick={() => window.location.reload()} 
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // No data state
//   if (!creationData) {
//     return (
//       <div className="p-6">
//         <div className="text-center">
//           <p className="text-lg text-gray-600">No creation data found</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <div className="bg-white rounded-lg shadow-lg p-6">
//         <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
//           Create Bill for {creationData.name}
//         </h1>
  
//         {/* Invoice Information */}
//         <div className="mb-6 p-4 bg-gray-50 rounded-lg">
//           <h2 className="text-lg font-semibold mb-3">Invoice Information</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Invoice Number
//               </label>
//               <input
//                 type="text"
//                 value={invoiceData.invoiceNumber}
//                 onChange={(e) => setInvoiceData({...invoiceData, invoiceNumber: e.target.value})}
//                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="Auto-generated based on existing PDFs"
//               />
//               <p className="text-xs text-gray-500 mt-1">
//                 Total PDFs: {totalPDFCount} | Next: {totalPDFCount + 1}
//               </p>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Discount Percentage (%)
//               </label>
//               <input
//                 type="number"
//                 min="0"
//                 max="100"
//                 step="0.1"
//                 value={discountPercentage}
//                 onChange={handleDiscountChange}
//                 className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                 placeholder="5.0"
//               />
//             </div>
//             <div className="flex items-center">
//               <div className="text-sm text-gray-600">
//                 <p>Current discount: <strong>{discountPercentage}%</strong></p>
//                 <p className="text-xs">Range: 0% - 100%</p>
//               </div>
//             </div>
//           </div>
//         </div>
  
//         {/* Creation Details */}
//         <div className="mb-6 p-4 bg-blue-50 rounded-lg">
//           <h2 className="text-lg font-semibold mb-3">Creation Details</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <p><strong>Name:</strong> {creationData.name}</p>
//               <p><strong>Address:</strong> {creationData.address}</p>
//             </div>
//             <div>
//               <p><strong>GST No:</strong> {creationData.gstno}</p>
//               <p><strong>PAN No:</strong> {creationData.panno}</p>
//               <p><strong>State:</strong> {creationData.state}</p>
//             </div>
//           </div>
//         </div>
  
//         {/* Add New Item */}<div className="mb-6 p-4 bg-green-50 rounded-lg">
//   <h2 className="text-lg font-semibold mb-3">Add Item to Current Bill</h2>
//   <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Description
//       </label>
//       <input
//         type="text"
//         value={newItem.description}
//         onChange={(e) => setNewItem({...newItem, description: e.target.value})}
//         className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//         placeholder="Item description"
//       />
//     </div>
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Quantity
//       </label>
//       <input
//         type="number"
//         min="0"
//         step="1"
//         value={newItem.quantity}
//         onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
//         className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//         placeholder="0"
//       />
//     </div>
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Rate
//       </label>
//       <input
//         type="number"
//         min="0"
//         step="0.01"
//         value={newItem.rate}
//         onChange={(e) => setNewItem({...newItem, rate: e.target.value})}
//         className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//         placeholder="0.00"
//       />
//     </div>
//     <div>
//       <label className="block text-sm font-medium text-gray-700 mb-1">
//         Date
//       </label>
//       <input
//         type="date"
//         value={newItem.date}
//         onChange={(e) => setNewItem({...newItem, date: e.target.value})}
//         className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//       />
//     </div>
//     <div className="flex flex-col gap-2">
//       <button
//         onClick={() => addItem(false)}
//         disabled={pdfLoading}
//         className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200"
//       >
//         Add to Current Bill
//       </button>
//       <button
//         onClick={() => addItem(true)}
//         disabled={pdfLoading}
//         className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md transition duration-200 text-sm"
//       >
//         {pdfLoading ? 'Processing...' : 'Add & Generate PDF'}
//       </button>
//     </div>
//   </div>
// </div>

//         {/* Current Session Items */}
//        <div className="overflow-x-auto">
//   <table className="min-w-full bg-white border border-gray-300">
//     <thead className="bg-green-50">
//       <tr>
//         <th className="px-4 py-2 border-b text-left">Description</th>
//         <th className="px-4 py-2 border-b text-center">Quantity</th>
//         <th className="px-4 py-2 border-b text-center">Rate</th>
//         <th className="px-4 py-2 border-b text-center">Date</th>
//         <th className="px-4 py-2 border-b text-right">Amount</th>
//         <th className="px-4 py-2 border-b text-center">Action</th>
//       </tr>
//     </thead>
//     <tbody>
//       {currentSessionItems.length > 0 ? (
//         currentSessionItems.map((item, index) => (
//           <tr key={item.id || index} className="hover:bg-gray-50">
//             <td className="px-4 py-2 border-b">{item.description || ''}</td>
//             <td className="px-4 py-2 border-b text-center">{parseFloat(item.quantity || 0).toFixed(2)}</td>
//             <td className="px-4 py-2 border-b text-center">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
//             <td className="px-4 py-2 border-b text-center">
//               {item.date ? new Date(item.date).toLocaleDateString() : 'N/A'}
//             </td>
//             <td className="px-4 py-2 border-b text-right">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
//             <td className="px-4 py-2 border-b text-center">
//               <button
//                 onClick={() => removeItem(item.id, index)}
//                 className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm transition duration-200"
//               >
//                 Remove
//               </button>
//             </td>
//           </tr>
//         ))
//       ) : (
//         <tr>
//           <td colSpan="6" className="px-4 py-8 text-center text-gray-500 italic">
//             No items in current bill. Use the form above to add items to this invoice.
//           </td>
//         </tr>
//       )}
//     </tbody>
//   </table>
// </div>
//         {/* Current Session Totals Summary */}
//         {currentSessionItems.length > 0 && (
//           <div className="mb-6 p-4 bg-green-50 rounded-lg">
//             <h2 className="text-lg font-semibold mb-3">Current Bill Summary</h2>
//             <div className="space-y-2">
//               <div className="flex justify-between">
//                 <span>Subtotal:</span>
//                 <span>Rs. {currentSessionTotals.subtotal.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between text-red-600">
//                 <span>Discount ({discountPercentage}%):</span>
//                 <span>- Rs. {currentSessionTotals.discount.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Amount after Discount:</span>
//                 <span>Rs. {currentSessionTotals.discountedAmount.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>GST (5%):</span>
//                 <span>Rs. {currentSessionTotals.tax.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between text-lg font-bold border-t pt-2">
//                 <span>Total Amount:</span>
//                 <span>Rs. {currentSessionTotals.total.toFixed(2)}</span>
//               </div>
//             </div>
//           </div>
//         )}
  
//         {/* Generate PDF Button */}
//         <div className="text-center mb-6">
//           {currentSessionItems.length > 0 ? (
//             <button
//               onClick={generatePDFForCurrentSession}
//               disabled={pdfLoading}
//               className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition duration-200"
//             >
//               {pdfLoading ? 'Generating PDF...' : 'Generate & Download Current Bill PDF'}
//             </button>
//           ) : (
//             <button
//               disabled
//               className="bg-gray-400 text-gray-200 cursor-not-allowed px-8 py-3 rounded-lg font-semibold"
//             >
//               Add items to current bill to generate PDF
//             </button>
//           )}
//           {currentSessionItems.length === 0 && (
//             <p className="text-sm text-gray-500 mt-2">
//               Please add at least one item to current bill before generating the PDF
//             </p>
//           )}
//         </div>
  
//         {/* Historical Items Toggle */}
//         {allHistoricalItems.length > 0 && (
//           <div className="mb-6">
//             <button
//               onClick={() => setShowHistoricalItems(!showHistoricalItems)}
//               className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition duration-200"
//             >
//               {showHistoricalItems ? 'Hide' : 'Show'} Historical Items ({allHistoricalItems.length})
//             </button>
            
//             {showHistoricalItems && (
//               <div className="mt-4 p-4 bg-gray-50 rounded-lg">
//                 <h3 className="text-md font-semibold mb-3 text-gray-700">Historical Items (Reference Only)</h3>
//                 <div className="overflow-x-auto">
//                   <table className="min-w-full bg-white border border-gray-300">
//                     <thead className="bg-gray-100">
//                       <tr>
//                         <th className="px-4 py-2 border-b text-left">Description</th>
//                         <th className="px-4 py-2 border-b text-center">Quantity</th>
//                         <th className="px-4 py-2 border-b text-center">Rate</th>
//                         <th className="px-4 py-2 border-b text-right">Amount</th>
//                         <th className="px-4 py-2 border-b text-center">Date Added</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {allHistoricalItems.map((item, index) => (
//                         <tr key={item.id || index} className="hover:bg-gray-50">
//                           <td className="px-4 py-2 border-b">{item.description || ''}</td>
//                           <td className="px-4 py-2 border-b text-center">{parseFloat(item.quantity || 0).toFixed(2)}</td>
//                           <td className="px-4 py-2 border-b text-center">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
//                           <td className="px-4 py-2 border-b text-right">Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}</td>
//                           <td className="px-4 py-2 border-b text-center text-sm text-gray-500">
//                             {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//                 <p className="text-sm text-gray-500 mt-2 italic">
//                   * These are historical items from previous bills and are not included in the current bill
//                 </p>
//               </div>
//             )}
//           </div>
//         )}
  
//         {/* Saved PDFs Section */}
//         {savedPDFs.length > 0 && (
//           <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
//             <h2 className="text-lg font-semibold mb-3">Saved PDFs</h2>
//             <div className="space-y-2">
//               {savedPDFs.map((pdf) => (
//                 <div key={pdf._id} className="flex items-center justify-between p-3 bg-white rounded border">
//                   <div>
//                     <p className="font-medium">{pdf.fileName}</p>
//                     <p className="text-sm text-gray-500">
//                       Size: {(pdf.fileSize / 1024).toFixed(2)} KB | 
//                       Created: {new Date(pdf.createdAt).toLocaleDateString()}
//                     </p>
//                   </div>
//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => downloadSavedPDF(pdf._id, pdf.fileName)}
//                       className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition duration-200"
//                     >
//                       Download
//                     </button>
//                     <button
//                       onClick={() => deleteSavedPDF(pdf._id)}
//                       className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition duration-200"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );



//   };
  
//   export default CreateBilling;







import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { backendUrl } from '../App';

const formatCurrency = (amount) => `Rs. ${parseFloat(amount).toFixed(2)}`;
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString();
};

// ─── Helper: convert YYYY-MM-DD → DD-MM-YYYY for filenames ─────────────────
const formatDateForFilename = (dateString) => {
  if (!dateString) return new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
  // If already in YYYY-MM-DD format, convert to DD-MM-YYYY
  const parts = dateString.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`; // DD-MM-YYYY
  }
  return dateString;
};

// ─── Helper: download a PDF buffer / base64 string ──────────────────────────
const triggerPDFDownload = (base64Data, fileName) => {
  const byteCharacters = atob(base64Data);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: 'application/pdf' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// ─── Reusable Components ────────────────────────────────────────────────────

const SectionCard = ({ title, icon, color = 'gray', children }) => {
  const colors = {
    gray:   'bg-gray-50 border-gray-200',
    blue:   'bg-blue-50 border-blue-200',
    green:  'bg-emerald-50 border-emerald-200',
    purple: 'bg-violet-50 border-violet-200',
    yellow: 'bg-amber-50 border-amber-200',
  };
  return (
    <div className={`rounded-xl border p-5 ${colors[color]}`}>
      {title && (
        <h2 className="text-sm font-bold tracking-widest uppercase text-gray-400 mb-4 flex items-center gap-2">
          {icon && <span>{icon}</span>}
          {title}
        </h2>
      )}
      {children}
    </div>
  );
};

const InputLabel = ({ children }) => (
  <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-1.5">
    {children}
  </label>
);

const StyledInput = ({ className = '', ...props }) => (
  <input
    className={`w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-300
      focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100
      hover:border-gray-300 transition-all duration-200 ${className}`}
    {...props}
  />
);

const Badge = ({ children, color = 'gray' }) => {
  const colors = {
    green: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    red:   'bg-red-100 text-red-600 border-red-200',
    blue:  'bg-blue-100 text-blue-700 border-blue-200',
    gray:  'bg-gray-100 text-gray-600 border-gray-200',
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${colors[color]}`}>
      {children}
    </span>
  );
};

// ─── Main Component ─────────────────────────────────────────────────────────

const CreateBilling = ({ token }) => {
  const location = useLocation();
  const { creationId, creationName } = location.state || {};
  const [sendEmailOption, setSendEmailOption] = useState(true);
  const [creationData, setCreationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [invoiceData, setInvoiceData] = useState({ invoiceNumber: '' });
  const [currentSessionItems, setCurrentSessionItems] = useState([]);
  const [allHistoricalItems, setAllHistoricalItems] = useState([]);
  const [savedPDFs, setSavedPDFs] = useState([]);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [totalPDFCount, setTotalPDFCount] = useState(0);
  const [showHistoricalItems, setShowHistoricalItems] = useState(false);
  const [discountPercentage, setDiscountPercentage] = useState(5);
  const [newItem, setNewItem] = useState({
    description: '',
    quantity: '',
    rate: '',
    date: new Date().toISOString().split('T')[0],
  });

  const generateNextInvoiceNumber = (pdfCount) => `BILL NO.${pdfCount + 1}`;

  useEffect(() => {
    const fetchCreationData = async () => {
      if (!creationId) {
        setError('Creation ID is required. Please go back and click "Create Bill" again.');
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${backendUrl}/creation/singleCr/${creationId}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        if (data.status && data.data) {
          setCreationData(data.data);
          await fetchHistoricalItems(creationId);
          await fetchTotalPDFCount();
        } else throw new Error(data.message || 'Failed to fetch creation data');
      } catch (error) {
        setError(error.message || 'Failed to fetch creation data');
        toast.error(`Failed to fetch creation data: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchCreationData();
  }, [creationId, token]);

  const fetchHistoricalItems = async (creationId) => {
    try {
      const response = await fetch(`${backendUrl}/items/creation/${creationId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      });
      if (response.ok) {
        const data = await response.json();
        if (data.status && data.data) {
          setAllHistoricalItems(data.data.map((item) => ({
            id: item._id, _id: item._id, description: item.itemName,
            quantity: item.quantity, rate: item.rate, date: item.date, createdAt: item.createdAt,
          })));
        }
      }
    } catch (error) { console.error('Error fetching historical items:', error); }
  };

  const fetchTotalPDFCount = async () => {
    try {
      const response = await fetch(`${backendUrl}/pdf/count`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      });
      if (response.ok) {
        const data = await response.json();
        if (data.status && data.data) {
          setTotalPDFCount(data.data.totalPDFs);
          setInvoiceData((prev) => ({ ...prev, invoiceNumber: generateNextInvoiceNumber(data.data.totalPDFs) }));
        }
      } else await fetchSavedPDFs(creationId);
    } catch (error) { await fetchSavedPDFs(creationId); }
  };

  const fetchSavedPDFs = async (creationId) => {
    try {
      const response = await fetch(`${backendUrl}/pdf/creation/${creationId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      });
      if (response.ok) {
        const data = await response.json();
        if (data.status && data.data) {
          setSavedPDFs(data.data);
          if (totalPDFCount === 0) setInvoiceData((prev) => ({ ...prev, invoiceNumber: generateNextInvoiceNumber(data.data.length) }));
        } else if (totalPDFCount === 0) setInvoiceData((prev) => ({ ...prev, invoiceNumber: generateNextInvoiceNumber(0) }));
      }
    } catch (error) {
      if (totalPDFCount === 0) setInvoiceData((prev) => ({ ...prev, invoiceNumber: generateNextInvoiceNumber(0) }));
    }
  };

  const addItemToSession = () => {
    const description = newItem.description?.trim();
    const quantity = parseFloat(newItem.quantity);
    const rate = parseFloat(newItem.rate);
    if (!description) { toast.error('Please enter item description'); return; }
    if (!newItem.quantity || quantity <= 0) { toast.error('Please enter a valid quantity'); return; }
    if (!newItem.rate || rate <= 0) { toast.error('Please enter a valid rate'); return; }
    if (!newItem.date) { toast.error('Please select a date'); return; }
    setCurrentSessionItems((prev) => [...prev, { id: Date.now(), description, quantity, rate, date: newItem.date, isCurrentSession: true }]);
    setNewItem({ description: '', quantity: '', rate: '', date: new Date().toISOString().split('T')[0] });
    toast.success('Item added!');
  };

  // ── FIXED: handles JSON response with base64 PDF ─────────────────────────
  const generatePDFForCurrentSession = async () => {
    if (!currentSessionItems.length) { toast.error('Please add at least one item'); return; }
    if (sendEmailOption && !creationData.email) toast.warning('Email will not be sent - no email address found');
    try {
      setPdfLoading(true);
      const mostRecentDate = currentSessionItems[currentSessionItems.length - 1].date || new Date().toISOString().split('T')[0];

      const response = await fetch(`${backendUrl}/pdf/generateCurrentSession`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
        body: JSON.stringify({
          creationId,
          invoiceNumber: invoiceData.invoiceNumber,
          currentSessionItems,
          discountPercentage,
          invoiceDate: mostRecentDate,
          sendEmail: sendEmailOption,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (!result.status || !result.data?.pdfBase64) {
        throw new Error(result.message || 'Invalid response from server');
      }

      // ── Build filename with DD-MM-YYYY date ────────────────────────────
      const formattedDate = formatDateForFilename(mostRecentDate); // DD-MM-YYYY
      const fileName = result.data.fileName ||
        `invoice-${creationData.name.replace(/\s+/g, '-')}-${formattedDate}.pdf`;

      // ── Decode base64 and trigger download ─────────────────────────────
      triggerPDFDownload(result.data.pdfBase64, fileName);

      // ── Email feedback ─────────────────────────────────────────────────
      if (result.data.email?.sent) {
        toast.success(`PDF generated and emailed to ${result.data.email.recipient}!`);
      } else if (sendEmailOption && result.data.email?.error && result.data.email.error !== 'none') {
        toast.warning(`PDF generated but email failed: ${result.data.email.error}`);
      } else {
        toast.success('PDF generated and downloaded!');
      }

      setCurrentSessionItems([]);
      await fetchTotalPDFCount();
      await fetchSavedPDFs(creationId);
    } catch (error) {
      toast.error(`Failed to generate PDF: ${error.message}`);
    } finally {
      setPdfLoading(false);
    }
  };

  const removeItem = (_, index) => {
    setCurrentSessionItems((prev) => prev.filter((_, i) => i !== index));
    toast.success('Item removed!');
  };

  // ── FIXED: downloadSavedPDF now handles both JSON (base64) and binary ────
  const downloadSavedPDF = async (pdfId, fileName) => {
    try {
      const response = await fetch(`${backendUrl}/pdf/download/${pdfId}`, {
        method: 'GET',
        headers: { ...(token && { Authorization: `Bearer ${token}` }) },
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const contentType = response.headers.get('Content-Type') || '';

      if (contentType.includes('application/pdf')) {
        // Binary PDF stream (original behaviour)
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        // JSON with base64
        const result = await response.json();
        if (!result.status || !result.data?.pdfBase64) throw new Error(result.message || 'Invalid response');
        triggerPDFDownload(result.data.pdfBase64, fileName);
      }

      toast.success('PDF downloaded!');
    } catch (error) { toast.error(`Failed to download PDF: ${error.message}`); }
  };

  const deleteSavedPDF = async (pdfId) => {
    if (!window.confirm('Are you sure you want to delete this PDF?')) return;
    try {
      const response = await fetch(`${backendUrl}/pdf/delete/${pdfId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      if (data.status) {
        setSavedPDFs((prev) => prev.filter((pdf) => pdf._id !== pdfId));
        toast.success('PDF deleted!');
        await fetchTotalPDFCount();
      } else throw new Error(data.message || 'Failed to delete PDF');
    } catch (error) { toast.error(`Failed to delete PDF: ${error.message}`); }
  };

  const handleDiscountChange = (e) => {
    const value = e.target.value;
    if (value === '') { setDiscountPercentage(0); return; }
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) setDiscountPercentage(numValue);
  };

  const calculateCurrentSessionTotals = () => {
    if (!currentSessionItems.length) return { subtotal: 0, discount: 0, discountedAmount: 0, tax: 0, total: 0 };
    const subtotal = currentSessionItems.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0), 0);
    const discount = subtotal * (discountPercentage / 100);
    const discountedAmount = subtotal - discount;
    const tax = discountedAmount * 0.05;
    return { subtotal, discount, discountedAmount, tax, total: discountedAmount + tax };
  };

  const totals = calculateCurrentSessionTotals();

  // ── Loading ──
  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500 text-sm font-medium">Loading creation data...</p>
      </div>
    </div>
  );

  // ── Error ──
  if (error) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg border border-red-100 p-8 max-w-md w-full text-center">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-red-500 text-xl">⚠</span>
        </div>
        <p className="text-red-600 font-semibold mb-2">Something went wrong</p>
        <p className="text-gray-500 text-sm mb-6">{error}</p>
        <button onClick={() => window.location.reload()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200">
          Try Again
        </button>
      </div>
    </div>
  );

  if (!creationData) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
      <p className="text-gray-400 text-sm">No creation data found.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-5">

        {/* ── Page Header ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500" />
          <div className="p-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-blue-500 mb-1">Billing</p>
              <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">
                Create Bill
              </h1>
              <p className="text-sm text-gray-400 mt-0.5">for <span className="font-semibold text-gray-600">{creationData.name}</span></p>
            </div>
            <Badge color="blue">
              Invoice {invoiceData.invoiceNumber}
            </Badge>
          </div>
        </div>

        {/* ── Invoice Info + Creation Details ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Invoice Info */}
          <SectionCard title="Invoice Settings" icon="🧾" color="gray">
            <div className="space-y-4">
              <div>
                <InputLabel>Invoice Number</InputLabel>
                <StyledInput
                  type="text"
                  value={invoiceData.invoiceNumber}
                  onChange={(e) => setInvoiceData({ ...invoiceData, invoiceNumber: e.target.value })}
                  placeholder="Auto-generated"
                />
                <p className="text-xs text-gray-400 mt-1.5">
                  Total PDFs: <span className="font-semibold text-gray-600">{totalPDFCount}</span> &nbsp;|&nbsp; Next: <span className="font-semibold text-gray-600">{totalPDFCount + 1}</span>
                </p>
              </div>
              <div>
                <InputLabel>Discount Percentage (%)</InputLabel>
                <StyledInput
                  type="number" min="0" max="100" step="0.1"
                  value={discountPercentage}
                  onChange={handleDiscountChange}
                  placeholder="5.0"
                />
                <p className="text-xs text-gray-400 mt-1.5">Current: <span className="font-semibold text-gray-600">{discountPercentage}%</span> (0–100)</p>
              </div>
            </div>
          </SectionCard>

          {/* Creation Details */}
          <SectionCard title="Customer Details" icon="👤" color="blue">
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {[
                ['Name', creationData.name],
                ['GST No', creationData.gstno],
                ['Address', creationData.address],
                ['PAN No', creationData.panno],
                ['Email', creationData.email || 'Not provided'],
                ['State', creationData.state],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">{label}</p>
                  <p className="text-gray-700 font-medium mt-0.5 break-words">{value}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* ── Add Item ── */}
        <SectionCard title="Add Item to Current Bill" icon="➕" color="green">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <InputLabel>Description</InputLabel>
              <StyledInput
                type="text"
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                placeholder="Item description"
              />
            </div>
            <div>
              <InputLabel>Quantity</InputLabel>
              <StyledInput
                type="number" min="0" step="1"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                placeholder="0"
              />
            </div>
            <div>
              <InputLabel>Rate (Rs.)</InputLabel>
              <StyledInput
                type="number" min="0" step="0.01"
                value={newItem.rate}
                onChange={(e) => setNewItem({ ...newItem, rate: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div>
              <InputLabel>Date</InputLabel>
              <StyledInput
                type="date"
                value={newItem.date}
                onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
              />
            </div>
          </div>
          <button
            onClick={addItemToSession}
            disabled={pdfLoading}
            className="mt-4 w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed
              text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200 flex items-center gap-2"
          >
            <span>+</span> Add to Current Bill
          </button>
        </SectionCard>

        {/* ── Current Session Table ── */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-bold tracking-widest uppercase text-gray-400">Current Bill Items</h2>
            {currentSessionItems.length > 0 && (
              <Badge color="green">{currentSessionItems.length} item{currentSessionItems.length !== 1 ? 's' : ''}</Badge>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Description', 'Qty', 'Rate', 'Date', 'Amount', 'Action'].map((h, i) => (
                    <th key={h} className={`px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 ${i === 0 ? 'text-left' : i === 4 ? 'text-right' : 'text-center'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {currentSessionItems.length > 0 ? currentSessionItems.map((item, index) => (
                  <tr key={item.id || index} className="hover:bg-gray-50 transition-colors duration-100">
                    <td className="px-4 py-3 font-medium text-gray-700">{item.description}</td>
                    <td className="px-4 py-3 text-center text-gray-600">{parseFloat(item.quantity || 0).toFixed(2)}</td>
                    <td className="px-4 py-3 text-center text-gray-600">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
                    <td className="px-4 py-3 text-center text-gray-500">{item.date ? new Date(item.date).toLocaleDateString() : 'N/A'}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-800">
                      Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => removeItem(item.id, index)}
                        className="text-xs font-semibold text-red-500 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500
                          px-3 py-1 rounded-lg transition-all duration-200">
                        Remove
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="6" className="px-4 py-12 text-center text-gray-400 text-sm italic">
                      No items yet — use the form above to add items to this bill.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Totals + Email + Generate (only when items exist) ── */}
        {currentSessionItems.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {/* Totals */}
            <SectionCard title="Bill Summary" icon="💰" color="green">
              <div className="space-y-2.5 text-sm">
                {[
                  { label: 'Subtotal', value: `Rs. ${totals.subtotal.toFixed(2)}`, style: '' },
                  { label: `Discount (${discountPercentage}%)`, value: `− Rs. ${totals.discount.toFixed(2)}`, style: 'text-red-500' },
                  { label: 'After Discount', value: `Rs. ${totals.discountedAmount.toFixed(2)}`, style: '' },
                  { label: 'GST (5%)', value: `Rs. ${totals.tax.toFixed(2)}`, style: '' },
                ].map(({ label, value, style }) => (
                  <div key={label} className="flex justify-between text-gray-600">
                    <span>{label}</span>
                    <span className={style || 'font-medium text-gray-800'}>{value}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-emerald-200 pt-3 text-base font-bold text-gray-800">
                  <span>Total Amount</span>
                  <span className="text-emerald-700">Rs. {totals.total.toFixed(2)}</span>
                </div>
              </div>
            </SectionCard>

            {/* Email + Generate */}
            <div className="space-y-5">
              <SectionCard title="Email Options" icon="📧" color="purple">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={sendEmailOption} onChange={(e) => setSendEmailOption(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500" />
                  <span className="text-sm text-gray-700 font-medium">Send invoice via email</span>
                </label>
                <div className="mt-3">
                  {creationData.email
                    ? <Badge color="green">✓ {creationData.email}</Badge>
                    : <Badge color="red">⚠ No email address</Badge>}
                </div>
                {sendEmailOption && (
                  <p className="text-xs italic mt-2.5 text-gray-400">
                    {creationData.email
                      ? '* Invoice will be emailed after PDF generation'
                      : '* PDF will be downloaded only — no email address available'}
                  </p>
                )}
              </SectionCard>

              <button
                onClick={generatePDFForCurrentSession}
                disabled={pdfLoading}
                className="relative w-full group bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700
                  disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed
                  text-white font-bold py-4 px-6 rounded-xl text-sm tracking-wide
                  shadow-lg shadow-blue-200 hover:shadow-blue-300/70
                  active:scale-[0.98] transition-all duration-200 overflow-hidden"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <span className="relative flex items-center justify-center gap-2">
                  {pdfLoading
                    ? <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Generating PDF...</>
                    : <><span>📄</span> Generate &amp; Download PDF</>}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* ── Disabled Generate when no items ── */}
        {currentSessionItems.length === 0 && (
          <div className="text-center py-2">
            <button disabled className="bg-gray-100 text-gray-400 cursor-not-allowed px-8 py-3 rounded-xl font-semibold text-sm border border-gray-200">
              Add items to generate PDF
            </button>
            <p className="text-xs text-gray-400 mt-2">Please add at least one item above</p>
          </div>
        )}

        {/* ── Historical Items ── */}
        {allHistoricalItems.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-sm font-bold tracking-widest uppercase text-gray-400">Historical Items</h2>
              <button
                onClick={() => setShowHistoricalItems(!showHistoricalItems)}
                className="text-xs font-semibold text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200
                  px-3 py-1.5 rounded-lg transition-all duration-200"
              >
                {showHistoricalItems ? '▲ Hide' : '▼ Show'} ({allHistoricalItems.length})
              </button>
            </div>
            {showHistoricalItems && (
              <div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {['Description', 'Qty', 'Rate', 'Amount', 'Date Added'].map((h, i) => (
                          <th key={h} className={`px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 ${i === 0 ? 'text-left' : i === 3 ? 'text-right' : 'text-center'}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {allHistoricalItems.map((item, index) => (
                        <tr key={item.id || index} className="hover:bg-gray-50 transition-colors duration-100">
                          <td className="px-4 py-3 text-gray-700">{item.description}</td>
                          <td className="px-4 py-3 text-center text-gray-500">{parseFloat(item.quantity || 0).toFixed(2)}</td>
                          <td className="px-4 py-3 text-center text-gray-500">Rs. {parseFloat(item.rate || 0).toFixed(2)}</td>
                          <td className="px-4 py-3 text-right font-medium text-gray-700">
                            Rs. {(parseFloat(item.quantity || 0) * parseFloat(item.rate || 0)).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-center text-gray-400 text-xs">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-400 italic px-5 py-3 border-t border-gray-50">
                  * Historical items are for reference only and are not included in the current bill.
                </p>
              </div>
            )}
          </div>
        )}

        {/* ── Saved PDFs ── */}
        {savedPDFs.length > 0 && (
          <SectionCard title="Saved PDFs" icon="📁" color="yellow">
            <div className="space-y-2.5">
              {savedPDFs.map((pdf) => (
                <div key={pdf._id} className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-amber-100 shadow-sm gap-4 flex-wrap">
                  <div>
                    <p className="text-sm font-semibold text-gray-700">{pdf.fileName}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {(pdf.fileSize / 1024).toFixed(2)} KB &nbsp;·&nbsp; {new Date(pdf.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => downloadSavedPDF(pdf._id, pdf.fileName)}
                      className="text-xs font-semibold text-emerald-700 hover:text-white bg-emerald-50 hover:bg-emerald-600 border border-emerald-200 hover:border-emerald-600
                        px-3 py-1.5 rounded-lg transition-all duration-200">
                      ↓ Download
                    </button>
                    <button onClick={() => deleteSavedPDF(pdf._id)}
                      className="text-xs font-semibold text-red-500 hover:text-white bg-red-50 hover:bg-red-500 border border-red-200 hover:border-red-500
                        px-3 py-1.5 rounded-lg transition-all duration-200">
                      🗑 Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        )}

      </div>
    </div>
  );
};

export default CreateBilling;