import "./globals.css";
import ClientProviders from "./ClientProviders";
import PageLayout from "../components/PageLayout";

export const metadata = {
  title: "GAAB Solutions - Premium E-commerce Store",
  description: "Quality electronics, fashion, and home goods delivered across Kenya.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientProviders>
          <PageLayout>
            {children}
          </PageLayout>
        </ClientProviders>
      </body>
    </html>
  );
}
