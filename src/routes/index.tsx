import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { Credibility } from "@/components/home/Credibility";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { About } from "@/components/home/About";
import { Insights } from "@/components/home/Insights";
import { AssessmentForm } from "@/components/home/AssessmentForm";
import { Future } from "@/components/home/Future";
import { Consultation } from "@/components/home/Consultation";
import { Footer } from "@/components/home/Footer";

const title = "Lumena — Practical AI Strategy for Growing Businesses";
const description =
  "Practical AI strategy and implementation for small and mid-sized businesses. Clear priorities, measurable outcomes, executive guidance without the hype.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Credibility />
        <Services />
        <Process />
        <About />
        <Insights />
        <AssessmentForm />
        <Future />
        <Consultation />
      </main>
      <Footer />
    </div>
  );
}
