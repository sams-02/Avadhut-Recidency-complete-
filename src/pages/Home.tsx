import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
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
import { ImageSlider } from "../components/ImageSlider";
import { FAQAccordion } from "../components/FAQAccordion";
import { TestimonialCarousel } from "../components/TestimonialCarousel";
import { useLanguage } from "../i18n/LanguageContext";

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
      "Excellent choice for devotees! Clean rooms, peaceful atmosphere, and friendly staff. Their satvik food is fresh and prepared with care. Its proximity to the temple makes it incredibly convenient. Highly recommended!",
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
    images: ["https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791272/IMG_0518_ppdbyo.jpg"],
    description:
      "Perfect for couples or small families. Attached bathroom, clean linens.",
  },
  {
    name: "Non-AC Room",
    images: ["https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791426/IMG_0529_ntumhr.jpg"],
    description:
      "Budget-friendly comfort with excellent ventilation and all basic amenities.",
  },
  {
    name: "1 BHK AC Flat",
    images: [
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791093/IMG_0441_odfwsl.jpg",
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1778932326/IMG_0465_tmzdug.jpg",
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791218/IMG_0517_pgnjyl.jpg"
    ],
    description:
      "Premium spacious setup with air conditioning for larger families or groups traveling together.",
  },
  {
    name: "1 BHK Non-AC Flat",
    images: [
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791317/IMG_0511_gwh137.jpg",
      "https://res.cloudinary.com/deagaoa3v/image/upload/q_auto/f_auto/v1777791196/IMG_0505_u63hfr.jpg"
    ],
    description:
      "Spacious setup for larger families or groups traveling together.",
  },
];

export function Home() {
  const { t } = useLanguage();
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
              {t("Akkalkot · Swami Samarth Devotee Stay")}
            </h6>
            <h1 className="text-surface text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              {t("Avadhut Residency Bhakta Niwas")}
            </h1>
            <h4 className="text-surface/90 font-medium text-lg md:text-xl lg:text-2xl max-w-2xl">
              {t("Comfortable, clean, and peaceful — 1km from Swami Samarth Mandir")}
            </h4>
            <div className="inline-flex items-center gap-3 bg-surface/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-surface/20">
              <Star className="w-5 h-5 text-accent-primary fill-accent-primary" />
              <span className="text-surface font-medium tracking-wide">
                {t("4.4 / 5 · 10,000+ Devotees Stayed")}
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
                {t("Book Your Stay")}{" "}
                <span className="text-xl inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1.5">
                  →
                </span>
              </a>
              <Link
                to="/rooms"
                className="bg-transparent border border-surface/50 text-surface px-8 py-4 rounded-lg font-medium hover:bg-surface/10 transition-colors duration-300 inline-flex justify-center items-center"
              >
                {t("View Rooms")}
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
                {t("Power Backup")}
              </span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <Car className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="font-medium text-sm md:text-base tracking-wide">
                {t("Free Parking")}
              </span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <ArrowUpCircle className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="font-medium text-sm md:text-base tracking-wide">
                {t("Elevator")}
              </span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <Clock className="w-5 h-5 text-accent-primary flex-shrink-0" />
              <span className="font-medium text-sm md:text-base tracking-wide">
                {t("24-Hour Staff")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ROOMS PREVIEW */}
      <section className="py-24 md:py-32 bg-bg-secondary bg-noise">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-text-primary">{t("Choose Your Stay")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roomPreviews.map((room) => (
              <div
                key={room.name}
                className="bg-surface rounded-xl overflow-hidden border border-border transition-colors duration-500 hover:border-accent-primary/40 group flex flex-col"
              >
                <ImageReveal className="h-80 sm:h-96">
                  <ImageSlider 
                    images={room.images} 
                    interval={4000}
                    className="w-full h-full"
                    imageClassName="transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                  />
                </ImageReveal>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="mb-3">{t(room.name)}</h3>
                  <p className="text-text-secondary mb-8 flex-grow leading-relaxed">
                    {t(room.description)}
                  </p>
                  <div className="flex justify-end items-center pt-6 border-t border-border/50">
                    <Link
                      to="/rooms"
                      className="text-accent-primary font-medium hover:text-cta-hover transition-colors inline-flex items-center gap-1 group/link"
                    >
                      {t("View Details")}{" "}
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
              <h2 className="mb-10">{t("Steps Away from Divine Darshan")}</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="pt-1">
                    <h5 className="font-semibold mb-1">
                      {t("Shri Swami Samarth Samadhi Math")}
                    </h5>
                    <p className="text-text-secondary">{t("~2 km away")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="pt-1">
                    <h5 className="font-semibold mb-1">
                      {t("Sri Swami Samarth Vatavruksha Mandir")}
                    </h5>
                    <p className="text-text-secondary">{t("~1.1 km away")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="pt-1">
                    <h5 className="font-semibold mb-1">
                      {t("Solapur Railway Station")}
                    </h5>
                    <p className="text-text-secondary">{t("~43 km away")}</p>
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
      <section className="py-24 md:py-32 bg-bg-secondary bg-noise border-y border-border/50 overflow-hidden">
        <ScrollReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-6">{t("What Devotees Say")}</h2>
            <div className="inline-flex items-center gap-3 bg-surface px-6 py-3 rounded-full border border-border">
              <Star className="w-5 h-5 text-accent-primary fill-accent-primary" />
              <span className="font-medium tracking-wide">
                {t("4.4 / 5 on Google · 200+ Reviews")}
              </span>
            </div>
          </div>

          <div className="relative w-full">
            <TestimonialCarousel reviews={reviews} />
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 6: FAQ */}
      <section className="py-24 md:py-32 bg-bg-primary">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">{t("Frequently Asked Questions")}</h2>
            <p className="text-text-secondary text-lg">
              {t("Everything you need to know about your stay.")}
            </p>
          </div>
          <FAQAccordion />
        </ScrollReveal>
      </section>

      {/* SECTION 7: BOOKING CTA BAND */}
      <section className="py-24 md:py-32 bg-text-primary text-center">
        <ScrollReveal className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-bg-primary mb-8">{t("Ready to Begin Your Yatra?")}</h2>
          <p className="text-bg-secondary opacity-90 text-xl mb-12 font-light">
            {t("Call us or book online — 24-hour availability, simple and fast.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:9418589888"
              className="bg-accent-primary text-surface px-10 py-5 rounded-lg font-medium shadow-cta hover-spring flex items-center justify-center gap-3 text-lg group"
            >
              <Phone className="w-5 h-5" /> {t("Call: 9418589888")}
            </a>
            <a
              href="https://wa.me/919418589888"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface border border-border text-text-primary px-10 py-5 rounded-lg font-medium hover:border-[#25D366] hover:text-[#25D366] transition-colors duration-300 flex items-center justify-center gap-3 text-lg"
            >
              <WhatsAppIcon className="w-5 h-5" /> {t("WhatsApp Us")}
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
