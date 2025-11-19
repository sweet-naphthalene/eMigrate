import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { Page, CountryInfo } from './types';
import { STUDENT_COUNTRIES, VISIT_COUNTRIES, PACKAGES, TESTIMONIALS } from './constants';
import { 
  Plane, GraduationCap, Map, Briefcase, CheckCircle, ArrowRight, 
  Calendar, Users, Star, Search, Phone, FileText, Bus, Mail, MapPin, Clock
} from 'lucide-react';
import VisaChecker from './components/VisaChecker';

// --- SUB-COMPONENTS FOR PAGES ---

const Hero = ({ onCtaClick }: { onCtaClick: (p: Page) => void }) => (
  <div className="relative h-[600px] lg:h-[700px] flex items-center">
    <div className="absolute inset-0">
      <img 
        src="https://picsum.photos/1920/1080?random=99" 
        alt="Travel Hero" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 to-navy-900/40"></div>
    </div>
    <div className="container mx-auto px-6 relative z-10 text-white">
      <div className="max-w-3xl animate-fade-in-up">
        <h2 className="text-sky-400 font-bold tracking-widest uppercase mb-4 text-sm">Welcome to Emigrate</h2>
        <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-tight mb-6">
          Your Future. <br/>
          Your Journey.
        </h1>
        <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-xl">
          Trusted student consultancy and premium travel services. We turn your global ambitions into reality with expert guidance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => onCtaClick(Page.STUDENT_CONSULTANCY)}
            className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
          >
            <GraduationCap size={20} /> Apply for Student Visa
          </button>
          <button 
            onClick={() => onCtaClick(Page.AIR_TICKETS)}
            className="bg-white hover:bg-gray-100 text-navy-900 px-8 py-4 rounded-full font-semibold transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
          >
            <Plane size={20} /> Book a Flight
          </button>
        </div>
      </div>
    </div>
  </div>
);

const ServiceCard = ({ icon: Icon, title, desc, onClick }: any) => (
  <div 
    onClick={onClick}
    className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group cursor-pointer"
  >
    <div className="w-14 h-14 bg-navy-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-500 transition-colors">
      <Icon className="text-navy-900 group-hover:text-white transition-colors" size={28} />
    </div>
    <h3 className="text-xl font-bold text-navy-900 mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed mb-6">{desc}</p>
    <div className="flex items-center text-sky-500 font-medium group-hover:translate-x-2 transition-transform">
      Learn More <ArrowRight size={16} className="ml-2" />
    </div>
  </div>
);

