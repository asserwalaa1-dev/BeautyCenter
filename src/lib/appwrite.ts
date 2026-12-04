
import { Client, TablesDB, Account, Storage } from "appwrite";

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const tablesDB = new TablesDB(client);
export const account = new Account(client);
export const storage = new Storage(client);

export const appwriteConfig = {
  databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  servicesTableId: import.meta.env.VITE_APPWRITE_SERVICES_TABLE_ID,
  bucketId: import.meta.env.VITE_APPWRITE_BUCKET_ID,
};
