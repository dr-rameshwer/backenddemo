import { CloudinaryStorage } from "multer-storage-cloudinary";
// Import Cloudinary and multer-storage-cloudinary using ESM syntax
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary using environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Set up Cloudinary storage for multer
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "library_books",
    resource_type: "auto",
  },
});

// Export as named exports (preferred for flexibility)
export { cloudinary, storage };
