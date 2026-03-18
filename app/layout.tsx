import "./globals.css";

export const metadata = {
  title: "Shortforge.AI — Create viral short videos in minutes",
  description: "Join the waitlist for early access to Shortforge.AI"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}