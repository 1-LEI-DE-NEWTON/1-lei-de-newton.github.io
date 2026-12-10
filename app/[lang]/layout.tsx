import "../globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { content, langs, type Lang } from "../content";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  const c = content[lang];
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: { languages: { en: "/en/", "pt-BR": "/pt/" } },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = await params;
  return (
    <html lang={content[lang].htmlLang}>
      <body>{children}</body>
    </html>
  );
}
