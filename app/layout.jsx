import "./globals.css";

export const metadata = {
  title: "ZenPixel | Premium Websites, Ads & Automation",
  description:
    "ZenPixel builds premium websites, lead-generation landing pages, WhatsApp automation, e-commerce stores and app experiences for growing businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
