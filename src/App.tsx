// src/App.tsx
import React from "react";
import Navigation from "./assets/components/layout/Navigation";
import Footer from "./assets/components/layout/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <div className="min-h-screen bg-[#5b2d1f] flex flex-col">
      <Navigation />
      <main className="grow pt-20">
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
