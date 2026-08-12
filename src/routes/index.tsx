import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { Credibility } from "@/components/home/Credibility";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Fit } from "@/components/home/Fit";
import { About } from "@/components/home/About";
import { Insights } from "@/components/home/Insights";
import { AssessmentForm } from "@/components/home/AssessmentForm";
import { Future } from "@/components/home/Future";
import { Consultation } from "@/components/home/Consultation";
import { Footer } from "@/components/home/Footer";

const title = "Lumena — AI Implementation Ownership for Mid-Market Leaders";
const description =
  "We help companies turn AI from experimentation into measurable operating results. Fractional AI implementation leadership with $0 vendor incentive.";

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
        <Fit />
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
