import type { FormLook } from "@/types/site";

/** The eight carousel looks, alternating traditional deels and European cuts with deel details. */
export const FORM_LOOKS: FormLook[] = [
  { tag: "traditional", colour: "midnight", hat: true },
  { tag: "fusion", look: { base: "shirt", length: "hip", collar: "zakh", closure: "placket", cuff: "straight", sash: "off", cloth: "ivory" } },
  { tag: "traditional", colour: "claret", hat: false },
  { tag: "fusion", look: { base: "blazer", length: "hip", collar: "zakh", closure: "enger", cuff: "straight", sash: "off", cloth: "ink" } },
  { tag: "traditional", colour: "pine", hat: true },
  { tag: "fusion", look: { base: "deel", length: "knee", collar: "zakh", closure: "enger", cuff: "tuurai", sash: "on", cloth: "pine" } },
  { tag: "traditional", colour: "sand", hat: false },
  { tag: "fusion", look: { base: "blazer", length: "knee", collar: "notch", closure: "placket", cuff: "tuurai", sash: "off", cloth: "sand" } },
];
