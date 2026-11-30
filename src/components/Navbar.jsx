import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const menuItems = [
  {
    title: "Products",
    // Mega menu dropdown with 2 columns matching the image
    dropdown: [
   { name: "Sales Force Automation (SFA)", path: "/sales-force-automation" },
      { name: "Salesman Location Tracking" },
      { name: "Distributor Management System (DMS)" },
      { name: "Sales Force Tracking App" },
      { name: "Visual Merchandising" },
      { name: "Route Optimization" },
      { name: "Van Sales / Ready Stock Solution" },
      { name: "Retailer App" },
      { name: "Influencer Loyalty Management" },
      { name: "Order Taking App" },
      { name: "Dealer Portal" },
      { name: "Field Sales App" },
      { name: "In-Store Promoter App" },
      { name: "Horeca Sales App" },
      { name: "Lead and Task Management" },
      { name: "PepUp AI Suite" },
      { name: "Modern Trade Software" },
    ],
    isMegaMenu: true,
  },
  {
    title: "Solutions",
    dropdown: [
      { name: "For Retailers" },
      { name: "For Distributors" },
    ],
  },
  {
    title: "Industries",
    dropdown: [
      { name: "CPG & FMCG" },
      { name: "Pharma & Healthcare" },
    ],
  },
  {
    title: "Resources",
    dropdown: [
      { name: "Case Studies" },
      { name: "Blogs & Insights" },
    ],
  },
  { title: "Company", path: "/company" },
  { title: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);

  const toggleMobileDropdown = (index) => {
    setActiveMobileDropdown(activeMobileDropdown === index ? null : index);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 z-50">
      <nav className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img
            src="/logo.webp"
            alt="Company Logo"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          {menuItems.map((item, idx) => (
            <li key={idx} className="relative group py-5">
              <div className="flex items-center gap-1 cursor-pointer group-hover:text-red-600 transition-colors">
                <span>{item.title}</span>
                {item.dropdown && (
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200 group-hover:rotate-180 text-slate-400 group-hover:text-red-600"
                  />
                )}
              </div>

              {/* Desktop Dropdown */}
              {item.dropdown && (
                <div
                  className={`absolute top-full bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 ${
                    item.isMegaMenu
                      ? "-left-12 w-[680px] grid grid-cols-2 gap-x-8 gap-y-3"
                      : "left-0 w-64 space-y-1"
                  }`}
                >
                  {item.dropdown.map((subItem, subIdx) => (
                    <Link 
                      key={subIdx}
                      to={subItem.path}
                      className="block text-slate-800 text-sm font-normal hover:text-red-600 transition-colors py-1.5 px-2 rounded-md hover:bg-slate-50"
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-sm shadow-red-500/20 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200">
            Book a Demo
          </button>

          {/* Mobile Hamburger Button */}
          <button
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </nav>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 max-h-[80vh] overflow-y-auto">
          <ul className="space-y-1 text-slate-800 font-medium text-sm">
            {menuItems.map((item, idx) => (
              <li key={idx} className="border-b border-slate-50 pb-2">
                {item.dropdown ? (
                  <div>
                    <button
                      onClick={() => toggleMobileDropdown(idx)}
                      className="flex items-center justify-between w-full py-2 text-left font-medium text-slate-800"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        size={16}
                        className={`transform transition-transform ${
                          activeMobileDropdown === idx
                            ? "rotate-180 text-red-600"
                            : "text-slate-400"
                        }`}
                      />
                    </button>

                    {/* Mobile Accordion */}
                    {activeMobileDropdown === idx && (
                      <div className="pl-3 py-2 space-y-2 bg-slate-50 rounded-lg mt-1">
                        {item.dropdown.map((sub, sIdx) => (
                          <a
                            key={sIdx}
                            href={sub.path || "#"}
                            className="block text-xs font-normal text-slate-700 hover:text-red-600 py-1"
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a href={item.path || "#"} className="block py-2">
                    {item.title}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <button className="w-full bg-gradient-to-r from-red-600 to-rose-600 text-white py-2.5 rounded-lg font-semibold text-sm shadow-sm">
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;