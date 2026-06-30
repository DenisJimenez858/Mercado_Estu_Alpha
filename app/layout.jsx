import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthProvider } from "../lib/AuthContext";
import { ToastProvider } from "../lib/ToastContext";

export const metadata = {
  title: "Mercado Estudiantil Ssur",
  description: "Plataforma de consignación y servicios estudiantiles",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body suppressHydrationWarning className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <AuthProvider>
          <ToastProvider>
            <Navbar />
            <div className="flex-grow">
              {children}
            </div>
            <Footer />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}