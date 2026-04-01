import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Features from "./components/Features";
import Industries from "./components/Industries";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950 selection:bg-blue-600/30 selection:text-blue-600">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <Features />
        <Industries />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
