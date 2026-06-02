import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer"; // <-- Nueva importación

export const metadata = {
  title: "Mercado Estudiantil Ssur",
  description: "Plataforma de consignación y servicios estudiantiles",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      {/* Añadimos flex, flex-col y min-h-screen para que el Footer siempre quede abajo */}
      <body suppressHydrationWarning className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <Navbar />
        
        {/* flex-grow hace que el contenido central empuje al footer hacia abajo */}
        <div className="flex-grow">
          {children}
        </div>
        
        <Footer /> {/* <-- Agregamos el pie de página */}
      </body>
    </html>
  );
}