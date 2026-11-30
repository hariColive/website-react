
"use client";

import React, { useEffect, useState } from "react";

interface Property {
  id: string;
  name: string;
  city: "bengaluru" | "pune";
  location: string;
  images: string[];
  bookingId: string;
}

const properties: Property[] = [
  {
    id: "lotus-park",
    name: "Lotus Park",
    city: "bengaluru",
    location: "Marathahalli, Bengaluru",
    images: [
      "/images/cSuites/property/Lotus park/1.jpg",
      "/images/cSuites/property/Lotus park/2.jpg",
      "/images/cSuites/property/Lotus park/3.jpg",
    ],
    bookingId: "41646",
  },
  {
    id: "vj-grand-central",
    name: "VJ Grand Central",
    city: "pune",
    location: "Pimpri Chinchwad, Pune",
    images: [
      "/images/cSuites/property/VJ Grand Central/1.jpg",
      "/images/cSuites/property/VJ Grand Central/2.jpg",
      "/images/cSuites/property/VJ Grand Central/3.jpg",
      "/images/cSuites/property/VJ Grand Central/4.jpg",
      "/images/cSuites/property/VJ Grand Central/5.jpg",
    ],
    bookingId: "41647",
  },
  {
    id: "richfield",
    name: "Richfield",
    city: "bengaluru",
    location: "HSR Layout, Bengaluru",
    images: [
      "/images/cSuites/property/Richfield/1.jpg",
      "/images/cSuites/property/Richfield/2.jpg",
      "/images/cSuites/property/Richfield/3.jpg",
    ],
    bookingId: "41601",
  },
  {
    id: "gilbert",
    name: "Gilbert",
    city: "bengaluru",
    location: "Whitefield, Bengaluru",
    images: [
      "/images/cSuites/property/Gilbert/1.jpg",
      "/images/cSuites/property/Gilbert/2.jpg",
      "/images/cSuites/property/Gilbert/3.jpg",
    ],
    bookingId: "41649",
  },
  {
    id: "bren",
    name: "Bren",
    city: "bengaluru",
    location: "Bellandur, Bengaluru",
    images: [
      "/images/cSuites/property/Bren/1.jpg",
      "/images/cSuites/property/Bren/2.jpg",
      "/images/cSuites/property/Bren/3.jpg",
      "/images/cSuites/property/Bren/4.jpg",
      "/images/cSuites/property/Bren/5.jpg",
    ],
    bookingId: "41603",
  },
  {
    id: "gateway",
    name: "Gateway",
    city: "bengaluru",
    location: "KR Puram, Bengaluru",
    images: [
      "/images/cSuites/property/Gateway/1.jpg",
      "/images/cSuites/property/Gateway/2.jpg",
      "/images/cSuites/property/Gateway/3.jpg",
      "/images/cSuites/property/Gateway/4.jpg",
    ],
    bookingId: "41586",
  },
  {
    id: "mclean",
    name: "Mclean",
    city: "bengaluru",
    location: "KR Puram, Bengaluru",
    images: [
      "/images/cSuites/property/Mclean/1.jpg",
      "/images/cSuites/property/Mclean/2.jpg",
      "/images/cSuites/property/Mclean/3.jpg",
      "/images/cSuites/property/Mclean/4.jpg",
    ],
    bookingId: "41595",
  },
  {
    id: "shelton",
    name: "Shelton",
    city: "bengaluru",
    location: "Marathahalli, Bengaluru",
    images: [
      "/images/cSuites/property/Shelton/1.png",
      "/images/cSuites/property/Shelton/2.png",
      "/images/cSuites/property/Shelton/3.png",
    ],
    bookingId: "41644",
  },
  {
    id: "vj-town-center",
    name: "VJ Town Center",
    city: "pune",
    location: "Pimpri-Chinchwad, Pune",
    images: [
      "/images/cSuites/property/VJ Town Center/1.jpg",
      "/images/cSuites/property/VJ Town Center/2.jpg",
      "/images/cSuites/property/VJ Town Center/3.jpg",
      "/images/cSuites/property/VJ Town Center/4.jpg",
      "/images/cSuites/property/VJ Town Center/5.jpg",
    ],
    bookingId: "41648",
  },
  {
    id: "cardiff",
    name: "Cardiff",
    city: "bengaluru",
    location: "Doddanekkundi, Bengaluru",
    images: [
      "/images/cSuites/property/Cardiff/4.jpg",
      "/images/cSuites/property/Cardiff/8.jpg",
      "/images/cSuites/property/Cardiff/9.jpg",
    ],
    bookingId: "41608",
  },
];

