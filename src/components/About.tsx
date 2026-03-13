import Image from 'next/image'

export const metadata = {
  title: 'About Us | Arilyd & Associates',
  description: 'Learn about Arilyd & Associates, our mission, values, and expert leadership team delivering financial and business consultancy services across Africa.',
  openGraph: {
    title: 'About Us | Arilyd & Associates',
    description: 'Learn about Arilyd & Associates, our mission, values, and expert leadership team delivering financial and business consultancy services across Africa.',
    url: 'https://www.arilydassociates.com/about',
    siteName: 'Arilyd & Associates',
    type: 'website',
    images: [{ url: '/images/servicebanner.jpg', width: 1200, height: 630, alt: 'Arilyd and Associates team and services' }],
  },
}

export default function About() {
  const leadershipTeam = [
    {
      name: 'CPA. Lydia Akinyi',
      role: 'Managing Partner',
      description: 'Visionary leader with 12+ years of experience in financial consultancy, specializing in business transformation and growth strategies across West Africa.',
      image: '/images/team-images/lydia.jpeg',
      linkedin: 'https://www.linkedin.com/search/results/all/?keywords=arilyd%20%26%20associates&origin=RICH_QUERY_SUGGESTION&spellCorrectionEnabled=false&heroEntityKey=urn%3Ali%3Aorganization%3A107623057&position=0',
      badge: 'text-primary-600',
    },
    {
      name: 'CPA. Aringo Fredrick',
      role: 'Managing Partner',
      description: 'Tax strategist with 9+ years specializing in corporate taxation, transfer pricing, and tax optimization for multinational corporations.',
      image: '/images/team-images/aringo.jpeg',
      linkedin: 'https://www.linkedin.com/in/cpa-aringo-fredrick-4b647110b/',
      badge: 'text-blue-600',
    },
    {
      name: 'Hanningtone Opondo',
      role: 'Audit Manager',
      description: 'Strategic business developer with 8+ years driving growth initiatives and establishing strong partnerships with leading organizations across industries.',
      image: '/images/team-images/hanningtone.jpeg',
      linkedin: 'https://www.linkedin.com/search/results/all/?keywords=arilyd%20%26%20associates&origin=RICH_QUERY_SUGGESTION&spellCorrectionEnabled=false&heroEntityKey=urn%3Ali%3Aorganization%3A107623057&position=0',
      badge: 'text-purple-600',
    },
    {
      name: 'Edwin Oloo',
      role: 'Accountant',
      description: 'Compliance expert with 7+ years ensuring clients meet all regulatory requirements and maintaining the highest standards of business governance.',
      image: '/images/team-images/oloo.jpg',
      linkedin: 'https://www.linkedin.com/search/results/all/?keywords=arilyd%20%26%20associates&origin=RICH_QUERY_SUGGESTION&spellCorrectionEnabled=false&heroEntityKey=urn%3Ali%3Aorganization%3A107623057&position=0',
      badge: 'text-indigo-600',
    },
{
      name: 'Brian Odhiambo',
      role: 'Accountant',
      description: 'Compliance expert with 7+ years ensuring clients meet all regulatory requirements and maintaining the highest standards of business governance.',
      image: '/images/team-images/wanalo.jpeg',
      linkedin: 'https://www.linkedin.com/search/results/all/?keywords=arilyd%20%26%20associates&origin=RICH_QUERY_SUGGESTION&spellCorrectionEnabled=false&heroEntityKey=urn%3Ali%3Aorganization%3A107623057&position=0',
      badge: 'text-indigo-600',
    },

    {
      name: 'Sylvester Kaila',
      role: 'Web Developer & IT Consultant',
      description: 'Tech-savvy professional with 6+ years of experience in web development and IT consulting, delivering innovative solutions for businesses.',
      image: '/images/team-images/kaila.jpeg',
      linkedin: 'https://www.linkedin.com/in/sylvester-kaila-94145a229/',
      badge: 'text-cyan-600',
    },
    
  ];

  return (
    <section id="about" className="section-padding bg-secondary-50">
      <div className="container-max-width">
        {/* About Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">
              About Arilyd & Associates
            </h2>
            <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
              With over a decade of experience in financial and business consultancy, 
              Arilyd and Associates has been the trusted partner for businesses across 
              various industries. We pride ourselves on delivering personalized, 
              professional services that drive real business results.
            </p>
            <p className="text-lg text-secondary-600 mb-8 leading-relaxed">
              Our team of certified professionals brings expertise in accounting, 
              taxation, business development, and regulatory compliance. We understand 
              that every business is unique, which is why we tailor our services to 
              meet your specific needs and goals.
            </p>

            {/* Why Choose Us */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-secondary-800 mb-4">Why Choose Us?</h3>
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-semibold text-secondary-800">Expert Knowledge</h4>
                  <p className="text-secondary-600">Our team stays updated with the latest regulations and best practices.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-semibold text-secondary-800">Personalized Service</h4>
                  <p className="text-secondary-600">We provide customized solutions tailored to your business needs.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-semibold text-secondary-800">Proven Track Record</h4>
                  <p className="text-secondary-600">Over 500 satisfied clients and 10+ years of successful operations.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
                  <div className="text-secondary-600">Clients Served</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">10+</div>
                  <div className="text-secondary-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">98%</div>
                  <div className="text-secondary-600">Client Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
                  <div className="text-secondary-600">Support Available</div>
                </div>
              </div>
            </div>

            {/* Team */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-secondary-800 mb-6">Our Expertise</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-secondary-700">Certified Public Accountants</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-secondary-700">Tax Specialists</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-secondary-700">Business Consultants</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-secondary-700">QuickBooks & Sage Experts</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Section */}
        <div className="mt-20 pt-16 border-t border-secondary-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-10 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center mr-4">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2h10a1 1 0 000-2 2 2 0 00-2 2v9a2 2 0 002 2 1 1 0 100 2h-2a1 1 0 100 2h2a4 4 0 004-4V5a4 4 0 00-4-4H8a4 4 0 00-4 4v9a2 2 0 002 2 1 1 0 100-2 2 2 0 01-2-2V5z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-primary-600">Our Mission</h3>
              </div>
              <p className="text-secondary-700 leading-relaxed text-lg">
                To empower businesses in Ghana and beyond with innovative financial solutions and strategic business guidance that drives sustainable growth, ensures regulatory compliance, and creates lasting value for our clients.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-10 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"></path>
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-green-600">Our Vision</h3>
              </div>
              <p className="text-secondary-700 leading-relaxed text-lg">
                To be the most trusted and innovative financial and business consultancy firm in West Africa, recognized for excellence, integrity, and our commitment to transforming businesses and their operations through expert guidance and tailored solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mt-20 pt-16 border-t border-secondary-200">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6.556V15m0 0a6 6 0 100-12 6 6 0 000 12zM9 6.556L9.75 5M9 15l.75 1M5.172 5.172l-.53-.53M14.828 14.828l.53.53M5.172 14.828l-.53.53M14.828 5.172l.53-.53" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-secondary-800 mb-3">Integrity</h4>
              <p className="text-secondary-600 leading-relaxed">We conduct business with honesty, transparency, and unwavering ethical principles in every interaction.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h.01a1 1 0 110 2H12zm-2 2a1 1 0 100 2h.01a1 1 0 100-2H10zm4 0a1 1 0 100 2h.01a1 1 0 100-2h-.01zm2-2a1 1 0 110-2h.01a1 1 0 110 2h-.01zM8 5a1 1 0 100 2h.01a1 1 0 100-2H8zm0 4a1 1 0 100 2h.01a1 1 0 100-2H8zM2 5a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-secondary-800 mb-3">Excellence</h4>
              <p className="text-secondary-600 leading-relaxed">We strive for the highest standards in all our services, continuously improving and exceeding expectations.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v1h8v-1zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3.5a2.5 2.5 0 00-5 0V18h5z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-secondary-800 mb-3">Client-Focused</h4>
              <p className="text-secondary-600 leading-relaxed">Your success is our success. We prioritize understanding and meeting your unique business needs.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-secondary-800 mb-3">Innovation</h4>
              <p className="text-secondary-600 leading-relaxed">We embrace modern solutions and creative approaches to solve complex business challenges effectively.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 10l-4.293-4.293a1 1 0 010-1.414zm-6 6a1 1 0 011.414 0L7.586 13H4a1 1 0 110-2h3.586L5.293 9.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-secondary-800 mb-3">Reliability</h4>
              <p className="text-secondary-600 leading-relaxed">You can depend on us to deliver consistent, dependable service and results, every single time.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-secondary-800 mb-3">Transparency</h4>
              <p className="text-secondary-600 leading-relaxed">We communicate openly about processes, fees, and outcomes to build trust and confidence with our clients.</p>
            </div>
          </div>
        </div>

        {/* Leadership Team Section */}
        <div className="mt-20 pt-16 border-t border-secondary-200">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-12 text-center">Our Leadership Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadershipTeam.map((member) => (
              <article key={member.name} className="relative bg-white rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative h-44 overflow-hidden bg-gray-200">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="px-6 pb-6 pt-14 text-center">
                  <Image src={member.image} alt={member.name} width={96} height={96} className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover -mt-12 mx-auto" />
                  <h3 className="mt-4 text-xl font-bold text-secondary-800">{member.name}</h3>
                  <p className={`mt-1 font-semibold mb-3 ${member.badge}`}>{member.role}</p>
                  <p className="text-secondary-600 text-sm leading-relaxed mb-4">{member.description}</p>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-200 px-4 py-2 text-primary-600 font-semibold hover:bg-primary-50 transition">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.39v-1.2h-2.49v8.5h2.5v-4.38c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.38h2.5M6.88 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" />
                    </svg>
                    <span>Connect</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-20 pt-16 border-t border-secondary-200">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-12 text-center">Client Testimonials</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
              <p className="text-secondary-600 mb-5">“Arilyd & Associates made our company registration easy and transparent. Their team handled everything from name reservation to filings on time.”</p>
              <div className="font-semibold text-secondary-800">Jane Mwangi</div>
              <div className="text-sm text-secondary-500">Founder, GreenWave Logistics</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
              <p className="text-secondary-600 mb-5">“Thanks to their tax planning support, we cut our corporate tax liability by 18% without risk. Highly professional and responsive.”</p>
              <div className="font-semibold text-secondary-800">Peter Njoroge</div>
              <div className="text-sm text-secondary-500">CFO, PayTech Innovators</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
              <p className="text-secondary-600 mb-5">“We now have a robust compliance dashboard and no late filing penalties after switching. Their payroll and VAT setup is excellent.”</p>
              <div className="font-semibold text-secondary-800">Grace Ouma</div>
              <div className="text-sm text-secondary-500">Operations Director, Agristart</div>
            </div>
          </div>
        </div>

        {/* How We Work Section */}
        <div className="mt-20 pt-16 border-t border-secondary-200">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-12 text-center">How We Work</h2>
          <p className="max-w-3xl mx-auto text-center text-secondary-600 mb-10">
            We follow a clear, result-driven process to deliver exceptional financial and business advisory services.
            Each phase is designed to ensure transparency, alignment, and measurable outcomes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
              <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M12 3a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-800 mb-2">Discover</h3>
              <p className="text-secondary-600 text-sm">We listen closely and conduct thorough assessments to understand your business challenges and goals.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
              <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-5 8h.01M12 13v4m7-4h.01M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-800 mb-2">Plan</h3>
              <p className="text-secondary-600 text-sm">We develop tailored strategies with milestones, compliance checks, and measurable KPIs for your success.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
              <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-800 mb-2">Execute</h3>
              <p className="text-secondary-600 text-sm">We implement with disciplined project management, transparent reports, and regular client updates.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
              <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 6h18M4 14h16m-8 6c-1.657 0-3-1.343-3-3h6c0 1.657-1.343 3-3 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-800 mb-2">Review</h3>
              <p className="text-secondary-600 text-sm">We evaluate outcomes, optimize processes, and ensure continued growth through data-driven insights.</p>
            </div>
          </div>

          {/* Interactive SEO-friendly content */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-md border border-secondary-200" id="about-insights">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-8 text-center">Insight & Resources</h2>

            {/* metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="p-6 rounded-xl bg-primary-50 text-center">
                <div className="text-4xl font-bold text-primary-600">520+</div>
                <div className="text-secondary-700 mt-2">Clients Supported</div>
              </div>
              <div className="p-6 rounded-xl bg-primary-50 text-center">
                <div className="text-4xl font-bold text-primary-600">KES 120M</div>
                <div className="text-secondary-700 mt-2">Revenue Saved</div>
              </div>
              <div className="p-6 rounded-xl bg-primary-50 text-center">
                <div className="text-4xl font-bold text-primary-600">450+</div>
                <div className="text-secondary-700 mt-2">Company Registrations</div>
              </div>
              <div className="p-6 rounded-xl bg-primary-50 text-center">
                <div className="text-4xl font-bold text-primary-600">980+</div>
                <div className="text-secondary-700 mt-2">Compliance Audits</div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                {[
                  { q: 'How long does company registration take?', a: 'Company registration typically takes 2-4 weeks depending on clear KRA/ROC approvals and complete documentation.' },
                  { q: 'Do you handle foreign company registrations?', a: 'Yes, we manage incorporation and registration for foreign entities in Kenya and Ghana with regulatory support.' },
                  { q: 'How do you support tax compliance?', a: 'We provide end-to-end tax planning, monthly VAT filings, corporate tax returns, payroll PAYE, and audit support.' },
                  { q: 'Can you help with business licensing and permits?', a: 'Absolutely, we coordinate all necessary licenses, permits, and regulatory submissions based on your business activity.' },
                ].map((item, index) => (
                  <details key={index} className="border border-secondary-200 rounded-xl p-4 group">
                    <summary className="cursor-pointer text-secondary-800 font-semibold list-none py-2 transition-colors hover:text-primary-600 focus-visible:outline-none">{item.q}</summary>
                    <p className="mt-2 text-secondary-600 text-sm">{item.a}</p>
                  </details>
                ))}
              </div>

              {/* Quick CTAs */}
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white shadow-lg">
                  <h3 className="text-2xl font-bold mb-3">Need a custom business solution?</h3>
                  <p className="mb-6">Book a consultancy call with our experts and get a tailored project plan in 24 hours.</p>
                  <a href="#contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-blue-700 font-semibold hover:bg-neutral-100 transition">Book consultation now</a>
                </div>

                <div className="space-y-3 p-6 rounded-xl border border-secondary-200">
                  <h4 className="text-xl font-bold text-secondary-800">Learn More</h4>
                  <ul className="space-y-2 text-secondary-600 text-sm">
                    <li><a href="/services" className="text-primary-600 hover:text-primary-700">Explore Services</a></li>
                    <li><a href="/contact" className="text-primary-600 hover:text-primary-700">Contact Our Team</a></li>
                    <li><a href="/services#" className="text-primary-600 hover:text-primary-700">Download Compliance Guide</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Service area map */}
            <div className="mt-12 p-6 rounded-xl bg-secondary-100 border border-secondary-200">
              <h4 className="text-2xl font-semibold text-secondary-800 mb-4">Service Coverage & Office Location</h4>
              <p className="text-secondary-600 mb-6">Operating from Nairobi, our teams serve clients across Kenya, Ghana, East Africa, and other African markets with remote support for global entities.</p>
              <div className="h-80 rounded-xl overflow-hidden border border-secondary-300">
                <iframe
                  title="Kenya office map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19837.128814963678!2d36.80297568854126!3d-1.2920656472681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10a230a0bdf3%3A0x3e1d8d399c0b0fab!2sLongonot%20Place%2C%20Nairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v0000000000000000"
                  className="w-full h-full"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Local + Global Footprint */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-md border border-secondary-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-secondary-800 mb-4">Local + Global Footprint</h3>
                <p className="text-secondary-600 mb-6 max-w-xl">
                  Arilyd & Associates operates locally from Kenya with strong presence across East and West Africa, and serves international clients through strategic partnerships, remote consultancy, and robust compliance support.
                </p>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-xl bg-primary-50">
                    <h4 className="text-3xl font-bold text-primary-600">1</h4>
                    <p className="text-secondary-700">Kenya Office</p>
                  </div>
                  <div className="p-4 rounded-xl bg-primary-50">
                    <h4 className="text-3xl font-bold text-primary-600">8</h4>
                    <p className="text-secondary-700">West African Countries</p>
                  </div>
                  <div className="p-4 rounded-xl bg-primary-50">
                    <h4 className="text-3xl font-bold text-primary-600">15+</h4>
                    <p className="text-secondary-700">International Markets</p>
                  </div>
                </div>
              </div>

              <div className="h-64 rounded-xl overflow-hidden bg-gray-100 border border-secondary-200">
                <iframe
                  className="w-full h-full"
                  title="Global service map"
                  src="https://www.google.com/maps/d/embed?mid=1k9Upw1kR5j5E970MRFvKp2C3aT4&ehbc=2E312F"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
