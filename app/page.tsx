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
      image: "/imagepage2.jpeg",
      // "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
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
      title: "Airport Pickup & Drop",
      description:
        "Punctual airport transfers, flight assistance, and hassle-free terminal drop-offs.",
      image: "/imagepage5a.jpeg",
      // "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
      icon: Plane,
    },
  ];

  const reviews = [
    {
      name: "Akash Gupta",
      // location: "Bengaluru",
      rating: 5,
      comment:
        "I had the pleasure of booking a taxi for a two day trip with Raghu(owner- RR tour&travels), and I must say, it was an absolutely fantastic experience from start to finish.I along with my parents were travelling to some of the divine places situated in the Western Ghats, Raghu went above and beyond to assist us throughout the journey, ensuring everything was seamless and comfortable.",
    },
    {
      name: "Hrushikesh K",
      // location: "Mangaluru",
      rating: 5,
      comment:
        "We had a wonderful trip with Raghu from RR Travels. He is an amazing driver—very calm, friendly, and professional. He took us smoothly from Mookambika to Murdeshwar and Udupi, and even showed us three extra temples on the way, which made the journey more special. His driving was safe, and he guided us nicely at every place. Overall, it was a great experience and excellent service. Highly recommend Raghu and RR Travels for anyone planning this route! Thanks Raghu!",
    },
    {
      name: "Chigullapally Rahul",
      // location: "Mumbai",
      rating: 5,
      comment:
        "We have taken RR cab services from Murdeshwar to Gokarna for 2 days, the trip was pleasant and Raghu brother has shown all places and explained as guide, also his driving was calm and talking to people was so respectful. Will recommend this service for anyone want cab services",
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
            <MapPin size={14} /> Murudeshwar&apos;s Trusted Travel Partner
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
              href="https://wa.me/919663904797?text=Hi%20RR%20Tours%20and%20Travels,%20I%20want%20to%20plan%20a%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3.5 rounded-full transition-all"
            >
              <MessageSquare size={18} />
              <span>WhatsApp Booking</span>
            </a>

            <a
              href="tel:9663904797"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-zinc-900 border border-amber-500/40 hover:bg-zinc-800 text-amber-400 font-semibold px-8 py-3.5 rounded-full transition-all"
            >
              <Phone size={18} />
              <span>Call +91 9663904797</span>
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
          <div className="relative h-[280px] sm:h-[360px] md:h-[400px] lg:h-[450px] rounded-3xl overflow-hidden border border-zinc-800">
            <Image
              // src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80"
              src="/imagepage1a.jpeg"
              alt="Road Trip"
              fill
              className="object-contain object-center"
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
        // className="py-24 bg-zinc-900/40 border-y border-zinc-800"
        className="py-12 sm:py-14 md:py-16 lg:py-18 bg-zinc-900/40 border-y border-zinc-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <div className="text-center space-y-3 mb-16"> */}
          <div className="text-center space-y-3 mb-8 sm:mb-10">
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
                  {/* <div className="relative h-48 w-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-black/70 p-2 rounded-full text-amber-400">
                      <Icon size={18} />
                    </div>
                  </div> */}
                  <div className="relative w-full h-[200px] sm:h-[220px] md:h-[240px] lg:h-[200px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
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
                      href="https://wa.me/919663904797?text=Hi%20RR%20Tours%20and%20Travels,%20"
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
        // className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        // className="py-12 sm:py-16 md:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        className="py-12 sm:py-14 md:py-16 lg:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* <div className="text-center space-y-3 mb-16"> */}
        {/* <div className="text-center space-y-3 mb-10 sm:mb-12 md:mb-16"> */}
        <div className="text-center space-y-3 mb-8 sm:mb-10">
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
      {/* Languages Section */}
      {/* <section className="py-10 sm:py-12 md:py-14 bg-zinc-950 border-b border-zinc-800"> */}
      {/* <section className="py-8 sm:py-10 md:py-12 bg-zinc-950 border-b border-zinc-800"> */}
      <section className="py-8 sm:py-10 md:py-12 bg-zinc-950 border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <div className="text-center space-y-3 mb-10"> */}
          {/* <div className="text-center space-y-3 mb-6 sm:mb-8"> */}
          <div className="text-center space-y-3 mb-6 sm:mb-8">
            <span className="text-amber-400 font-semibold uppercase tracking-widest text-xs">
              Easy Communication
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              We Speak Your Language
            </h2>

            <p className="text-zinc-400 text-sm max-w-xl mx-auto">
              Communicate with us comfortably in your preferred language while
              planning your perfect journey.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { native: "ಕನ್ನಡ", name: "Kannada" },
              { native: "हिंदी", name: "Hindi" },
              { native: "తెలుగు", name: "Telugu" },
              { native: "தமிழ்", name: "Tamil" },
              { native: "മലയാളം", name: "Malayalam" },
              { native: "English", name: "English" },
            ].map((language) => (
              <div
                key={language.name}
                //   className="group p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-900/80 transition-all text-center"
                // >
                className="group p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-900/80 transition-all text-center"
              >
                <div className="text-amber-400 text-xl sm:text-2xl font-semibold mb-2 group-hover:scale-105 transition-transform">
                  {language.native}
                </div>

                <p className="text-xs text-zinc-400">{language.name}</p>
              </div>
            ))}
          </div>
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
              href="tel:9663904797"
              className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-amber-400/50 transition flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3">
                <Phone size={20} />
              </div>
              <span className="font-bold text-white text-sm">Direct Call</span>
              <span className="text-xs text-zinc-400 mt-1">+91 9663904797</span>
            </a>

            <a
              href="https://wa.me/919663904797?text=Hi%20RR%20Tours%20and%20Travels"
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
              href="mailto:Raghu143devadiga@gmail.com"
              className="p-6 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-rose-400/50 transition flex flex-col items-center"
            >
              <div className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-3">
                <Mail size={20} />
              </div>
              <span className="font-bold text-white text-sm">Email</span>
              <span className="text-xs text-zinc-400 mt-1">
                Raghu143devadiga@gmail.com
              </span>
            </a>
          </div>
        </div>
      </section>
      {/* Floating WhatsApp Button */}
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919663904797?text=Hi%20RR%20Tours%20and%20Travels,%20I%20want%20to%20plan%20a%20trip."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with RR Tours and Travels on WhatsApp"
        // className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-110"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-110"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          // className="w-8 h-8 sm:w-9 sm:h-9"
          className="w-5 h-5 sm:w-7 sm:h-7"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .17 5.33.17 11.88c0 2.09.55 4.13 1.59 5.93L.1 24l6.34-1.66a11.87 11.87 0 0 0 5.6 1.4h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.41-8.38ZM12.05 21.7h-.01a9.82 9.82 0 0 1-5.01-1.37l-.36-.21-3.76.98 1-3.67-.23-.38a9.82 9.82 0 0 1-1.51-5.18c0-5.42 4.41-9.83 9.84-9.83a9.77 9.77 0 0 1 6.96 2.89 9.78 9.78 0 0 1 2.88 6.97c0 5.42-4.41 9.83-9.83 9.83Zm5.39-7.37c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>

      <Footer />
    </div>
  );
}
