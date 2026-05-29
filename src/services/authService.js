import { account } from "../lib/appwrite";

export const loginUser = async (email, password) => {
  try {

    try {
      await account.deleteSession("current");
    } catch {}

    return await account.createEmailPasswordSession(
      email,
      password
    );

  } catch (error) {
    throw error;
  }
};


export const logoutUser = async () => {
  try {
    return await account.deleteSession("current");
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = async () => {
  try {
    return await account.get();
  } catch (error) {
    return null;
  }
};