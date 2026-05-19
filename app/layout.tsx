import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StockAlert — Predict Shopify Stockouts Before They Happen",
  description: "Analyzes Shopify sales velocity and inventory levels to predict when products will run out of stock. Get email alerts 7-30 days before stockout with reorder recommendations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ea0822d5-f0de-4207-96b2-8c4429bb1e30"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
