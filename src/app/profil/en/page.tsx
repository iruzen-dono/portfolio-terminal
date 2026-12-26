import type { Metadata } from "next";
import ProfilSheet from "../ProfilSheet";
import SetLang from "../SetLang";
import { profilMetadata } from "../meta";

export const metadata: Metadata = profilMetadata("en");

export default function ProfilEn() {
  return (
    <>
      <SetLang lang="en" />
      <ProfilSheet lang="en" />
    </>
  );
}
