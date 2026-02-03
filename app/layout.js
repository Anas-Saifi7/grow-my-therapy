import "./globals.css";

export const metadata = {
  title: "Dr. Maya Reynolds | Psychologist in Santa Monica, CA",
  description:
    "Anxiety, trauma & burnout therapy in Santa Monica, CA. In-person & online sessions with Dr. Maya Reynolds, PsyD.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#f6f3ee] text-[#2e2e2e]">
        {children}
      </body>
    </html>
  );
}
