import type { Metadata } from "next";
import "./styles/globals.css";


export const metadata: Metadata = {
  title: "Metaverso",
  description: "Uma página de destino do metaverso",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
