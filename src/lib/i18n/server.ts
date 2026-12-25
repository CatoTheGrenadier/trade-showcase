import { cookies } from "next/headers";
import { LANG_COOKIE_NAME, Lang, normalizeLang } from "./types";

export async function getServerLang(): Promise<Lang> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LANG_COOKIE_NAME)?.value;
  return normalizeLang(value);
}
