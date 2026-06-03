import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TensorVista | Visualize AI. Understand Mathematics.",
  description:
    "TensorVista is an interactive AI and mathematics visualization platform for neural networks, optimization, linear algebra, probability, and transformers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
