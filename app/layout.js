import "./globals.css";
import { montserrat } from "./font";

export const metadata = {
  title: "Full Power — change password",
  description: "Set a new password for your Full Power account",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
