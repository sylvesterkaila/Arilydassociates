import Services from '@/components/Services'
import Stats from '@/components/Stats'
import FinanceCalculators from '@/components/FinanceCalculators'
import Image from 'next/image'
import Link from 'next/link'

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Services Hero Banner */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-700 py-12 lg:py-16">
        <div className="container-max-width px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="px-4 sm:px-0">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-800 leading-tight mb-4">
                Comprehensive
                <span className="text-primary-900 block">Business Solutions</span>
              </h1>
              <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                From company registration to tax compliance and financial planning, 
                we provide end-to-end business consultancy services tailored to your success.
              </p>
              
              {/* Key Benefits */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-1.5 rounded-full flex-shrink-0">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-secondary-700 font-medium text-sm sm:text-base">Expert consultation & guidance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-1.5 rounded-full flex-shrink-0">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-secondary-700 font-medium text-sm sm:text-base">Complete regulatory compliance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-1.5 rounded-full flex-shrink-0">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-secondary-700 font-medium text-sm sm:text-base">Tailored solutions for growth</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="btn-primary text-center text-sm sm:text-base px-4 py-2">
                  Get Free Consultation
                </Link>
                <button className="btn-secondary text-center text-sm sm:text-base px-4 py-2">
                  Download Service Guide
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative px-4 sm:px-0">
              <div className="bg-white rounded-xl shadow-xl p-4 sm:p-6 relative z-10 overflow-hidden">
                {/* Your Custom Banner Image */}
                <div className="relative rounded-lg overflow-hidden">
                  <Image
                    src="/images/servicebanner.jpg"
                    alt="Arilyd & Associates Professional Services"
                    width={500}
                    height={200}
                    className="w-full h-64 sm:h-80 object-cover rounded-lg"
                    priority
                  />
                  {/* Overlay for better text readability if needed */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                  
                  {/* Optional overlay text */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-lg sm:text-xl font-bold mb-1">Professional Excellence</h3>
                    <p className="text-sm opacity-90">
                      Comprehensive business solutions
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 bg-accent-500 text-white p-2 sm:p-3 rounded-lg shadow-lg z-20">
                <div className="text-center">
                  <div className="text-sm sm:text-lg font-bold">500+</div>
                  <div className="text-xs">Happy Clients</div>
                </div>
              </div>
              
              <div className="absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3 bg-green-500 text-white p-2 sm:p-3 rounded-lg shadow-lg z-20">
                <div className="text-center">
                  <div className="text-sm sm:text-lg font-bold">10+</div>
                  <div className="text-xs">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Cards */}
      <section className="py-16 bg-white">
        <div className="container-max-width px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm text-green-600 font-semibold uppercase tracking-wider">Our Expertise</p>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mt-2">Comprehensive Service Packages</h2>
            <p className="text-secondary-600 max-w-2xl mx-auto mt-4">We guide businesses across registration, finance, compliance and growth strategy with custom solutions built for Ghana and global markets.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Company Registration',
                image: '/images/service-images/companyreg.png',
                alt: 'Company registration',
                description: 'Local and foreign entity setup, name reservation, business permits, incorporation packages and post-registration compliance support.',
                msg: 'Hello Arilyd & Associates, I would like to start a company registration. Please assist me with the next steps.'
              },
              {
                title: 'Tax & Compliance',
                image: '/images/service-images/tax.png',
                alt: 'Tax and compliance',
                description: 'Corporate tax planning, monthly/annual filing, VAT consultancy, payroll tax, and compliance audit preparation.',
                msg: 'Hello Arilyd & Associates, I need support with tax planning and compliance for my business. Kindly guide me.'
              },
              {
                title: 'Accounting & Payroll',
                image: '/images/service-images/payroll.jfif',
                alt: 'Accounting and payroll',
                description: 'Bookkeeping, financial reporting, bank reconciliation, payroll processing, payslips, and statutory deductions management.',
                msg: 'Hello Arilyd & Associates, I am looking for accounting and payroll services. Please share your solution details.'
              },
              {
                title: 'Business Growth',
                image: '/images/service-images/business.jfif',
                alt: 'Business growth',
                description: 'Strategy development, financial projections, investor-ready documents, training, and operational scaling support.',
                msg: 'Hello Arilyd & Associates, I want strategic support to grow my business. Can we discuss your consultancy packages?'
              }
            ].map((service) => {
              const encoded = encodeURIComponent(service.msg)
              const whatsappLink = `https://wa.me/254743913808?text=${encoded}`
              return (
                <article key={service.title} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200">
                  <div className="relative h-40 w-full">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-secondary-800 mb-2">{service.title}</h3>
                    <p className="text-secondary-600 mb-5">{service.description}</p>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Original Services Component */}
      <Services />

      {/* Finance calculators dashboard (new) */}
      <FinanceCalculators />
      
      {/* Stats Counter Section */}
      <Stats />
    </main>
  )
}

export const metadata = {
  title: 'Our Services | Arilyd & Associates',
  description: 'Comprehensive financial and business consultancy services including company registration, tax services, accounting, payroll management, and business development.',
}
