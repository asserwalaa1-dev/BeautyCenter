
import { ID } from "appwrite";
import { storage, appwriteConfig } from "../lib/appwrite";

// رفع صورة خدمة
export async function uploadServiceImage(file: File): Promise<string> {
  const response = await storage.createFile({
    bucketId: appwriteConfig.bucketId,
    fileId: ID.unique(),
    file,
  });

  return response.$id;
}

// الحصول على رابط عرض الصورة
export function getServiceImageUrl(imageId?: string): string {
  if (!imageId) return "";

  return storage.getFileView({
    bucketId: appwriteConfig.bucketId,
    fileId: imageId,
  }).toString();
}

// حذف صورة خدمة
export async function deleteServiceImage(imageId?: string): Promise<void> {
  if (!imageId) return;

  await storage.deleteFile({
    bucketId: appwriteConfig.bucketId,
    fileId: imageId,
  });
}
