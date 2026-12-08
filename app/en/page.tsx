import type { Metadata } from "next";
import { Portfolio } from "../components/Portfolio";
import { pageMetadata } from "../metadata";

export const metadata: Metadata = pageMetadata("en");

export default function HomeEnglish() {
  return <Portfolio locale="en" />;
}
