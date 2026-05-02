import "./globals.css";

export const metadata = {
  title: "ITI CRUD Project",
  description: "Simple Next.js CRUD app with local backend API",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

