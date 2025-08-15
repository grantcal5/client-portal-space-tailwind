
import "./globals.css";
import Header from "@/components/Header";

export const metadata = { title: "Client Portal", description: "Project status portal" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
