import "./globals.css";

export const metadata = {
  title: "Web3 Playground | Learn Blockchain Interactively",
  description: "An interactive Web3 learning experience with 6 simulation widgets and a comprehensive Web3 dictionary. No wallet required!",
  keywords: "Web3, blockchain, crypto, NFT, DeFi, education, interactive learning",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
