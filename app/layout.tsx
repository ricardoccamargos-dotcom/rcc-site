import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RCC | Inteligência Jurídica Avançada",
  description:
    "Diagnóstico técnico, parecer estratégico recursal, estruturação de teses, riscos, diligências e minutas recursais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}