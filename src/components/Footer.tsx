import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary-800 text-white">
      <div className="container-max-width">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <div>
                  <Image
                    src="/images/logo.png"
                    alt="Arilyd & Associates"
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                </div>
              </div>
              <p className="text-secondary-300 mb-6 leading-relaxed">
                Your trusted partner in financial success. We provide comprehensive 
                business consultancy services to help your company thrive in today&apos;s 
                competitive market.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/search/top?q=arilyd%20%26%20associates" target="_blank" rel="noopener noreferrer" className="bg-secondary-700 p-3 rounded-lg hover:bg-primary-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.333v21.333C0 23.403.597 24 1.333 24H12.82v-9.294H9.692V11.09h3.128V8.41c0-3.1 1.894-4.788 4.66-4.788 1.325 0 2.466.1 2.797.143v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.764v2.313h3.587l-.467 3.617h-3.12V24h6.116c.737 0 1.333-.597 1.333-1.333V1.333C24 .597 23.403 0 22.675 0z" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/search/results/all/?keywords=arilyd%20%26%20associates&origin=RICH_QUERY_SUGGESTION&spellCorrectionEnabled=false&heroEntityKey=urn%3Ali%3Aorganization%3A107623057&position=0" target="_blank" rel="noopener noreferrer" className="bg-secondary-700 p-3 rounded-lg hover:bg-primary-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="https://www.instagram.com/_arilydassociates/?hl=en" target="_blank" rel="noopener noreferrer" className="bg-secondary-700 p-3 rounded-lg hover:bg-primary-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.849.07 1.366.062 2.633.334 3.608 1.31.976.977 1.248 2.244 1.31 3.61.059 1.267.071 1.647.071 4.851s-.012 3.584-.071 4.85c-.062 1.366-.334 2.633-1.31 3.61-.975.976-2.243 1.248-3.608 1.31-1.265.059-1.645.071-4.849.071s-3.584-.012-4.849-.071c-1.366-.062-2.633-.334-3.608-1.31-.976-.977-1.248-2.244-1.31-3.61C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.071-4.849c.062-1.366.334-2.633 1.31-3.61.977-.976 2.244-1.248 3.61-1.31C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.014 7.052.072 5.765.131 4.522.392 3.436 1.477 2.35 2.562 2.089 3.805 2.03 5.092 1.972 6.372 1.958 6.781 1.958 12s.014 5.628.072 6.908c.059 1.287.32 2.53 1.405 3.615 1.085 1.086 2.328 1.347 3.615 1.405 1.28.059 1.689.072 6.946.072s5.667-.013 6.947-.072c1.287-.058 2.53-.319 3.615-1.405 1.086-1.085 1.347-2.328 1.406-3.615.059-1.28.072-1.689.072-6.947s-.013-5.667-.072-6.947c-.059-1.287-.32-2.53-1.406-3.615C21.53.392 20.287.131 19 .072 17.72.014 17.31 0 14.055 0H12z" />
                    <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.164a3.998 3.998 0 110-7.996 3.998 3.998 0 010 7.996z" />
                    <circle cx="18.406" cy="5.594" r="1.44" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-secondary-300 hover:text-white transition-colors">Home</a></li>
                <li><a href="#services" className="text-secondary-300 hover:text-white transition-colors">Services</a></li>
                <li><a href="#about" className="text-secondary-300 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#contact" className="text-secondary-300 hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Resources</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Our Services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Company Registration</a></li>
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Tax Services</a></li>
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Bookkeeping</a></li>
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Payroll Management</a></li>
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Business Development</a></li>
                <li><a href="#" className="text-secondary-300 hover:text-white transition-colors">Training Services</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-700 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-300 text-sm mb-4 md:mb-0">
              © {currentYear} Arilyd & Associates. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="/privacy-policy" className="text-secondary-300 hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms-of-service" className="text-secondary-300 hover:text-white transition-colors">Terms of Service</a>
              <a href="/cookie-policy" className="text-secondary-300 hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
