export default function Home() {
  return (
    <>
      {/* Demo Banner */}
      <div className="fixed top-0 left-0 right-0 bg-sky-500 text-white text-center py-2 px-4 text-sm font-medium z-[1001]">
        ✨ This is a free redesign mockup created by Byldr — <a href="https://ryancwynar.github.io" className="underline hover:no-underline">Learn More</a>
      </div>

      {/* Navigation */}
      <nav className="fixed top-9 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-[1000] py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">❄️</span>
            </div>
            <span className="text-lg font-bold text-slate-800 hidden sm:block">Island Air</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-sky-600 transition-colors">Services</a>
            <a href="#why-us" className="hover:text-sky-600 transition-colors">Why Us</a>
            <a href="#contact" className="hover:text-sky-600 transition-colors">Contact</a>
          </div>
          <a 
            href="tel:5612783488" 
            className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
          >
            (561) 278-3488
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 bg-gradient-to-br from-slate-50 via-sky-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span>🏆</span> Delray Beach&apos;s Trusted AC Experts Since 1985
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Cool Comfort,<br />
              <span className="text-sky-500">Guaranteed.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Family-owned AC repair and installation serving Delray Beach, Boca Raton, and Palm Beach County. 24/7 emergency service when you need it most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:5612783488" 
                className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors shadow-lg shadow-sky-500/25"
              >
                <span>📞</span> Call Now
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-xl text-lg font-semibold border border-slate-200 transition-colors"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <span className="text-sm font-medium">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⏰</span>
              <span className="text-sm font-medium">24/7 Emergency</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏠</span>
              <span className="text-sm font-medium">Family Owned</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="text-sm font-medium">5-Star Rated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Complete HVAC solutions for your home and business. Quality work at affordable prices.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Cards */}
            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center text-2xl mb-6">🔧</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AC Repair</h3>
              <p className="text-slate-600">Fast, reliable repairs for all makes and models. We&apos;ll get your system running smoothly again.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center text-2xl mb-6">❄️</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AC Installation</h3>
              <p className="text-slate-600">New system installation with top brands. Energy-efficient options to lower your bills.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center text-2xl mb-6">🛠️</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Maintenance</h3>
              <p className="text-slate-600">Regular tune-ups to keep your system efficient and prevent costly breakdowns.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center text-2xl mb-6">🔥</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Heating</h3>
              <p className="text-slate-600">Heat pump and furnace services for those cooler Florida nights.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center text-2xl mb-6">🌬️</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Duct Services</h3>
              <p className="text-slate-600">Duct cleaning, repair, and replacement for improved air quality and efficiency.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-2xl mb-6">🚨</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">24/7 Emergency</h3>
              <p className="text-slate-600">AC emergency? We&apos;re available around the clock. Call anytime for immediate help.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 px-6 bg-gradient-to-br from-sky-600 to-blue-700 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Island Air?</h2>
            <p className="text-xl text-sky-100 max-w-2xl mx-auto">
              We&apos;ve been keeping South Florida cool since 1985. Here&apos;s why our neighbors trust us.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3">🏠 Family-Owned & Operated</h3>
              <p className="text-sky-100">We treat every customer like family. Our reputation is built on trust, cooperation, and team spirit.</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3">⚡ Fast Response Time</h3>
              <p className="text-sky-100">Don&apos;t suffer in the Florida heat. We pride ourselves on efficient response and quality repairs.</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3">💰 Affordable Pricing</h3>
              <p className="text-sky-100">Quality service doesn&apos;t have to break the bank. Professional work at competitive prices.</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-3">🛡️ Licensed & Insured</h3>
              <p className="text-sky-100">Fully licensed, bonded, and insured for your peace of mind. Professional service guaranteed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Serving South Florida</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Proudly serving Delray Beach and surrounding communities throughout Palm Beach County.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Delray Beach', 'Boca Raton', 'Palm Beach', 'Boynton Beach', 'Lake Worth', 'Wellington'].map((city) => (
              <span key={city} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-medium">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Stay Cool?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Call now for a free estimate or schedule your service appointment today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <a 
              href="tel:5612783488" 
              className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-8 py-4 rounded-xl text-xl font-bold transition-colors"
            >
              📞 (561) 278-3488
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-left border-t border-slate-700 pt-12">
            <div>
              <h4 className="font-bold text-sky-400 mb-2">Address</h4>
              <p className="text-slate-300">135 S. Congress Avenue<br />Delray Beach, FL 33445</p>
            </div>
            <div>
              <h4 className="font-bold text-sky-400 mb-2">Hours</h4>
              <p className="text-slate-300">Mon-Fri: 8am - 5pm<br />24/7 Emergency Service</p>
            </div>
            <div>
              <h4 className="font-bold text-sky-400 mb-2">Phone</h4>
              <p className="text-slate-300">(561) 278-3488<br />Call anytime for emergencies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-slate-950 text-slate-400 text-center text-sm">
        <p>© {new Date().getFullYear()} Island Air Conditioning. All rights reserved.</p>
        <p className="mt-2">135 S. Congress Avenue, Delray Beach, FL 33445 | (561) 278-3488</p>
      </footer>

      {/* Tracking Pixel */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              var params = new URLSearchParams(window.location.search);
              var ref = params.get('ref');
              if (ref) {
                var img = new Image();
                img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
              }
            })();
          `,
        }}
      />
    </>
  );
}
