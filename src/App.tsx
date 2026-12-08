import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { Home } from "./pages/Home";
import { Catalogue } from "./pages/Catalogue";
import { Product } from "./pages/Product";
import { Quote } from "./pages/Quote";
import { Contact } from "./pages/Contact";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold text-granite">{title}</h1>
      <p className="mt-3 text-granite/75">
        This page will be completed in the next build phase.
      </p>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-cream text-granite">
        <Navbar />
        <main className="flex-1 pb-20 md:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/catalogue/:slug" element={<Product />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/our-work" element={<PlaceholderPage title="Our Work" />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<PlaceholderPage title="Terms & Privacy" />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}

export default App;
