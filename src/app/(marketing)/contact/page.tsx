import { ContactForm } from "@/components/marketing/contact-form";
import { PhotoFrame } from "@/components/marketing/photos";
import { Band, Eyebrow } from "@/components/marketing/sections";

const steps = [
  ["You write", "The building, your role, and the desk the walkthrough should open first."],
  ["We reply", "Within one business day, at the work email on the request."],
  ["The hour", "One role’s morning: the board, the chart, the shelf, or the bill. Not a tour of every module."],
];

export const metadata = {
  title: "Book a walkthrough",
  description: "Request a MediCore walkthrough for a hospital, clinic, diagnostic lab, or pharmacy.",
};

export default function ContactPage() {
  return (
    <Band innerClassName="pt-14 md:pt-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95] text-balance">
            Book a walkthrough.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Tell us the building and the desk that is currently keeping a side list. We answer at the work email, and the hour follows that desk.
          </p>
          <PhotoFrame id="about" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 440px, 100vw" className="mt-8" />
          <ol className="mt-10 border-t border-rule">
            {steps.map(([title, text], index) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-rule py-4">
                <span className="font-display text-xl text-copper tabular-nums">0{index + 1}</span>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted-foreground">
            Already on MediCore?{" "}
            <a href="/login" className="text-ink underline decoration-copper underline-offset-4">
              Sign in
            </a>
            . Opening a new organization is on the{" "}
            <a href="/register" className="text-ink underline decoration-copper underline-offset-4">
              registration form
            </a>
            .
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </Band>
  );
}
