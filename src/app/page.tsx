import Hero from "./components/Hero";
import Team from "./components/Team";
import Services from "./services/page";

export default function Page() {
  return (
    <>
      <Hero />
      {/* below Hero you can add sections (e.g., Featured Work) */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Team />
        <Services />
      </section>
    </>
  );
}
