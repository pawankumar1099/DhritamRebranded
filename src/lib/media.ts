const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

function buildCloudinaryUrl(
  resourceType: "image" | "video",
  publicId: string,
  transforms: string
): string {
  if (!CLOUD_NAME) {
    throw new Error(
      "Missing NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME environment variable."
    );
  }
  const cleanId = publicId.replace(/^\/+/, "");
  return `https://res.cloudinary.com/${CLOUD_NAME}/${resourceType}/upload/${transforms}/${cleanId}`;
}

/**
 * Returns an optimized Cloudinary image URL with automatic format (AVIF/WebP) and quality.
 */
export function cldImage(
  publicId: string,
  transforms = "f_auto,q_auto,c_limit,w_1920"
): string {
  return buildCloudinaryUrl("image", publicId, transforms);
}

/**
 * Returns an optimized Cloudinary video URL with automatic format and quality.
 */
export function cldVideo(publicId: string, transforms = "f_auto,q_auto"): string {
  return buildCloudinaryUrl("video", publicId, transforms);
}
