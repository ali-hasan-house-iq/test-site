import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cupertino Living — Neighborhood Guides & Real Estate Insights",
  description:
    "Local neighborhood guides, renovation costs, school ratings, and real estate market insights for Cupertino, CA and the greater Silicon Valley area.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          maxWidth: 720,
          margin: "0 auto",
          padding: "20px 16px",
          color: "#1a1a1a",
          lineHeight: 1.7,
        }}
      >
        <header style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 22, marginBottom: 4 }}>Cupertino Living</h1>
          <p style={{ color: "#666", fontSize: 14, margin: 0 }}>
            Neighborhood guides and real estate insights for Cupertino, CA
          </p>
        </header>
        <main>{children}</main>
        <footer
          style={{
            borderTop: "1px solid #e0e0e0",
            marginTop: 48,
            paddingTop: 16,
            fontSize: 12,
            color: "#999",
          }}
        >
          <p>&copy; 2025 Cupertino Living. Local perspectives on Silicon Valley neighborhoods.</p>
        </footer>
      </body>
    </html>
  );
}
