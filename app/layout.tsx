import type { Metadata } from "next";
import "./_styles/tokens.css";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "./_components/ui/sonner";
import { fontVariables } from "./_styles/fonts";
import { clerkAppearance } from "./_styles/clerk-appearance";

export const metadata: Metadata = {
  title: "finance.ai",
  description:
    "Track deposits, expenses and investments, and see your balance every month.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} dark`}>
      <body className="antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-caption focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ClerkProvider appearance={clerkAppearance}>{children}</ClerkProvider>
        <Toaster />
      </body>
    </html>
  );
}
