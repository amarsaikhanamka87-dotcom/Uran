"use server";

import { cookies } from "next/headers";
import { z } from "zod";

const LocaleInput = z.enum(["mn", "en"]);

/** Saves the chosen UI language for a year. */
export async function setLocale(input: unknown): Promise<{ error?: string }> {
  const parsed = LocaleInput.safeParse(input);
  if (!parsed.success) return { error: "Unknown language." };
  (await cookies()).set("locale", parsed.data, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return {};
}
