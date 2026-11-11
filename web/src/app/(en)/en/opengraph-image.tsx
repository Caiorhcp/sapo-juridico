import { OG_ALT, ogImage, OG_SIZE } from "../../og";

export const alt = OG_ALT.en;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("en");
}
