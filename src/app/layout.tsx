import type { Metadata } from "next";
import "./globals.css";

// Shared metadata applies to the single-page portfolio and its social previews.
export const metadata: Metadata = {
    title: "Youssef Beshay — Frontend & Full Stack Developer",
    description: "Youssef Beshay is a frontend developer building thoughtful, responsive web experiences with React, Next.js, and modern full stack technologies.",
    openGraph: {
        title: "Youssef Beshay — Frontend & Full Stack Developer",
        description: "Thoughtful, responsive web experiences built with React, Next.js, and modern full stack technologies.",
        type: "website",
    },
    twitter: { card: "summary_large_image", title: "Youssef Beshay — Developer", description: "Frontend and full stack developer portfolio." },
    robots: { index: true, follow: true },
    icons: {
        icon: "/code.ico",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    // Keep the initial document LTR; the client app updates lang/dir when Arabic is selected.
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full">{children}</body>
        </html>
    );
}
