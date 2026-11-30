import React from "react";
import { MapPin } from "lucide-react";

const ReachUsSection = () => {
  const officeLocations = [
    {
      country: "India",
      address: "Plot No 657, Udyog Vihar Phase 5, Gurgaon, 122016, Delhi NCR, India",
      flag: "https://www.pepupsales.com/images/address_flags/india.png",
    },
    {
      country: "Dubai",
      address: "2nd Floor, Sheikha Noora Tower, Barsha Heights, Dubai, United Arab Emirates",
      flag: "https://www.pepupsales.com/images/address_flags/dubai.png",
    },
    {
      country: "Saudi Arabia",
      address: "Levels 13, Al Faisaliah Tower King Fahad Road, Olaya, Riyadh 12212, Saudi Arabia",
      flag: "https://www.pepupsales.com/images/address_flags/saudi-arabia.png",
    },
    {
      country: "Thailand",
      address: "Level 20, S-Metro Building 725 Sukhumvit Rd, Khlong Tan Nuea, Bangkok 10110, Thailand",
      flag: "https://www.pepupsales.com/images/address_flags/thailand.png",
    },
    {
      country: "Indonesia",
      address: "Plaza Indonesia, Level 5 Unit E021AB, Daerah Khusus Ibukota Jakarta 10350, Indonesia",
      flag: "https://www.pepupsales.com/images/address_flags/indonesia.png",
    },
    {
      country: "Kenya",
      address: "Highway Heights, 15th Floor Marcus Garvey Rd, Nairobi, 00100, Kenya",
      flag: "https://www.pepupsales.com/images/address_flags/kenya.png",
    },
    {
      country: "Zimbabwe",
      address: "South Wing, 2nd Floor, Salamaat Building, Bulawayo, 00263, Zimbabwe",
      flag: "https://www.pepupsales.com/images/address_flags/zimbambae.png",
    },
    {
      country: "Tanzania",
      address: "7th Floor Tanzanite Park New, 14107 Bagamoyo Rd, Dar es Salaam, Tanzania",
      flag: "https://www.pepupsales.com/images/address_flags/tanzania.png",
    },
    {
      country: "Nigeria",
      address: "16 Idowu Martins St, Victoria Island, Lagos 124774, Lagos, Nigeria",
      flag: "https://www.pepupsales.com/images/address_flags/nigeria.png",
    },
    {
      country: "Myanmar",
      address: "Level 3, Building M5, Kandawgyi Yeik Mon Complex, 11221, Myanmar",
      flag: "https://www.pepupsales.com/images/address_flags/myanmar.png",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 via-white to-gray-50 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-50 text-[#E51D24] text-xs font-bold uppercase tracking-wider mb-3 border border-red-100">
            <MapPin className="w-3.5 h-3.5" /> Global Footprint
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Reach Us <span className="text-[#E51D24]">At</span>
          </h2>
          <p className="mt-3 text-gray-500 text-sm sm:text-base">
            Our offices and regional hubs supporting businesses across the globe.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {officeLocations.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Accent Line on Hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E51D24] to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Flag & Title Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 shadow-sm shrink-0 bg-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <img
                      src={item.flag}
                      alt={item.country}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 tracking-tight group-hover:text-[#E51D24] transition-colors duration-200">
                    {item.country}
                  </h3>
                </div>

                {/* Address Text */}
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-normal">
                  {item.address}
                </p>
              </div>

              {/* Bottom Subtle Location Tag */}
              <div className="mt-6 pt-3 border-t border-gray-50 flex items-center gap-1 text-[11px] font-semibold text-gray-400 group-hover:text-[#E51D24] transition-colors duration-200">
                <MapPin className="w-3 h-3" />
                <span>Regional Office</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ReachUsSection;