import "./globals.css";
import { Montserrat } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ContactTrio from "./components/ContactTrio";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata = {
  title: "Smart Way Consultancy",
  description: "UAE's trusted partner for business setup, visa, IT, and accounting solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
        <ContactTrio />
      </body>
    </html>
  );
}