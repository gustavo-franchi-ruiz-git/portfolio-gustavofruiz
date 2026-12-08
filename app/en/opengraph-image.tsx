import { content } from "../data";
import { renderOgImage, ogSize } from "../og";

export const alt = content.en.meta.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("en");
}
