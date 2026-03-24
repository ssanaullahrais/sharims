import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#020202] text-white">
      <Navbar />
      <main className="flex-1 bg-[radial-gradient(circle_at_top,rgba(231,195,72,0.08),transparent_24%),linear-gradient(180deg,#050505_0%,#000000_32%,#000000_100%)]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
