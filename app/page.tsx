import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WeeklyMenu } from "@/components/WeeklyMenu";
import { Plans } from "@/components/Plans";
import { About } from "@/components/About";
import { Contact, Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WeeklyMenu />
        <Plans />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