interface PropertyCardProps {
  property: Property;
  onEnquire: (propertyName: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onEnquire,
}) => {
  const [activeImage, setActiveImage] = useState(0);

  // Automatic image slide every 7 seconds
  useEffect(() => {
    if (property.images.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % property.images.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, [property.images.length]);

  const previousImage = () => {
    setActiveImage(
      (current) =>
        (current - 1 + property.images.length) % property.images.length
    );
  };

  const nextImage = () => {
    setActiveImage((current) => (current + 1) % property.images.length);
  };

  return (
    <div className="mb-6 h-full overflow-hidden rounded-[5px] bg-white shadow-[0_4px_18px_rgba(23,23,23,0.07)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(23,23,23,0.12)]">
      {/* Property Image Carousel */}
      <div className="group relative h-[220px] overflow-hidden">
        <a
          href={property.images[activeImage]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${property.name} image`}
          className="block h-full w-full"
        >
          <img
            src={property.images[activeImage]}
            alt={property.name}
            loading={activeImage === 0 ? "eager" : "lazy"}
            className="block h-[220px] w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.08]"
          />
        </a>

        {/* Previous Image */}
        {property.images.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous image"
              className="absolute left-[10px] top-1/2 flex h-[34px] w-[34px] -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(23,23,23,0.35)] text-white opacity-0 transition-all duration-200 hover:bg-[rgba(23,23,23,0.6)] group-hover:opacity-100"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {/* Next Image */}
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-[10px] top-1/2 flex h-[34px] w-[34px] -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(23,23,23,0.35)] text-white opacity-0 transition-all duration-200 hover:bg-[rgba(23,23,23,0.6)] group-hover:opacity-100"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        {/* Price */}
        <span className="absolute bottom-[14px] left-[14px] rounded-full bg-white/90 px-4 py-2 shadow-[0_4px_12px_rgba(0,0,0,0.12)] backdrop-blur-[4px]">
          <span className="text-[15px] font-bold text-[#171717]">
            ₹ 2,500
          </span>
          <span className="ml-[2px] text-[12px] text-[#8a8a8a]">
            /day
          </span>
        </span>
      </div>

      {/* Property Details */}
      <div className="flex flex-1 flex-col p-[18px_20px_20px]">
        <h3 className="mb-[6px] text-[18px] font-bold text-[#171717]">
          {property.name}
        </h3>

        <p className="mb-[18px] flex items-center gap-[6px] text-[13px] text-[#8a8a8a]">
          <svg
            viewBox="0 0 24 24"
            className="h-3 w-3 shrink-0 fill-[#2B001F]"
          >
            <path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
          </svg>
          {property.location}
        </p>

        {/* Actions */}
        <div className="mt-auto flex gap-[10px]">
          <button
            type="button"
            onClick={() => onEnquire(property.name)}
            className="flex-1 cursor-pointer border-0 bg-[#2B001F] p-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#3d1232]"
          >
            Enquire Now
          </button>

          <a
            href={`https://bookingengine.stayflexi.com/?hotel_id=${property.bookingId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 border border-[#2B001F] bg-white p-3 text-center text-[14px] font-semibold text-[#2B001F] transition-colors duration-200 hover:bg-[#2B001F] hover:text-[#FFF5CA]"
          >
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
};

const CsuitePage: React.FC = () => {
  const [activeCity, setActiveCity] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState("");

  const filteredProperties =
    activeCity === "all"
      ? properties
      : properties.filter((property) => property.city === activeCity);

  const openEnquiryModal = (propertyName: string) => {
    setSelectedProperty(propertyName);
    setIsModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setIsModalOpen(false);
  };

  // Close modal using Escape key
  useEffect(() => {
    if (!isModalOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeEnquiryModal();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isModalOpen]);

  return (
    <main className="font-['Aileron','Inter',sans-serif]">
      {/* ================= HERO SECTION ================= */}
      <section className="mt-[10%] grid min-h-[calc(100vh-96px)] grid-cols-[63%_37%] gap-[4px] bg-black max-[991px]:mt-[40px] max-[991px]:min-h-0 max-[991px]:grid-cols-1">
        {/* Main Hero */}
        <div
          className="relative flex items-end bg-[#2B001F] bg-cover bg-center bg-no-repeat p-[60px] max-[991px]:min-h-[480px] max-[991px]:px-[24px] max-[991px]:py-[40px]"
          style={{
            backgroundImage:
              "url('/images/cSuites/apartment.png')",
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.55)_100%)]" />

          <div className="relative z-[1] max-w-[620px] text-white">
            <h1 className="mb-[24px] text-[52px] font-bold leading-[1.08] max-[991px]:text-[38px]">
              Corporate Serviced Apartments
            </h1>

            <p className="mb-[32px] text-[18px] font-normal leading-[1.5] max-[991px]:text-[15px]">
              With flexible short-stays &nbsp;&bull;&nbsp; WiFi
              &nbsp;&bull;&nbsp; Meals&nbsp;&bull;&nbsp; Security
              &nbsp;&bull;&nbsp; Housekeeping
            </p>
          </div>
        </div>

        {/* Side Tiles */}
        <div className="grid grid-rows-2 gap-[4px] max-[991px]:grid-cols-2 max-[991px]:grid-rows-none max-[575px]:grid-cols-1">
          {/* Workstation */}
          <div
            className="relative bg-[#2B001F] bg-cover bg-center bg-no-repeat p-[36px] max-[991px]:min-h-[220px] max-[991px]:p-[24px]"
            style={{
              backgroundImage:
                "url('/images/cSuites/workstation.png')",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.55)_100%)]" />

            <div className="relative z-[1] max-w-[320px] text-white">
              <h3 className="mb-[8px] text-[24px] font-bold leading-[1.25]">
                <span className="font-normal">(+)</span> In-room workstations
              </h3>
              <p className="m-0 text-[15px] font-normal opacity-90">
                Designed for flow state work
              </p>
            </div>
          </div>

          {/* Kitchen */}
          <div
            className="relative bg-[#2B001F] bg-cover bg-center bg-no-repeat p-[36px] max-[991px]:min-h-[220px] max-[991px]:p-[24px]"
            style={{
              backgroundImage:
                "url('/images/cSuites/kitchen.png')",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.55)_100%)]" />

            <div className="relative z-[1] max-w-[320px] text-white">
              <h3 className="mb-[8px] text-[24px] font-bold leading-[1.25]">
                <span className="font-normal">(+)</span> In-room kitchenettes
              </h3>
              <p className="m-0 text-[15px] font-normal opacity-90">
                For those small hunger pangs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROPERTIES SECTION ================= */}
      <section className="py-[20px] font-['Aileron','Inter',sans-serif]">
        <div className="mx-auto w-full max-w-[1320px] px-3">
          {/* City Tabs */}
          <ul className="mb-[15px] flex list-none flex-nowrap gap-[10px] overflow-x-auto border-b border-[#e0e0e0] p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[
              { label: "All", value: "all" },
              { label: "Bengaluru", value: "bengaluru" },
              { label: "Pune", value: "pune" },
            ].map((tab) => (
              <li key={tab.value} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveCity(tab.value)}
                  className={`cursor-pointer whitespace-nowrap border-0 border-b-2 px-[22px] py-[10px] text-[15px] transition-all duration-200 ${
                    activeCity === tab.value
                      ? "border-[#2B001F] font-bold text-[#2B001F]"
                      : "border-transparent font-semibold text-[#55505a] hover:text-[#2B001F]"
                  }`}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Property Grid */}
          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onEnquire={openEnquiryModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= ENQUIRE MODAL ================= */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[1050] flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeEnquiryModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="csuitesEnquireModalLabel"
            className="relative w-full max-w-[500px] rounded-none bg-white shadow-xl"
          >
            <div className="relative p-[36px] max-[575px]:p-6">
              {/* Close */}
              <button
                type="button"
                onClick={closeEnquiryModal}
                aria-label="Close"
                className="absolute right-[20px] top-[20px] cursor-pointer border-0 bg-transparent p-0 text-[28px] leading-none text-[#171717]"
              >
                &times;
              </button>

              <h2
                id="csuitesEnquireModalLabel"
                className="mb-[8px] text-[32px] font-bold text-[#171717]"
              >
                Enquire <span className="text-[#2B001F]">Now</span>
              </h2>

              <p className="mb-[20px] border-b border-[#e5e5e5] pb-[20px] text-[15px] text-[#6b6b6b]">
                Simply your stay, amplify your experience
              </p>

              <form
                id="csuitesEnquireForm"
                onSubmit={(event) => {
                  event.preventDefault();
                  // Connect your enquiry API here.
                }}
              >
                <input
                  type="hidden"
                  id="csuitesEnquireProperty"
                  name="propertyName"
                  value={selectedProperty}
                  readOnly
                />

                <div>
                  <input
                    type="text"
                    id="csuitesEnquireName"
                    name="name"
                    placeholder="Full Name"
                    required
                    className="mb-4 h-auto w-full rounded-none border border-[#e0e0e0] px-[10px] py-2 text-[15px] outline-none focus:border-[#2B001F]"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    id="csuitesEnquirePhone"
                    name="phone"
                    placeholder="Phone Number"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    required
                    className="mb-4 h-auto w-full rounded-none border border-[#e0e0e0] px-[10px] py-2 text-[15px] outline-none focus:border-[#2B001F]"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    id="csuitesEnquireEmail"
                    name="email"
                    placeholder="E-mail Id"
                    className="mb-4 h-auto w-full rounded-none border border-[#e0e0e0] px-[10px] py-2 text-[15px] outline-none focus:border-[#2B001F]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer border-0 bg-[#2B001F] p-[14px] text-[16px] font-semibold text-[#FFF5CA] transition-colors hover:bg-[#2B001F]"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CsuitePage;
