"use client";

import { useContext } from "react";
import type { Dictionary } from "@/types/i18n";
import { DictionaryContext } from "./DictionaryContext";

export function useDictionary(): Dictionary {
  const dictionary = useContext(DictionaryContext);
  if (!dictionary) throw new Error("useDictionary must be used inside DictionaryProvider.");
  return dictionary;
}
