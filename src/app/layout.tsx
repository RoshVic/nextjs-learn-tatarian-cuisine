import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/ui/layout/header";
import { Providers } from "@/providers/provider";
import { siteConfig } from "@/config/site.config";
import { layoutConfig } from "@/config/layout.config";
import { SessionProviderWrapper } from "@/providers/session.provider";
import { Suspense } from "react";
import AppLoader from "@/hoc/app-loader";
import Title from "@/components/ui/layout/title";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: siteConfig.title,
    description: siteConfig.description,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                <Providers>
                    <Suspense>
                        <SessionProviderWrapper>
                            <AppLoader>
                                <div className="flex min-h-screen flex-col justify-between">
                                    <div className="flex flex-col">
                                        <Header />

                                        <main className={`flex flex-col max-w-5xl mx-auto px-6 justify-start items-center`}>
                                            <Title />
                                            {children}
                                        </main>
                                    </div>

                                    <footer
                                        className={`w-full flex justify-center items-center py-3`}
                                        style={{ height: layoutConfig.footerHeight }}
                                    >
                                        <p>{siteConfig.description}</p>
                                    </footer>
                                </div>
                            </AppLoader>
                        </SessionProviderWrapper>
                    </Suspense>
                </Providers>
            </body>
        </html>
    );
}
