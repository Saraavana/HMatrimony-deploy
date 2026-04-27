import "./globals.css";

export const metadata = {
  title: "Mehr | Halal Interactions",
  description: "A halal matrimonial web experience based on the provided design prototype.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
