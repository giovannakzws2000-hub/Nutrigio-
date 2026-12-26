import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NutriGio · Mon carnet nutrition", description: "Suivi alimentaire doux et personnel.", manifest: "/manifest.webmanifest" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr"><body>{children}</body></html>; }