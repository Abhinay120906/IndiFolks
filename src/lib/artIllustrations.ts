import { HERITAGE_BY_CATEGORY, imageForArtCategory } from "./heritagePhotography";

// These photographs illustrate art categories only. Never use them as artist portraits.
export const ART_ILLUSTRATIONS:Record<string,string> = Object.fromEntries(
  Object.entries(HERITAGE_BY_CATEGORY).map(([category, photo]) => [category, photo.src])
);
export const artIllustration = (category:string) => imageForArtCategory(category).src;