const CountryCard: React.FC<{ country: CountryInfo, onClick: () => void }> = ({ country, onClick }) => (
  <div className="group overflow-hidden rounded-2xl shadow-lg bg-white cursor-pointer" onClick={onClick}>
    <div className="h-48 overflow-hidden relative">
      <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-navy-900/0 transition-colors z-10"></div>
      <img src={country.image} alt={country.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-navy-900 mb-2">{country.name}</h3>
      <p className="text-gray-500 text-sm line-clamp-2 mb-4">{country.description}</p>
      <div className="flex items-center text-sky-600 text-sm font-medium">
        View Requirements <ArrowRight size={14} className="ml-1" />
      </div>
    </div>
  </div>
);

const BookingForm = ({ type }: { type: 'Flight' | 'Bus' }) => (
  <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
    <h3 className="text-2xl font-bold text-navy-900 mb-6 flex items-center gap-2">
      {type === 'Flight' ? <Plane className="text-sky-500" /> : <Bus className="text-sky-500" />}
      Search {type}s
    </h3>
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
          <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none" placeholder="City or Airport" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
          <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none" placeholder="Destination" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Departure</label>
          <input type="date" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Return (Optional)</label>
          <input type="date" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Travelers</label>
          <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none">
            <option>1 Adult</option>
            <option>2 Adults</option>
            <option>2 Adults, 1 Child</option>
          </select>
        </div>
      </div>
      <button className="w-full bg-navy-900 hover:bg-navy-800 text-white py-4 rounded-lg font-semibold shadow-lg transition-colors">
        Search Availability
      </button>
    </form>
  </div>
);

const ContactSection = () => (
  <div className="bg-white p-8 rounded-2xl shadow-lg">
    <h2 className="text-2xl font-bold text-navy-900 mb-6">Send us a Message</h2>
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" />
        <input type="email" placeholder="Email Address" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" />
      </div>
      <input type="text" placeholder="Phone Number" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none" />
      <textarea placeholder="How can we help you?" rows={4} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"></textarea>
      <button className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors w-full md:w-auto">
        Submit Inquiry
      </button>
    </form>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo | null>(null);

  // Reset scroll on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedCountry]);

  // --- PAGE RENDERING LOGIC ---

  const renderHome = () => (
    <>
      <Hero onCtaClick={setCurrentPage} />
      
      {/* Features Grid */}
      <section className="py-20 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-4">Our Premium Services</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Comprehensive travel and consultancy solutions tailored to your needs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            icon={GraduationCap} 
            title="Student Consultancy" 
            desc="Expert guidance for admission in top universities across UK, Canada, USA, and Australia."
            onClick={() => setCurrentPage(Page.STUDENT_CONSULTANCY)}
          />
          <ServiceCard 
            icon={FileText} 
            title="Visit Visas" 
            desc="Hassle-free processing for tourist and business visas with high success rates."
            onClick={() => setCurrentPage(Page.VISIT_VISA)}
          />
          <ServiceCard 
            icon={Plane} 
            title="Air Ticketing" 
            desc="Best deals on international and domestic flights. 24/7 booking support."
            onClick={() => setCurrentPage(Page.AIR_TICKETS)}
          />
          <ServiceCard 
            icon={Map} 
            title="Travel Packages" 
            desc="Customized honeymoon, family, and adventure tours."
            onClick={() => setCurrentPage(Page.PACKAGES)}
          />
          <ServiceCard 
            icon={Bus} 
            title="Road Travel" 
            desc="Comfortable inter-city and cross-border bus ticket bookings."
            onClick={() => setCurrentPage(Page.ROAD_TICKETS)}
          />
          <ServiceCard 
            icon={Users} 
            title="Expert Consultation" 
            desc="Talk to our senior consultants to plan your career or trip perfectly."
            onClick={() => setCurrentPage(Page.CONTACT)}
          />
        </div>
      </section>

      {/* Interactive Visa Tool Section */}
      <section className="bg-gray-50 py-20 border-y border-gray-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
                <h2 className="text-4xl font-serif font-bold text-navy-900 mb-6">Check Your Visa Eligibility Instantly</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  Unsure about the documents you need for your next trip or study plan? 
                  Use our intelligent visa checker tool to get a quick overview of requirements, 
                  eligibility criteria, and estimated processing times.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center text-sky-600">
                      <FileText size={20} />
                    </div>
                    <span className="font-medium text-navy-900">Document Checklists</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center text-sky-600">
                      <Clock size={20} />
                    </div>
                    <span className="font-medium text-navy-900">Processing Times</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center text-sky-600">
                      <CheckCircle size={20} />
                    </div>
                    <span className="font-medium text-navy-900">Success Probability Assessment</span>
                  </li>
                </ul>
             </div>
             <div className="relative z-10">
                <VisaChecker />
             </div>
          </div>
        </div>
      </section>

      {/* Stats/Trust */}
      <section className="bg-navy-900 py-20 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-sky-500 mb-2">5,000+</div>
              <div className="text-sm uppercase tracking-wider opacity-80">Visas Approved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sky-500 mb-2">120+</div>
              <div className="text-sm uppercase tracking-wider opacity-80">Universities</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sky-500 mb-2">50+</div>
              <div className="text-sm uppercase tracking-wider opacity-80">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sky-500 mb-2">98%</div>
              <div className="text-sm uppercase tracking-wider opacity-80">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif font-bold text-navy-900 text-center mb-12">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-sky-500">
                <p className="text-gray-600 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-navy-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const renderCountries = (countries: CountryInfo[], title: string, subtitle: string) => (
    <div className="container mx-auto px-6 py-16 animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-navy-900 mb-4">{title}</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
      </div>
      
      {selectedCountry ? (
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
          <div className="h-64 md:h-80 relative">
            <img src={selectedCountry.image} alt={selectedCountry.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h2 className="text-5xl text-white font-serif font-bold">{selectedCountry.name}</h2>
            </div>
            <button 
              onClick={() => setSelectedCountry(null)}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
            >
              Close Details
            </button>
          </div>
          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-4">Overview</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedCountry.description}</p>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-4">Requirements</h3>
                  <ul className="space-y-3">
                    {selectedCountry.requirements?.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-gray-700">
                        <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedCountry.universities && (
                  <div>
                    <h3 className="text-2xl font-bold text-navy-900 mb-4">Top Universities</h3>
                    <div className="flex flex-wrap gap-3">
                      {selectedCountry.universities.map((uni, idx) => (
                        <span key={idx} className="bg-navy-50 text-navy-800 px-4 py-2 rounded-full text-sm font-medium border border-navy-100">
                          {uni}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="lg:col-span-1">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 sticky top-24">
                  <h4 className="font-bold text-navy-900 mb-4 text-lg">Quick Facts</h4>
                  {selectedCountry.cost && (
                    <div className="mb-4">
                      <div className="text-xs text-gray-500 uppercase">Est. Cost</div>
                      <div className="font-semibold text-sky-600">{selectedCountry.cost}</div>
                    </div>
                  )}
                  <div className="mb-6">
                    <div className="text-xs text-gray-500 uppercase">Processing Time</div>
                    <div className="font-semibold text-navy-800">4 - 8 Weeks (Approx)</div>
                  </div>
                  <button onClick={() => setCurrentPage(Page.CONTACT)} className="w-full bg-navy-900 text-white py-3 rounded-lg font-semibold hover:bg-navy-800 transition-colors">
                    Start Application
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {countries.map(country => (
            <CountryCard key={country.id} country={country} onClick={() => setSelectedCountry(country)} />
          ))}
        </div>
      )}
    </div>
  );

  const renderBookings = (type: 'Flight' | 'Bus') => (
    <div className="container mx-auto px-6 py-16 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-4xl font-serif font-bold text-navy-900 mb-6">
            Book Your {type === 'Flight' ? 'Air' : 'Bus'} Tickets
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Enjoy seamless booking experiences with Emigrate. We partner with top {type === 'Flight' ? 'airlines' : 'transport operators'} to ensure comfort and affordability.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 text-navy-800 font-medium">
              <CheckCircle className="text-sky-500" /> 24/7 Support
            </li>
            <li className="flex items-center gap-3 text-navy-800 font-medium">
              <CheckCircle className="text-sky-500" /> Competitive Pricing
            </li>
            <li className="flex items-center gap-3 text-navy-800 font-medium">
              <CheckCircle className="text-sky-500" /> Instant Confirmation
            </li>
          </ul>
        </div>
        <BookingForm type={type} />
      </div>
    </div>
  );

  const renderPackages = () => (
    <div className="container mx-auto px-6 py-16 animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-navy-900 mb-4">Curated Travel Packages</h2>
        <p className="text-gray-600">Explore the world with our exclusive holiday deals.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PACKAGES.map(pkg => (
          <div key={pkg.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="h-60 relative">
              <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-sky-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                {pkg.type}
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-navy-900">{pkg.title}</h3>
                <div className="text-lg font-bold text-sky-600">{pkg.price}</div>
              </div>
              <div className="flex items-center text-gray-500 text-sm mb-6">
                <Calendar size={14} className="mr-2" /> {pkg.duration}
              </div>
              <ul className="space-y-2 mb-6">
                {pkg.features.map((f, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-sky-500 rounded-full mr-2"></div> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white py-2 rounded-lg font-semibold transition-colors">
                View Itinerary
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="container mx-auto px-6 py-16 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-navy-900 mb-4">Contact Us</h2>
          <p className="text-gray-600">Visit our office or send us a message. We are here to help.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
             <Phone className="w-10 h-10 text-sky-500 mx-auto mb-4" />
             <h3 className="font-bold text-navy-900 mb-2">Phone</h3>
             <p className="text-gray-600">+8801339876630</p>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
             <Mail className="w-10 h-10 text-sky-500 mx-auto mb-4" />
             <h3 className="font-bold text-navy-900 mb-2">Email</h3>
             <p className="text-gray-600">emigrate.bd@gmail.com</p>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
             <MapPin className="w-10 h-10 text-sky-500 mx-auto mb-4" />
             <h3 className="font-bold text-navy-900 mb-2">Location</h3>
             <p className="text-gray-600">Rasos 1, Raynogor, Sylhet , Bangladesh</p>
           </div>
        </div>

        <ContactSection />
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="container mx-auto px-6 py-16 animate-fade-in">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
         <div>
           <img src="https://picsum.photos/800/1000?random=88" alt="Office" className="rounded-2xl shadow-2xl" />
         </div>
         <div>
            <h2 className="text-4xl font-serif font-bold text-navy-900 mb-6">About Emigrate</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Established in 2010, Emigrate has grown to become a global leader in student consultancy and travel management. We believe in the power of education and exploration to transform lives.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our team consists of certified visa consultants, travel experts, and destination specialists dedicated to providing transparent, efficient, and personalized services.
            </p>
            <div className="grid grid-cols-2 gap-6">
               <div className="border-l-4 border-sky-500 pl-4">
                 <div className="font-bold text-navy-900 text-xl">Certified</div>
                 <div className="text-gray-500">Immigration Agents</div>
               </div>
               <div className="border-l-4 border-sky-500 pl-4">
                 <div className="font-bold text-navy-900 text-xl">Global</div>
                 <div className="text-gray-500">Partnerships</div>
               </div>
            </div>
         </div>
       </div>
    </div>
  );

  return (
    <Layout currentPage={currentPage} onNavigate={(page) => {
      setCurrentPage(page);
      setSelectedCountry(null); // Reset detail view when navigating
    }}>
      {currentPage === Page.HOME && renderHome()}
      {currentPage === Page.STUDENT_CONSULTANCY && renderCountries(STUDENT_COUNTRIES, "Study Abroad", "Unlock global opportunities with our expert student consultancy.")}
      {currentPage === Page.VISIT_VISA && renderCountries(VISIT_COUNTRIES, "Visit Visa Services", "Explore the world for tourism, business, or family visits.")}
      {currentPage === Page.AIR_TICKETS && renderBookings('Flight')}
      {currentPage === Page.ROAD_TICKETS && renderBookings('Bus')}
      {currentPage === Page.PACKAGES && renderPackages()}
      {currentPage === Page.CONTACT && renderContact()}
      {currentPage === Page.ABOUT && renderAbout()}
    </Layout>
  );
}