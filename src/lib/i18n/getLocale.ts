import { cookies } from "next/headers";
import type { Locale } from "@/types/i18n";

/** Current UI language from the `locale` cookie. Mongolian is the default. */
export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get("locale")?.value;
  return value === "en" ? "en" : "mn";
}
