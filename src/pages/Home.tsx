import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Star,
  Zap,
  Car,
  ArrowUpCircle,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { ScrollReveal } from "../components/ScrollReveal";
import { ImageReveal } from "../components/ImageReveal";
import { FAQAccordion } from "../components/FAQAccordion";

export function Home() {
  return (
    <div className="bg-bg-primary">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[100vh] flex flex-col justify-center pt-32 pb-20 md:pb-32">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/temple/1920/1080?blur=2"
            alt="Avadhut Residency Exterior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-text-primary/20 to-text-primary/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="max-w-3xl text-center md:text-left"
          >
            <h6 className="text-accent-primary tracking-[0.15em] mb-6 uppercase text-xs font-bold">
              Akkalkot · Swami Samarth Devotee Stay
            </h6>
            <h1 className="text-surface mb-6">
              Avadhut Residency & Bhakta Niwas
            </h1>
            <h4 className="text-surface/90 mb-8 font-medium max-w-2xl">
              Comfortable, clean, and peaceful — 2 km from Swami Samarth Mandir
            </h4>
            <div className="inline-flex items-center gap-3 bg-surface/10 backdrop-blur-md px-5 py-2.5 rounded-full mb-10 border border-surface/20">
              <Star className="w-5 h-5 text-accent-primary fill-accent-primary" />
              <span className="text-surface font-medium tracking-wide">
                4.4 / 5 · 1000+ Devotees Stayed
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.6,
                ease: [0.25, 1, 0.5, 1],
              }}
              className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start"
            >
              <a
                href="tel:9418589888"
                className="bg-accent-primary text-surface px-8 py-4 rounded-lg font-medium shadow-cta hover-spring inline-flex justify-center items-center gap-3 group"
              >
                Book Your Stay{" "}
                <span className="text-xl inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1.5">
                  →
                </span>
              </a>
              <Link
                to="/rooms"
                className="bg-transparent border border-surface/50 text-surface px-8 py-4 rounded-lg font-medium hover:bg-surface/10 transition-colors duration-300 inline-flex justify-center items-center"
              >
                View Rooms
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: TRUST STRIP */}
      <section className="bg-bg-primary border-b border-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-text-primary">
            <div className="flex items-center justify-center md:justify-start gap-4">
              <Zap className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="font-medium text-sm md:text-base tracking-wide">
                Power Backup
              </span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <Car className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="font-medium text-sm md:text-base tracking-wide">
                Free Parking
              </span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <ArrowUpCircle className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="font-medium text-sm md:text-base tracking-wide">
                Elevator
              </span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <Clock className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="font-medium text-sm md:text-base tracking-wide">
                24-Hour Staff
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ROOMS PREVIEW */}
      <section className="py-24 md:py-32 bg-bg-secondary bg-noise">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-text-primary">Choose Your Stay</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Room Card 1 */}
            <div className="bg-surface rounded-xl overflow-hidden border border-border transition-colors duration-500 hover:border-accent-primary/40 group flex flex-col">
              <ImageReveal className="h-72">
                <img
                  src="https://picsum.photos/seed/room1/800/600"
                  alt="AC Double Room"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </ImageReveal>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="mb-3">AC Double Room</h3>
                <p className="text-text-secondary mb-8 flex-grow leading-relaxed">
                  Perfect for couples or small families. Attached bathroom,
                  clean linens.
                </p>
                <div className="flex justify-end items-center pt-6 border-t border-border/50">
                  <Link
                    to="/contact"
                    className="text-accent-primary font-medium hover:text-cta-hover transition-colors inline-flex items-center gap-1 group/link"
                  >
                    Check Availability{" "}
                    <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Room Card 2 */}
            <div className="bg-surface rounded-xl overflow-hidden border border-border transition-colors duration-500 hover:border-accent-primary/40 group flex flex-col">
              <ImageReveal className="h-72">
                <img
                  src="https://picsum.photos/seed/room2/800/600"
                  alt="Non-AC Room"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </ImageReveal>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="mb-3">Non-AC Room</h3>
                <p className="text-text-secondary mb-8 flex-grow leading-relaxed">
                  Budget-friendly comfort with excellent ventilation and all
                  basic amenities.
                </p>
                <div className="flex justify-end items-center pt-6 border-t border-border/50">
                  <Link
                    to="/contact"
                    className="text-accent-primary font-medium hover:text-cta-hover transition-colors inline-flex items-center gap-1 group/link"
                  >
                    Check Availability{" "}
                    <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Room Card 3 */}
            <div className="bg-surface rounded-xl overflow-hidden border border-border transition-colors duration-500 hover:border-accent-primary/40 group flex flex-col">
              <ImageReveal className="h-72">
                <img
                  src="https://picsum.photos/seed/room4/800/600"
                  alt="1 BHK AC Unit"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </ImageReveal>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="mb-3">1 BHK AC Unit</h3>
                <p className="text-text-secondary mb-8 flex-grow leading-relaxed">
                  Premium spacious setup with air conditioning for larger
                  families or groups traveling together, offering privacy and
                  room to relax.
                </p>
                <div className="flex justify-end items-center pt-6 border-t border-border/50">
                  <Link
                    to="/contact"
                    className="text-accent-primary font-medium hover:text-cta-hover transition-colors inline-flex items-center gap-1 group/link"
                  >
                    Check Availability{" "}
                    <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Room Card 4 */}
            <div className="bg-surface rounded-xl overflow-hidden border border-border transition-colors duration-500 hover:border-accent-primary/40 group flex flex-col">
              <ImageReveal className="h-72">
                <img
                  src="https://picsum.photos/seed/room3/800/600"
                  alt="1 BHK Non-AC Unit"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </ImageReveal>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="mb-3">1 BHK Non-AC Unit</h3>
                <p className="text-text-secondary mb-8 flex-grow leading-relaxed">
                  Spacious setup for larger families or groups traveling
                  together.
                </p>
                <div className="flex justify-end items-center pt-6 border-t border-border/50">
                  <Link
                    to="/contact"
                    className="text-accent-primary font-medium hover:text-cta-hover transition-colors inline-flex items-center gap-1 group/link"
                  >
                    Check Availability{" "}
                    <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 4: LOCATION ADVANTAGE */}
      <section className="py-24 md:py-32 bg-bg-primary">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="mb-10">Steps Away from Divine Darshan</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="pt-1">
                    <h5 className="font-semibold mb-1">
                      Shri Swami Samarth Samadhi Math
                    </h5>
                    <p className="text-text-secondary">~2 km away</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="pt-1">
                    <h5 className="font-semibold mb-1">
                      Sri Swami Samarth Vatavruksha Mandir
                    </h5>
                    <p className="text-text-secondary">~1.1 km away</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="pt-1">
                    <h5 className="font-semibold mb-1">
                      Solapur Railway Station
                    </h5>
                    <p className="text-text-secondary">~43 km away</p>
                  </div>
                </div>
              </div>
            </div>
            <ImageReveal className="h-[500px] rounded-2xl border border-border">
              <iframe
                src="https://maps.google.com/maps?q=Avadhut+Residency,+Maindargi+Road,+Akkalkot&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Avadhut Residency Location"
              ></iframe>
            </ImageReveal>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 5: REVIEWS */}
      <section className="py-24 md:py-32 bg-bg-secondary bg-noise border-y border-border/50">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="mb-6">What Devotees Say</h2>
            <div className="inline-flex items-center gap-3 bg-surface px-6 py-3 rounded-full border border-border">
              <Star className="w-5 h-5 text-accent-primary fill-accent-primary" />
              <span className="font-medium tracking-wide">
                4.4 / 5 on Google · 200+ Reviews
              </span>
            </div>
          </div>

          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 gap-8 snap-x">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-surface p-10 rounded-xl border border-border min-w-[320px] snap-center flex flex-col transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-[1.02] hover:border-accent-primary/30"
              >
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-14 h-14 bg-accent-primary/10 rounded-full flex items-center justify-center text-accent-primary font-serif text-2xl font-bold">
                    {["R", "S", "M"][i - 1]}
                  </div>
                  <div>
                    <h6 className="font-bold text-base mb-1">
                      {["Rajesh K.", "Sunita P.", "Mahesh D."][i - 1]}
                    </h6>
                    <div className="flex text-accent-primary">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-text-secondary italic leading-relaxed flex-grow">
                  "Clean rooms, warm staff, and great value for a pilgrimage
                  stay. Very close to the temple, making darshan easy for my
                  elderly parents."
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 6: FAQ */}
      <section className="py-24 md:py-32 bg-bg-primary">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Frequently Asked Questions</h2>
            <p className="text-text-secondary text-lg">
              Everything you need to know about your stay.
            </p>
          </div>
          <FAQAccordion />
        </ScrollReveal>
      </section>

      {/* SECTION 7: BOOKING CTA BAND */}
      <section className="py-24 md:py-32 bg-text-primary text-center">
        <ScrollReveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-bg-primary mb-8">Ready to Begin Your Yatra?</h2>
          <p className="text-bg-secondary opacity-90 text-xl mb-12 font-light">
            Call us or book online — 24-hour availability, simple and fast.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:9418589888"
              className="bg-accent-primary text-surface px-10 py-5 rounded-lg font-medium shadow-cta hover-spring flex items-center justify-center gap-3 text-lg group"
            >
              <Phone className="w-5 h-5" /> Call: 9418589888
            </a>
            <a
              href="https://wa.me/919418589888"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface border border-border text-text-primary px-10 py-5 rounded-lg font-medium hover:border-[#25D366] hover:text-[#25D366] transition-colors duration-300 flex items-center justify-center gap-3 text-lg"
            >
              <WhatsAppIcon className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
