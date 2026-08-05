import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;

export async function uploadImage(
  file: string,
  folder: string = "whitehousehotel"
): Promise<{
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
}> {
  const result = await cloudinary.uploader.upload(file, {
    folder,
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  });

  return {
    publicId: result.public_id,
    secureUrl: result.secure_url,
    width: result.width,
    height: result.height,
  };
}

export async function deleteImage(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId);
}

export function getOptimizedUrl(
  publicId: string,
  { width, height, quality = "auto" }: { width?: number; height?: number; quality?: string | number } = {}
): string {
  const transformations: Record<string, unknown>[] = [
    { fetch_format: "auto", quality },
  ];

  if (width) transformations.push({ width, crop: "limit" });
  if (height) transformations.push({ height });

  return cloudinary.url(publicId, {
    secure: true,
    transformation: transformations,
  });
}
