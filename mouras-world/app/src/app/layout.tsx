import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mouras-World | Aprender, construir e vender",
  description:
    "Cursos práticos de IA, comunidade e ferramentas para transformar conhecimento em oportunidade.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="min-h-full antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
