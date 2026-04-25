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
  Quote,
} from "lucide-react";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { ScrollReveal } from "../components/ScrollReveal";
import { ImageReveal } from "../components/ImageReveal";
import { FAQAccordion } from "../components/FAQAccordion";

const reviews = [
  {
    name: "Dinesh Parab",
    initial: "D",
    rating: 5,
    review:
      "Strategically located at the correct location, this hotel is a must stay place. Safe for a family as they give room only to families. The room itself a 1 bhk, spacious. A family of 7 can be comfortable. The service will give you a cozy family like feeling.",
  },
  {
    name: "Swapnaj Tolnure",
    initial: "S",
    rating: 5,
    review:
      "Avdhut Residency in Akkalkot is an excellent choice for devotees visiting Shri Swami Samarth Mandir. The rooms are clean, comfortable, and well-maintained, providing a peaceful atmosphere for rest and reflection. The staff is friendly and attentive, ensuring a pleasant stay. What truly stands out is their satvik food—fresh, hygienic, and prepared with care, adding to the spiritual experience. The residency's proximity to the temple makes it incredibly convenient for frequent visits. Overall, Avdhut Residency offers a perfect blend of comfort and devotion, making it a highly recommended place to stay for anyone visiting Akkalkot.",
  },
  {
    name: "Sagarika Raul",
    initial: "S",
    rating: 5,
    review:
      "I really enjoyed my stay here! The room was super clean and cozy, and the staff were friendly and always ready to help. The hotel's location made it easy to get around.",
  },
];

const roomPreviews = [
  {
    name: "AC Room",
    image: "/images/IMG_0488.JPG",
    description:
      "Perfect for couples or small families. Attached bathroom, clean linens.",
  },
  {
    name: "Non-AC Room",
    image: "/images/IMG_0529.JPG",
    description:
      "Budget-friendly comfort with excellent ventilation and all basic amenities.",
  },
  {
    name: "1 BHK AC Flat",
    image: "/images/IMG_0517.JPG",
    description:
      "Premium spacious setup with air conditioning for larger families or groups traveling together.",
  },
  {
    name: "1 BHK Non-AC Flat",
    image: "/images/IMG_0505.JPG",
    description:
      "Spacious setup for larger families or groups traveling together.",
  },
];

export function Home() {
  return (
    <div className="bg-bg-primary">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[100dvh] w-full flex flex-col justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://fastly.picsum.photos/id/365/1920/1080.jpg?blur=2&hmac=SCNSbNA3eFZn01hHJu-TIGiZHPz1NKX4Ww0jcNKupek"
            referrerPolicy="no-referrer"
            alt="Avadhut Residency Exterior"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-text-primary/20 to-text-primary/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 md:px-8 lg:px-12 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="max-w-3xl flex flex-col gap-6 md:gap-8 text-center md:text-left items-center md:items-start"
          >
            <h6 className="text-accent-primary tracking-[0.15em] uppercase text-xs sm:text-sm font-bold">
              Akkalkot · Swami Samarth Devotee Stay
            </h6>
            <h1 className="text-surface text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Avadhut Residency Bhakta Niwas
            </h1>
            <h4 className="text-surface/90 font-medium text-lg md:text-xl lg:text-2xl max-w-2xl">
              Comfortable, clean, and peaceful — 1km from Swami Samarth Mandir
            </h4>
            <div className="inline-flex items-center gap-3 bg-surface/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-surface/20">
              <Star className="w-5 h-5 text-accent-primary fill-accent-primary" />
              <span className="text-surface font-medium tracking-wide">
                4.4 / 5 · 10,000+ Devotees Stayed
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
              className="flex flex-wrap gap-4 justify-center md:justify-start w-full"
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
            {roomPreviews.map((room) => (
              <div
                key={room.name}
                className="bg-surface rounded-xl overflow-hidden border border-border transition-colors duration-500 hover:border-accent-primary/40 group flex flex-col"
              >
                <ImageReveal className="h-72">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  />
                </ImageReveal>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="mb-3">{room.name}</h3>
                  <p className="text-text-secondary mb-8 flex-grow leading-relaxed">
                    {room.description}
                  </p>
                  <div className="flex justify-end items-center pt-6 border-t border-border/50">
                    <Link
                      to="/rooms"
                      className="text-accent-primary font-medium hover:text-cta-hover transition-colors inline-flex items-center gap-1 group/link"
                    >
                      View Details{" "}
                      <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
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

      {/* SECTION 5: REAL GOOGLE REVIEWS */}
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
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-surface p-10 rounded-xl border border-border min-w-[320px] snap-center flex flex-col transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-[1.02] hover:border-accent-primary/30 hover:shadow-soft"
              >
                {/* Google badge */}
                <div className="flex items-center gap-2 mb-6">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  <span className="text-xs font-medium text-text-secondary tracking-wide uppercase">
                    Google Review
                  </span>
                </div>

                {/* Reviewer info */}
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-14 h-14 bg-accent-primary/10 rounded-full flex items-center justify-center text-accent-primary font-serif text-2xl font-bold">
                    {review.initial}
                  </div>
                  <div>
                    <h6 className="font-bold text-base mb-1">
                      {review.name}
                    </h6>
                    <div className="flex text-accent-primary">
                      {[...Array(review.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="relative flex-grow">
                  <Quote className="w-8 h-8 text-accent-primary/15 absolute -top-1 -left-1" />
                  <p className="text-text-secondary italic leading-relaxed pl-6">
                    "{review.review}"
                  </p>
                </div>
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
