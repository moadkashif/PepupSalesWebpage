import React from "react";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const products = [
    { label: "Sales Force Automation (SFA)", href: "https://www.pepupsales.com/sales-force-automation-software-sfa-app" },
    { label: "Distributor Management System (DMS)", href: "https://www.pepupsales.com/distribution-management-system" },
    { label: "Visual Merchandising", href: "https://www.pepupsales.com/retail-execution-n-merchandising" },
    { label: "Van Sales / Ready Stock Solution", href: "https://www.pepupsales.com/van-sales" },
    { label: "Influencer Loyalty Management", href: "https://www.pepupsales.com/loyalty-management" },
    { label: "Dealer Portal", href: "https://www.pepupsales.com/dealer-portal" },
    { label: "In-Store Promoter's Application", href: "https://www.pepupsales.com/instore-promoter" },
    { label: "Field Sales App", href: "https://www.pepupsales.com/field-sales-app" },
    { label: "Retailer App", href: "https://www.pepupsales.com/retailer-app" },
    { label: "Salesman Location Tracking", href: "https://www.pepupsales.com/location-tracking" },
    { label: "Route Optimization", href: "https://www.pepupsales.com/route-optimization-software" },
    { label: "Order Taking App", href: "https://www.pepupsales.com/order-management" },
    { label: "Sales Force Tracking App", href: "https://www.pepupsales.com/sales-force-tracking-app" },
    { label: "Lead and Task Management", href: "https://www.pepupsales.com/lead-management-software" },
    { label: "PepUp AI Suite", href: "https://www.pepupsales.com/ai-power-sales-force-automation" },
  ];

  const industries = [
    { label: "Retail", href: "#" },
    { label: "FMCG", href: "https://www.pepupsales.com/mobile-sfa-for-fmcg" },
    { label: "Cosmetics", href: "https://www.pepupsales.com/sales-force-automation-software-for-cosmetic-industry" },
    { label: "Food & Beverages", href: "https://www.pepupsales.com/fmcg-field-sales-software-for-food-&-beverage-brands" },
    { label: "Dairy", href: "https://www.pepupsales.com/sales-force-automation-software-for-dairy-industry" },
    { label: "Liquor", href: "https://www.pepupsales.com/mobile-sfa-for-liquor-industry" },
    { label: "Agri-Tech", href: "https://www.pepupsales.com/sfa-software-for-agritech" },
    { label: "Automotive", href: "https://www.pepupsales.com/mobile-sfa-for-automotive-industry" },
    { label: "Pharmaceutical & OTC", href: "https://www.pepupsales.com/mr-reporting-software" },
    { label: "Apparel & Textile", href: "https://www.pepupsales.com/sfa-software-for-textile-and-apparel" },
    { label: "Consumer Durables", href: "https://www.pepupsales.com/sales-force-automation-consumer-durables" },
    { label: "Paints", href: "https://www.pepupsales.com/mobile-sales-force-automation-for-paints" },
    { label: "BFSI", href: "https://www.pepupsales.com/sfa-software-for-banking-industry" },
    { label: "Stationery", href: "https://www.pepupsales.com/sales-force-automation-software-for-stationery" },
    { label: "Building Material", href: "https://www.pepupsales.com/sales-force-automation-software-for-building-materials-industry" },
  ];

  const resources = [
    { label: "Blogs", href: "https://www.pepupsales.com/blog/" },
    { label: "Guides", href: "https://www.pepupsales.com/guide/" },
    { label: "E-Book", href: "https://www.pepupsales.com/ebook/" },
    { label: "Case Study", href: "/case-study" },
    { label: "Integration", href: "/integration" },
    { label: "Pricing", href: "/pricing" },
  ];

  return (
    <footer id="contact" className="bg-[#F8F9FA] text-gray-800 pt-12 pb-8 border-t border-gray-200 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-200">
          
          {/* Products */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4 pb-1 border-b-2 border-[#E51D24] inline-block">
              Products
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {products.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-gray-700 hover:text-[#E51D24] transition-colors duration-200 block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4 pb-1 border-b-2 border-[#E51D24] inline-block">
              Industries
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {industries.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-gray-700 hover:text-[#E51D24] transition-colors duration-200 block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources, Contact & Locations */}
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-4 pb-1 border-b-2 border-[#E51D24] inline-block">
                Resources
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {resources.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      className="text-gray-700 hover:text-[#E51D24] transition-colors duration-200 block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900 mb-3 pb-1 border-b-2 border-[#E51D24] inline-block">
                Contact
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <a href="https://www.pepupsales.com/contactus" className="text-gray-700 hover:text-[#E51D24]">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pepupsales.com/landing-page-demo"
                    className="inline-flex items-center gap-1 font-semibold text-[#E51D24] hover:underline mt-1"
                  >
                    <span>Request a Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900 mb-3 pb-1 border-b-2 border-[#E51D24] inline-block">
                Locations
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <a
                    href="https://www.pepupsales.com/sales-force-automation-software-africa"
                    className="text-gray-700 hover:text-[#E51D24]"
                  >
                    Africa
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pepupsales.com/sales-force-automation-software-middle-east"
                    className="text-gray-700 hover:text-[#E51D24]"
                  >
                    Middle East
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Socials, Certifications & Corporate Address */}
          <div className="space-y-6">
            
            {/* Follow Us */}
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-3">Follow Us At</h3>
              <div className="flex items-center gap-3">
                {/* Facebook */}
                <a
                  href="http://www.facebook.com/pepupsales"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#E51D24] hover:bg-[#E51D24] hover:text-white transition-all shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* Twitter / X */}
                <a
                  href="http://www.twitter.com/pepupsales"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#E51D24] hover:bg-[#E51D24] hover:text-white transition-all shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://in.linkedin.com/company/pepupsales"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#E51D24] hover:bg-[#E51D24] hover:text-white transition-all shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-3">Certifications</h3>
              <div className="flex items-center gap-3">
                <img src="https://www.pepupsales.com/assets/images/ISO.webp" alt="ISO" className="h-10 object-contain" />
                <img src="https://www.pepupsales.com/assets/images/ISO-1.webp" alt="ISO 27001" className="h-10 object-contain" />
                <img src="https://www.pepupsales.com/assets/images/aicpa.webp" alt="AICPA SOC" className="h-10 object-contain" />
              </div>
            </div>

            {/* Address Details */}
            <div className="pt-2 space-y-3">
              <h4 className="font-bold text-sm text-gray-900">PepUp Innovations Pvt. Ltd.</h4>

              <div className="flex items-start gap-2.5 text-xs text-gray-600">
                <MapPin className="w-4 h-4 text-[#E51D24] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-900 block">Noida:</span>
                  <p>4th Floor, Tower-1, Okaya Business Centre, Sector 62, Noida, Uttar Pradesh - 201305</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-gray-600">
                <MapPin className="w-4 h-4 text-[#E51D24] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-900 block">Gurugram:</span>
                  <p>Plot No 657, Udyog Vihar Phase 5, Gurgaon, Delhi NCR, India - 122016</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-gray-600 pt-1">
                <Phone className="w-4 h-4 text-[#E51D24] shrink-0" />
                <span>+91-7042295970</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-gray-600">
                <Mail className="w-4 h-4 text-[#E51D24] shrink-0" />
                <a href="mailto:sales@pepupsales.com" className="hover:text-[#E51D24]">
                  sales@pepupsales.com
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 text-center text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} PepUp Innovations Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://www.pepupsales.com/privacy-policy" className="hover:text-[#E51D24]">Privacy Policy</a>
            <a href="https://www.pepupsales.com/terms-of-service" className="hover:text-[#E51D24]">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;