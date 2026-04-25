import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  FileText,
  ShieldCheck,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-text-primary text-bg-primary pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-12 lg:col-span-4 lg:pr-8">
            <Link
              to="/"
              className="font-serif text-3xl font-bold text-accent-primary block mb-4"
            >
              Avadhut Residency
            </Link>
            <p className="text-bg-secondary opacity-80 leading-relaxed max-w-md">
              Premium Bhakta Niwas offering comfortable, clean, and peaceful
              stays for devotees visiting Akkalkot.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-xl font-serif font-semibold mb-6 text-accent-primary">
              Quick Links
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="hover:text-accent-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms"
                  className="hover:text-accent-primary transition-colors"
                >
                  Rooms & Tariff
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="hover:text-accent-primary transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/amenities"
                  className="hover:text-accent-primary transition-colors"
                >
                  Amenities
                </Link>
              </li>
              <li>
                <Link
                  to="/location"
                  className="hover:text-accent-primary transition-colors"
                >
                  Location
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-accent-primary transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-xl font-serif font-semibold mb-6 text-accent-primary">
              Policies
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 opacity-80">
                <Clock className="w-4 h-4 text-accent-primary flex-shrink-0" />
                <span>Check-in: 12:00 PM</span>
              </li>
              <li className="flex items-center gap-3 opacity-80">
                <Clock className="w-4 h-4 text-accent-primary flex-shrink-0" />
                <span>Check-out: 10:00 AM</span>
              </li>
              <li>
                <Link
                  to="/rooms"
                  className="flex items-center gap-3 hover:text-accent-primary transition-colors"
                >
                  <FileText className="w-4 h-4 text-accent-primary flex-shrink-0" />
                  <span>House Rules</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms"
                  className="flex items-center gap-3 hover:text-accent-primary transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-accent-primary flex-shrink-0" />
                  <span>Cancellation Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-xl font-serif font-semibold mb-6 text-accent-primary">
              Contact
            </h4>
            <address className="not-italic space-y-5 opacity-80">
              <a
                href="https://maps.app.goo.gl/eo7qCajCDLGiyqKL7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-accent-primary transition-colors group"
              >
                <MapPin className="w-5 h-5 text-accent-primary flex-shrink-0 mt-1" />
                <p className="leading-relaxed">
                  Maindargi Road, Near Sri Swami Samarth Vatavruksha Mandir,
                  Akkalkot, Solapur, Maharashtra 413216
                </p>
              </a>
              <a
                href="tel:9418589888"
                className="flex items-center gap-3 hover:text-accent-primary transition-colors group"
              >
                <Phone className="w-5 h-5 text-accent-primary flex-shrink-0" />
                <span>9418589888, 9418689888</span>
              </a>
              <a
                href="mailto:avadhutresidencyakkalkot2022@gmail.com"
                className="flex items-center gap-3 hover:text-accent-primary transition-colors group"
              >
                <Mail className="w-5 h-5 text-accent-primary flex-shrink-0" />
                <span className="break-all">
                  avadhutresidencyakkalkot2022@gmail.com
                </span>
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-text-secondary/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60">
          <p>
            &copy; {new Date().getFullYear()} Avadhut Residency & Bhakta Niwas.
            All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              to="#"
              className="hover:text-accent-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="#"
              className="hover:text-accent-primary transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
