import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Test City TX Real Estate Guide",
  description:
    "Comprehensive real estate information for Test City, TX — neighborhoods, renovations, property reviews, and market trends.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", maxWidth: 800, margin: "0 auto", padding: 20 }}>
        <header style={{ borderBottom: "1px solid #ccc", paddingBottom: 10, marginBottom: 20 }}>
          <h1>Test City TX Real Estate Guide</h1>
          <p>Your trusted source for neighborhood data, renovation costs, and property insights.</p>
        </header>
        <main>{children}</main>
        <footer style={{ borderTop: "1px solid #ccc", marginTop: 40, paddingTop: 10, fontSize: 12, color: "#888" }}>
          <p>Test City TX Real Estate Guide - For research purposes only.</p>
        </footer>
      </body>
    </html>
  );
}
