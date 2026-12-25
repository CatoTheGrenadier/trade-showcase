export type Lang = "zh" | "en";

export const DEFAULT_LANG: Lang = "zh";
export const LANG_COOKIE_NAME = "ts_lang";

export function normalizeLang(value?: string | null): Lang {
  if (value === "en") return "en";
  return "zh";
}

export function pickText(
  lang: Lang,
  enValue?: string | null,
  zhValue?: string | null
): string {
  if (lang === "zh") {
    return (zhValue && zhValue.trim()) || enValue || "";
  }
  return (enValue && enValue.trim()) || zhValue || "";
}

export function pickList(
  lang: Lang,
  enList?: string[] | null,
  zhList?: string[] | null
): string[] {
  if (lang === "zh") {
    return zhList && zhList.length > 0 ? zhList : enList || [];
  }
  return enList && enList.length > 0 ? enList : zhList || [];
}
