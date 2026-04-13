import { ScrollReveal } from "../components/ScrollReveal";

export function About() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-20">
      <ScrollReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="mb-4">About Us</h1>
          <h4 className="text-text-secondary font-medium">
            Serving devotees since 2022
          </h4>
        </div>

        <div className="bg-surface p-8 md:p-12 rounded-2xl border border-border space-y-6 text-lg text-text-secondary leading-relaxed">
          <p>
            Welcome to Avadhut Residency & Bhakta Niwas. Established in 2022, we
            were founded with a single mission: to provide a clean, comfortable,
            and peaceful resting place for devotees visiting the sacred town of
            Akkalkot.
          </p>
          <p>
            We understand that a pilgrimage is a deeply personal and spiritual
            journey. After a long day of travel and darshan, you need a place
            that feels safe, welcoming, and restful. That is exactly what we
            strive to offer.
          </p>
          <p>
            Located just 2 km from the revered Swami Samarth Mandir, our
            residency offers the perfect balance of proximity to the temple and
            a quiet environment away from the immediate crowds. We cater
            specifically to families and groups, ensuring that our
            facilities—from 24/7 power backup to clean linens and attentive
            staff—meet the highest standards of budget hospitality.
          </p>
          <p>
            Our 4.4-star rating from over 200 devotees is a testament to our
            commitment to honest pricing, cleanliness, and warm service. We look
            forward to welcoming you on your next yatra to Akkalkot.
          </p>

          <div className="pt-8 border-t border-border/50 mt-8 flex justify-center">
            <a
              href="tel:08488098391"
              className="bg-accent-primary text-surface px-8 py-4 rounded-lg font-medium shadow-cta hover-spring inline-flex items-center gap-3 text-lg group"
            >
              Book Your Stay{" "}
              <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
