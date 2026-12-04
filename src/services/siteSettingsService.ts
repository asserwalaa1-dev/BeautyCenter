
import { Query } from "appwrite";
import { tablesDB, appwriteConfig } from "../lib/appwrite";

export interface SiteSettings {
  $id: string;
  centerName: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapsUrl: string;
  openingHours: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  logoId: string;
}

export type SiteSettingsData = Omit<SiteSettings, "$id">;

const TABLE_ID = "SiteSettings";

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const response = await tablesDB.listRows({
    databaseId: appwriteConfig.databaseId,
    tableId: TABLE_ID,
    queries: [Query.limit(1)],
  });

  return (response.rows[0] as unknown as SiteSettings) || null;
}

export async function saveSiteSettings(
  data: SiteSettingsData,
): Promise<void> {
  const currentSettings = await getSiteSettings();

  if (currentSettings) {
    await tablesDB.updateRow({
      databaseId: appwriteConfig.databaseId,
      tableId: TABLE_ID,
      rowId: currentSettings.$id,
      data,
    });
  } else {
    await tablesDB.createRow({
      databaseId: appwriteConfig.databaseId,
      tableId: TABLE_ID,
      rowId: "main",
      data,
    });
  }
}
