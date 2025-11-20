import { Hero } from "./components/Hero";
import { BentoGrid } from "./components/BentoGrid";
import { Experience } from "./components/Experience";

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-white/20">
      <div className="fixed inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      <div className="relative z-10">
        <Hero />
        <BentoGrid />
        <Experience />
        
        <footer className="py-10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Nicolò Agostara. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
