// // import creation from "../models/creationModel.js";


// // export const addCreation = async (req, res) => {
// //     try {
// //         const { name, address, gstno, panno, state } = req.body; // Fixed: removed () from req.body
        
// //         if (!name || !address || !gstno || !panno || !state) {
// //             return res.status(400).json({ // Added return statement
// //                 status: false, 
// //                 message: "All fields are required" // Fixed typo
// //             });
// //         }

// //         const cr = new creation({ name, address, gstno, panno, state });
// //         await cr.save();
        
// //         res.status(200).json({
// //             status: true,
// //             message: "Creation added successfully" // Fixed typo
// //         });
        
// //     } catch (error) {
// //         console.error("Error in addCreation:", error); // Added error logging
// //         res.status(500).json({
// //             status: false,
// //             message: "Internal Server Error" // Fixed: changed semicolon to comma
// //         });
// //     }
// // };

// // export const getAllCreation = async (req, res) => {
// //     try {
// //         const data = await creation.find();
// //         res.status(200).json({
// //             status: true,
// //             message: "Data fetched successfully",
// //             data: data
// //         });
// //     } catch (error) {
// //         res.status(500).json({
// //             status: false,
// //             message: "Failed to fetch data",
// //             error: error.message
// //         });
// //     }
// // };

// // // In your creationController.js
// // export const deleteCreation = async (req, res) => {
// //     try {
// //         const { id } = req.params;
// //         await creation.findByIdAndDelete(id);
// //         res.status(200).json({
// //             status: true,
// //             message: "Creation deleted successfully"
// //         });
// //     } catch (error) {
// //         res.status(500).json({
// //             status: false,
// //             message: "Failed to delete creation",
// //             error: error.message
// //         });
// //     }
// // };


// // export const getSingleCreation = async (req,res) =>{
// //     try {
// //         const { id } = req.params;
// //         const creationdata = await creation.findById(id);
// //         res.status(200).json({
// //             status: true,
// //             message: "Creation featched successfully",
// //             creationdata
// //         });
// //     } catch (error) {
// //         res.status(500).json({
// //             status: false,
// //             message: "Failed to fetch creation",
// //             error: error.message
// //         });
// //     }
// // }



// import creation from "../models/creationModel.js";

// // ➤ ADD
// export const addCreation = async (req, res) => {
//   try {
//     const { name, address, email, gstno, panno, state } = req.body;

//     if (!name || !address || !gstno || !state) {
//       return res.status(400).json({
//         status: false,
//         message: "Required fields missing",
//       });
//     }

//     const newCreation = await creation.create({
//       name,
//       address,
//       email,
//       gstno,
//       panno,
//       state,
//     });

//     res.status(201).json({
//       status: true,
//       data: newCreation,
//     });
//   } catch (error) {
//     res.status(500).json({
//       status: false,
//       message: error.message,
//     });
//   }
// };

// // ➤ GET ALL
// export const getAllCreation = async (req, res) => {
//   try {
//     const data = await creation.find().sort({ createdAt: -1 });

//     res.json({
//       status: true,
//       data,
//     });
//   } catch (error) {
//     res.status(500).json({ status: false });
//   }
// };

// // ➤ GET SINGLE (IMPORTANT)
// export const getSingleCreation = async (req, res) => {
//   try {
//     const data = await creation.findById(req.params.id);

//     if (!data) {
//       return res.status(404).json({
//         status: false,
//         message: "Not found",
//       });
//     }

//     res.json({
//       status: true,
//       data, // ✅ IMPORTANT KEY
//     });
//   } catch (error) {
//     res.status(500).json({ status: false });
//   }
// };

// // ➤ UPDATE
// export const updateCreation = async (req, res) => {
//   try {
//     const data = await creation.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );

//     res.json({
//       status: true,
//       data,
//     });
//   } catch (error) {
//     res.status(500).json({ status: false });
//   }
// };

// // ➤ DELETE
// export const deleteCreation = async (req, res) => {
//   try {
//     await creation.findByIdAndDelete(req.params.id);

//     res.json({
//       status: true,
//     });
//   } catch (error) {
//     res.status(500).json({ status: false });
//   }
// };

import creation from "../models/creationModel.js";

// ➤ ADD
export const addCreation = async (req, res) => {
  try {
    const { name, address, email, gstno, panno, state, mobile } = req.body; // ✅ added mobile

    if (!name || !address || !gstno || !state) {
      return res.status(400).json({
        status: false,
        message: "Required fields missing",
      });
    }

    const newCreation = await creation.create({
      name,
      address,
      email,
      gstno,
      panno,
      state,
      mobile, // ✅ added mobile
    });

    res.status(201).json({
      status: true,
      data: newCreation,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ➤ GET ALL
export const getAllCreation = async (req, res) => {
  try {
    const data = await creation.find().sort({ createdAt: -1 });

    res.json({
      status: true,
      data,
    });
  } catch (error) {
    res.status(500).json({ status: false });
  }
};

// ➤ GET SINGLE (IMPORTANT)
export const getSingleCreation = async (req, res) => {
  try {
    const data = await creation.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "Not found",
      });
    }

    res.json({
      status: true,
      data,
    });
  } catch (error) {
    res.status(500).json({ status: false });
  }
};

// ➤ UPDATE
export const updateCreation = async (req, res) => {
  try {
    const data = await creation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      status: true,
      data,
    });
  } catch (error) {
    res.status(500).json({ status: false });
  }
};

// ➤ DELETE
export const deleteCreation = async (req, res) => {
  try {
    await creation.findByIdAndDelete(req.params.id);

    res.json({
      status: true,
    });
  } catch (error) {
    res.status(500).json({ status: false });
  }
};