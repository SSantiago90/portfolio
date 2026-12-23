import type { Metadata } from "next";
import { metadataFor } from "@/data/locales/metadata";
import { Gantari, Lora } from "next/font/google";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { UIContextProvider } from "@/storage/UIcontext/UIcontext";
import "./globals.css";
import Nav from "@/components/nav/nav";
import Background from "@/components/background/background";
import RightclickMenu from "@/components/ui/rightclick-menu";
import HoverFooter from "@/components/hover-footer";
import NextPageButton from "@/components/nav/next-page-button";
import { PageTransition } from "@/components/nav/page-transition";

const fontface2 = Lora({ subsets: ["latin"] });
const fontface = Gantari({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://salkinsantiago-portfolio.vercel.app"),
  ...metadataFor("home"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="en">
        <body className={`${fontface2.className} ${fontface.className} `}>
          <UIContextProvider>
            <ThemeProvider>
              <RightclickMenu>
                <Background />
                <PageTransition>
                  <Nav />
                  <main
                    id="content"
                    className="text-text dark:text-darkText mx-auto w-[920px] max-w-full px-5 pb-10 pt-28 mt-16 mb-24"
                  >
                    {children}
                  </main>
                  <HoverFooter />
                  <NextPageButton />
                </PageTransition>
              </RightclickMenu>
            </ThemeProvider>
          </UIContextProvider>
        </body>
      </html>
    </>
  );
}
