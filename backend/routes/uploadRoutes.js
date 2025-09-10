import path from "path";
import express from "express";
import multer from "multer";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const extname = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${extname}`);
  },
});

const fileFilter = (req, file, cb) => {
  const filetypes = /jpe?g|png|webp/;
  const mimetypes = /image\/jpe?g|image\/png|image\/webp/;

  const extname = path.extname(file.originalname).toLowerCase();
  const mimetype = file.mimetype;

  if (filetypes.test(extname) && mimetypes.test(mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Images only"), false);
  }
};

const upload = multer({ storage, fileFilter });
const uploadSingleImage = upload.single("image");

router.post("/", (req, res) => {
  uploadSingleImage(req, res, (err) => {
    if (err) {
      res.status(400).send({ message: err.message });
    } else if (req.file) {
      res.status(200).send({
        message: "Image uploaded successfully",
        image: `/${req.file.path}`,
      });
    } else {
      res.status(400).send({ message: "No image file provided" });
    }
  });
});

export default router;



// import express from "express";
// import multer from "multer";
// // import { v2 as cloudinary } from "cloudinary";
// import cloudinary from "../utils/cloudinary.js";  // ✅ correct path

// // Cloudinary config (use env variables)
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// const router = express.Router();

// // Multer storage (we don’t save locally, just pass file buffer to Cloudinary)
// const storage = multer.diskStorage({});
// const upload = multer({ storage });

// router.post("/", upload.single("image"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No image file provided" });
//     }

//     // Upload to Cloudinary
//     const result = await cloudinary.uploader.upload(req.file.path, {
//       folder: "mern-store", // optional folder name in Cloudinary
//     });

//     res.status(200).json({
//       message: "Image uploaded successfully",
//       image: result.secure_url, // this URL is public and persistent
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Image upload failed", error: err.message });
//   }
// });

// export default router;



// import path from "path";
// import express from "express";
// import multer from "multer";
// import cloudinary from "../utils/cloudinary.js";  // ✅ correct path

// const router = express.Router();

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // temporary local storage
//   },
//   filename: (req, file, cb) => {
//     const extname = path.extname(file.originalname);
//     cb(null, `${file.fieldname}-${Date.now()}${extname}`);
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const filetypes = /jpe?g|png|webp/;
//   const mimetypes = /image\/jpe?g|image\/png|image\/webp/;

//   const extname = path.extname(file.originalname).toLowerCase();
//   const mimetype = file.mimetype;

//   if (filetypes.test(extname) && mimetypes.test(mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Images only"), false);
//   }
// };

// const upload = multer({ storage, fileFilter });

// // router.post("/", upload.single("image"), async (req, res) => {
// //   try {
// //     if (!req.file) {
// //       return res.status(400).json({ message: "No image file provided" });
// //     }

// //     // ✅ Upload file to Cloudinary
// //     const result = await cloudinary.uploader.upload(req.file.path, {
// //       folder: "mern-ecommerce", // optional
// //     });

// //     res.status(200).json({
// //       message: "Image uploaded successfully",
// //       imageUrl: result.secure_url, // hosted Cloudinary URL
// //       public_id: result.public_id,
// //     });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Upload failed", error: err.message });
// //   }
// // });

// router.post("/", upload.single("image"), async (req, res) => {
//   try {
//     const result = await cloudinary.uploader.upload(req.file.path, {
//       folder: "products",
//     });

//     res.status(200).json({
//       message: "Image uploaded successfully",
//       imageUrl: result.secure_url,
//     });
//   } catch (error) {
//     console.error("Cloudinary Upload Error:", error); // 🔥 log actual reason
//     res.status(500).json({ error: "Image upload failed", details: error.message });
//   }
// });

// export default router;



// import express from "express";
// import multer from "multer";
// import cloudinary from "../utils/cloudinary.js";

// const router = express.Router();

// // ✅ Use memoryStorage so no local files are written
// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // ✅ Upload to Cloudinary directly from buffer
// router.post("/", upload.single("image"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No image file provided" });
//     }

//     // Convert buffer to base64
//     const b64 = Buffer.from(req.file.buffer).toString("base64");
//     const dataURI = "data:" + req.file.mimetype + ";base64," + b64;

//     // Upload to Cloudinary
//     const result = await cloudinary.uploader.upload(dataURI, {
//       folder: "mern_ecommerce", // ✅ optional folder
//     });

//     res.json({
//       message: "Image uploaded successfully",
//       image: result.secure_url, // ✅ Cloudinary URL to use in frontend
//     });
//   } catch (error) {
//     console.error("Cloudinary Upload Error:", error);
//     res.status(500).json({ message: "Upload failed", error: error.message });
//   }
// });

// export default router;




// import express from "express";
// import multer from "multer";
// import cloudinary from "../utils/cloudinary.js";

// const router = express.Router();

// // ✅ Use memory storage (no local uploads folder)
// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // ✅ Upload route
// router.post("/", upload.single("image"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No image file provided" });
//     }

//     // Convert buffer → base64
//     const b64 = Buffer.from(req.file.buffer).toString("base64");
//     const dataURI = "data:" + req.file.mimetype + ";base64," + b64;

//     // Upload directly to Cloudinary
//     const result = await cloudinary.uploader.upload(dataURI, {
//       folder: "products", // 🔥 keep products folder like your old code
//       resource_type: "auto", // ✅ handles jpg, png, webp, even pdf/mp4 if needed
//     });

//     res.status(200).json({
//       message: "Image uploaded successfully",
//       imageUrl: result.secure_url, // ✅ frontend should use this for preview
//       public_id: result.public_id,
//     });
//   } catch (error) {
//     console.error("Cloudinary Upload Error:", error);
//     res.status(500).json({
//       message: "Upload failed",
//       error: error.message,
//     });
//   }
// });

// export default router;
