import { ID } from "appwrite";
import { storage } from "../lib/appwrite";

const BUCKET_ID =
  import.meta.env.VITE_APPWRITE_BUCKET_ID;

export const uploadImage = async (file) => {
  try {
    return await storage.createFile(
      BUCKET_ID,
      ID.unique(),
      file
    );
  } catch (error) {
    throw error;
  }
};
export const getImageUrl = (fileId) => {
  return `https://sgp.cloud.appwrite.io/v1/storage/buckets/${
    import.meta.env.VITE_APPWRITE_BUCKET_ID
  }/files/${fileId}/view?project=${
    import.meta.env.VITE_APPWRITE_PROJECT_ID
  }`;
};