
import { ID, Query } from "appwrite";
import { tablesDB, appwriteConfig } from "../lib/appwrite";
import {
  uploadServiceImage,
  getServiceImageUrl,
  deleteServiceImage,
} from "./imageService";

export interface GalleryImage {
  $id: string;
  title: string;
  imageId: string;
  isActive: boolean;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  const response = await tablesDB.listRows({
    databaseId: appwriteConfig.databaseId,
    tableId: "Gallery",
    queries: [Query.equal("isActive", true)],
  });

  return response.rows as unknown as GalleryImage[];
}

export async function addGalleryImage(
  title: string,
  file: File,
): Promise<void> {
  const imageId = await uploadServiceImage(file);

  try {
    await tablesDB.createRow({
      databaseId: appwriteConfig.databaseId,
      tableId: "Gallery",
      rowId: ID.unique(),
      data: {
        title,
        imageId,
        isActive: true,
      },
    });
  } catch (error) {
    await deleteServiceImage(imageId).catch(() => {});
    throw error;
  }
}

export async function removeGalleryImage(
  rowId: string,
  imageId: string,
): Promise<void> {
  await tablesDB.deleteRow({
    databaseId: appwriteConfig.databaseId,
    tableId: "Gallery",
    rowId,
  });

  await deleteServiceImage(imageId);
}

export { getServiceImageUrl };
