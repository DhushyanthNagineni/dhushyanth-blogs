import { ID } from "appwrite";
import { databases } from "../lib/appwrite";
import { Query } from "appwrite";

export const getBlogs = async () => {
  return await databases.listDocuments(
    DATABASE_ID,
    BLOG_COLLECTION_ID,
    [
      Query.orderDesc("$createdAt")
    ]
  );
};

const DATABASE_ID =
  import.meta.env.VITE_APPWRITE_DATABASE_ID;

const BLOG_COLLECTION_ID =
  import.meta.env.VITE_APPWRITE_BLOG_COLLECTION_ID;

export const createBlog = async (blogData) => {
  try {
    return await databases.createDocument(
      DATABASE_ID,
      BLOG_COLLECTION_ID,
      ID.unique(),
      blogData
    );
  } catch (error) {
    throw error;
  }
};