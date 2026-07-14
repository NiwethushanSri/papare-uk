import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImage(base64OrUrl: string, folder: string) {
  const result = await cloudinary.uploader.upload(base64OrUrl, {
    folder: `papareuk/${folder}`,
  });
  return result.secure_url;
}

export default cloudinary;
