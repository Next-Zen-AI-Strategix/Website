import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedinIn, faInstagram } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-8 sm:py-10 md:py-14 lg:py-16 px-4 sm:px-6 border-t border-gray-200 bg-gray-50 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-10 lg:mb-14">
          {/* Brand - Full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 space-y-4 sm:space-y-5">
            <Link href="/" className="flex items-center" aria-label="Next Zen AI Strategix - Home">
              <div className="h-8 sm:h-9 md:h-10 w-auto relative">
                <Image
                  src="/footer_logo.png"
                  alt="Next Zen AI Strategix - Enterprise AI Consulting Company"
                  width={160}
                  height={40}
                  className="h-full object-contain"
                  style={{ width: 'auto' }}
                />
              </div>
            </Link>
            <p className="text-[11px] sm:text-xs md:text-sm text-gray-500 max-w-xs leading-relaxed">
              Leading AI consulting firm driving digital transformation with enterprise-grade AI, machine learning, cloud infrastructure, and technology solutions across USA and India.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.linkedin.com/company/next-zen-ai-strategix/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-black flex items-center justify-center text-zen hover:bg-gray-900 transition-all"
                aria-label="Follow Next Zen AI Strategix on LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="text-sm" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/next.zen.ai.strategix"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-black flex items-center justify-center text-zen hover:bg-gray-900 transition-all"
                aria-label="Follow Next Zen AI Strategix on Instagram"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-sm" aria-hidden="true" />
              </a>
              <a 
                href="https://nextzenorbit.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-black flex items-center justify-center text-zen hover:bg-gray-900 transition-all overflow-hidden"
                title="NextZen Orbit"
                aria-label="Visit NextZen Orbit"
              >
                <img src="/only%20logo%20copy.png" alt="NextZen Orbit" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" />
              </a>
            </div>
          </div>

          {/* Company */}
          <nav className="space-y-3 sm:space-y-4" aria-label="Company links">
            <h2 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-black">
              Company
            </h2>
            <ul className="text-[11px] sm:text-[12px] md:text-[13px] font-medium space-y-2 sm:space-y-2.5 text-gray-500">
              <li>
                <a
                  href="#who-we-are"
                  className="hover:text-black transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  className="hover:text-black transition-colors"
                >
                  Why Next Zen
                </a>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-black transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-black transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav className="space-y-3 sm:space-y-4" aria-label="Services links">
            <h2 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-black">
              Services
            </h2>
            <ul className="text-[11px] sm:text-[12px] md:text-[13px] font-medium space-y-2 sm:space-y-2.5 text-gray-500">
              <li>
                <Link
                  href="/services/ai-strategy"
                  className="hover:text-black transition-colors"
                >
                  AI Strategy & Consulting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cloud-infrastructure"
                  className="hover:text-black transition-colors"
                >
                  Cloud Infrastructure
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cybersecurity"
                  className="hover:text-black transition-colors"
                >
                  Cybersecurity & Compliance
                </Link>
              </li>
              <li>
                <Link
                  href="/services/software-development"
                  className="hover:text-black transition-colors"
                >
                  Custom Software Development
                </Link>
              </li>
            </ul>
          </nav>

          {/* Office Locations */}
          <div className="space-y-3 sm:space-y-4" itemScope itemType="https://schema.org/Organization">
            <h2 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-black">
              Offices
            </h2>
            <div className="text-[11px] sm:text-[12px] md:text-[13px] font-medium space-y-4 text-gray-500">
              <address className="not-italic" itemScope itemType="https://schema.org/PostalAddress">
                <p className="text-black font-bold mb-1">USA</p>
                <p itemProp="streetAddress">97 Newkirk Street, Suite 341</p>
                <p><span itemProp="addressLocality">Jersey City</span>, <span itemProp="addressRegion">NJ</span> <span itemProp="postalCode">07306</span></p>
              </address>
              <address className="not-italic" itemScope itemType="https://schema.org/PostalAddress">
                <p className="text-black font-bold mb-1">India</p>
                <p itemProp="streetAddress">4th Floor, Aparna Astute, Jubilee Hills</p>
                <p><span itemProp="addressLocality">Hyderabad</span>, <span itemProp="addressRegion">Telangana</span> <span itemProp="postalCode">500096</span></p>
              </address>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-6 sm:pt-8 border-t border-gray-200 gap-3 sm:gap-4">
          <p className="text-[8px] sm:text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center sm:text-left order-2 sm:order-1">
            © {new Date().getFullYear()} NEXT ZEN AI STRATEGIX. ALL RIGHTS RESERVED.
          </p>
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 text-[8px] sm:text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 order-1 sm:order-2" aria-label="Legal links">
            <Link
              href="/privacy-policy"
              className="hover:text-black transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-black transition-colors"
            >
              Terms of Service.
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

