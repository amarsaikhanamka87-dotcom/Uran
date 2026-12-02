"use client";

import { DictionaryContext } from "@/lib/i18n/DictionaryContext";
import type { Dictionary } from "@/types/i18n";

type DictionaryProviderProps = { dictionary: Dictionary; children: React.ReactNode };

export default function DictionaryProvider({ dictionary, children }: DictionaryProviderProps) {
  return <DictionaryContext.Provider value={dictionary}>{children}</DictionaryContext.Provider>;
}
