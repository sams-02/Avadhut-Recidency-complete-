import { Phone, MapPin } from "lucide-react";
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon";
import { ScrollReveal } from "../components/ScrollReveal";

export function Contact() {
  return (
    <div className="bg-bg-primary min-h-screen pt-32 pb-20">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="mb-4">Contact & Booking</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            We are available 24/7 to assist you with your booking and answer any questions about your stay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-border">
            <h3 className="mb-8 text-accent-primary">Get in Touch</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">Call Us (24/7)</h5>
                  <a href="tel:9418589888" className="text-xl text-text-primary hover:text-accent-primary transition-colors">9418589888, 9418689888</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#25D366]/10 p-4 rounded-full text-[#25D366]">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">WhatsApp</h5>
                  <a href="https://wa.me/919418589888" target="_blank" rel="noopener noreferrer" className="text-xl text-text-primary hover:text-[#25D366] transition-colors">Message us on WhatsApp</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent-primary/10 p-4 rounded-full text-accent-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-semibold mb-1">Address</h5>
                  <p className="text-text-secondary">
                    Maindargi Road, Near Swami Samarth Mandir<br />
                    Akkalkot, Maharashtra 413216
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-border">
            <h3 className="mb-6">Send an Inquiry</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-secondary">Full Name</label>
                  <input type="text" id="name" className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-text-secondary">Phone Number</label>
                  <input type="tel" id="phone" className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" placeholder="+91 00000 00000" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="checkin" className="text-sm font-medium text-text-secondary">Check-in Date</label>
                  <input type="date" id="checkin" className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="checkout" className="text-sm font-medium text-text-secondary">Check-out Date</label>
                  <input type="date" id="checkout" className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors text-text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-secondary">Message / Special Requests</label>
                <textarea id="message" rows={4} className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-accent-primary transition-colors resize-none text-text-primary" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="w-full bg-accent-primary text-surface py-4 rounded-lg font-medium shadow-cta hover-spring transition-transform">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
