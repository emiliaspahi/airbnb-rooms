import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-cream px-6 py-25">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="block text-[10px] tracking-[0.25em] uppercase text-aegean/70 mb-2">
            Σαρωνίδα
          </span>
          <h1 className="font-serif text-4xl text-petrol">Contact Us</h1>
          <p className="text-petrol/70 mt-4 max-w-md mx-auto">
            We'd love to hear from you! Reach out for bookings or any questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Info column */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-sand/40 text-aegean">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-petrol/60 mb-1">
                  Phone
                </p>
                <a
                  href="tel:+30XXXXXXXXXX"
                  className="text-petrol hover:text-aegean transition-colors"
                >
                  +30 XXX XXX XXXX
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-sand/40 text-aegean">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-petrol/60 mb-1">
                  Email
                </p>
                <a
                  href="mailto:emiliaspahi1@gmail.com"
                  className="text-petrol hover:text-aegean transition-colors"
                >
                  info@vaggosrooms.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-sand/40 text-aegean">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-petrol/60 mb-1">
                  Location
                </p>
                <p className="text-petrol">Saronida, Attica, Greece</p>
              </div>
            </div>
          </div>

          {/* Map column */}
          <div className="rounded-xl overflow-hidden shadow-sm h-[350px] md:h-full min-h-[350px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10610.284536496976!2d23.9223760138993!3d37.75589379750484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1ed0a777c22dd%3A0x681edb0dabae8a66!2sViva%20B%26B!5e0!3m2!1sel!2sgr!4v1789042184879!5m2!1sel!2sgr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Viva B&B Location"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
