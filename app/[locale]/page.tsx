import { notFound } from "next/navigation";
import AboutMe from "@/components/home/about-me";
import { dictionaries, isLocale } from "@/data/locales";
import { metadataFor } from "@/data/locales/metadata";

type Props = { params: Promise<{ locale: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(dictionaries).map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return metadataFor("home", locale);
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AboutMe locale={locale} />;
}

