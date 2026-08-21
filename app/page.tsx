import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Phone,
  Mail,
  MessageSquare,
  Star,
  MapPin,
  ShieldCheck,
  Compass,
  Car,
  Hotel,
  Plane,
} from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Tour Packages",
      description:
        "Sightseeing trips across Murudeshwar, Gokarna, Jog Falls, and coastal Karnataka.",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
      icon: Compass,
    },
    {
      title: "Car & Tempo Rental",
      description:
        "Clean sedans, SUVs, and tempo travellers with experienced drivers for any trip.",
      image:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
      icon: Car,
    },
    {
      title: "Hotel & Resort Booking",
      description:
        "Beachfront stays, luxury cottages, and budget hotels near Murudeshwar Temple.",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      icon: Hotel,
    },
    {
      title: "Flight & Train Assistance",
      description:
        "Convenient travel booking, airport transfers, and local transit assistance.",
      image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
      icon: Plane,
    },
  ];

  const reviews = [
    {
      name: "Suresh Kumar",
      location: "Bengaluru",
      rating: 5,
      comment:
        "Booked a 3-day coastal tour with RR Travels. The cab was spotless and the driver was punctual and courteous.",
    },
    {
      name: "Ananya Rao",
      location: "Mangaluru",
      rating: 5,
      comment:
        "Super smooth hotel and cab booking for our family trip to Murudeshwar Temple. Highly recommended!",
    },
    {
      name: "Vikram Devadiga",
      location: "Mumbai",
      rating: 5,
      comment:
        "Best travel service in Murudeshwar. Direct WhatsApp communication made everything quick and easy.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-500 selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80"
            alt="Scenic Background"
            fill
            priority
            className="object-cover object-center opacity-40 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-400 text-xs sm:text-sm font-semibold">
            <MapPin size={14} /> Murudeshwar's Trusted Travel Partner
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-serif tracking-tight text-white uppercase leading-tight">
            Explore The World With <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
              RR Tours & Travels
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-zinc-300 text-sm sm:text-base">
            Smooth, reliable, and premium travel packages, vehicle rentals, and
            customized tours in and around Karnataka.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="https://wa.me/916362182550?text=Hi%20RR%20Tours%20and%20Travels,%20I%20want%20to%20plan%20a%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3.5 rounded-full transition-all"
            >
              <MessageSquare size={18} />
              <span>WhatsApp Booking</span>
            </a>

            <a
              href="tel:6362182550"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-zinc-900 border border-amber-500/40 hover:bg-zinc-800 text-amber-400 font-semibold px-8 py-3.5 rounded-full transition-all"
            >
              <Phone size={18} />
              <span>Call +91 63621 82550</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[360px] sm:h-[450px] rounded-3xl overflow-hidden border border-zinc-800">
            <Image
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80"
              alt="Road Trip"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <span className="text-amber-400 font-semibold uppercase tracking-widest text-xs">
              About RR Travels
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              Crafting Unforgettable Journeys with Comfort & Trust
            </h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Located in Murudeshwar, RR Tours & Travels offers complete travel
              and transportation services across Karnataka. From family
              vacations and coastal sightseeing to religious pilgrimage tours,
              we prioritize comfort, safety, and transparent pricing.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <ShieldCheck className="text-amber-400 mb-2" size={24} />
                <h4 className="font-semibold text-white text-sm">
                  Experienced Drivers
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  Punctual and courteous drivers.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                <Star className="text-amber-400 mb-2" size={24} />
                <h4 className="font-semibold text-white text-sm">Top Rated</h4>
                <p className="text-xs text-zinc-400 mt-1">
                  100% customer satisfaction focus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-24 bg-zinc-900/40 border-y border-zinc-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-amber-400 font-semibold uppercase tracking-widest text-xs">
              What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              Our Signature Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 transition-all flex flex-col"
                >
                  <div className="relative h-48 w-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-black/70 p-2 rounded-full text-amber-400">
                      <Icon size={18} />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>
                    <a
                      href="https://wa.me/916362182550?text=Hi,%20I'm%20interested%20in%20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-amber-400 inline-flex items-center gap-1"
                    >
                      Enquire Now &rarr;
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section
        id="reviews"
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center space-y-3 mb-16">
          <span className="text-amber-400 font-semibold uppercase tracking-widest text-xs">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
            What Travelers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-400 mb-3">
                  {[...Array(r.rating)].map((_, index) => (
                    <Star key={index} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="text-zinc-300 text-xs italic leading-relaxed">
                  "{r.comment}"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="font-semibold text-white text-xs">
                  {r.name}
                </span>
                <span className="text-[11px] text-zinc-500">{r.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Contact Section */}
      <section id="contact" className="py-20 bg-black border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
            Plan Your Next Trip With Us
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md mx-auto">
            Reach out via your preferred app for instant vehicle booking and
            trip planning.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <a
              href="tel:6362182550"
              className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-amber-400/50 transition flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3">
                <Phone size={20} />
              </div>
              <span className="font-bold text-white text-sm">Direct Call</span>
              <span className="text-xs text-zinc-400 mt-1">
                +91 63621 82550
              </span>
            </a>

            <a
              href="https://wa.me/916362182550?text=Hi%20RR%20Tours%20and%20Travels"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-emerald-400/50 transition flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <MessageSquare size={20} />
              </div>
              <span className="font-bold text-white text-sm">WhatsApp</span>
              <span className="text-xs text-zinc-400 mt-1">Chat Instantly</span>
            </a>

            <a
              href="mailto:purundevadiga8055@gmail.com"
              className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-rose-400/50 transition flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-3">
                <Mail size={20} />
              </div>
              <span className="font-bold text-white text-sm">Email</span>
              <span className="text-xs text-zinc-400 mt-1">
                purundevadiga8055@gmail.com
              </span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
