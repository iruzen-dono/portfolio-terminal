import type { Metadata } from "next";
import ProfilSheet from "./ProfilSheet";
import { profilMetadata } from "./meta";

export const metadata: Metadata = profilMetadata("fr");

export default function Profil() {
  return <ProfilSheet lang="fr" />;
}
