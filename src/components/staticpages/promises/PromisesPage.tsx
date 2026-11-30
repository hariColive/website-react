
"use client";

import React, { useState } from "react";

const spriteImage = "/images/promisesimg/ourfeatureicon.png";


const promises = [
  {
    id: "style",
    title: "Style",
    image: "/images/promisesimg/Style-374x545.jpg",
    alt: "pg in marathahalli for gents",
    link: "/promises/style",
    button: "Explore Style",
    tabIcon: { position: "-462px -364px", size: "986px" },
    features: [
      { position: "-650px -262px", size: "986px", text: "Chic & contemporary furniture" },
      { position: "-663px -55px", size: "986px", text: "Modern storage spaces" },
      { position: "-174px -54px", size: "986px", text: "Self-cooking equipments" },
    ],
  },
  {
    id: "safety",
    title: "Safety",
    image: "/images/promisesimg/Safety-374x545.jpg",
    alt: "bellandur pg for ladies",
    link: "/promises/safety",
    button: "Explore Safety",
    tabIcon: { position: "-64px -361px", size: "986px" },
    features: [
      { position: "-357px -164px", size: "986px", text: "Emergency Response Team" },
      { position: "-163px -259px", size: "986px", text: "CCTV & video surveillance" },
      { position: "-68px -257px", size: "986px", text: "Facial Recognition Access Management Engine" },
    ],
  },
  {
    id: "service",
    title: "Service",
    image: "/images/promisesimg/Service-374x545.jpg",
    alt: "koramangala pg for gents",
    link: "/promises/service",
    button: "Explore Service",
    tabIcon: { position: "-165px -365px", size: "986px" },
    features: [
      { position: "-260px -255px", size: "986px", text: "Professional housekeeping" },
      { position: "-68px -54px", size: "986px", text: "Power back-up" },
      { position: "-363px -248px", size: "986px", text: "Service & maintenance support" },
    ],
  },
  {
    id: "saving",
    title: "Savings",
    image: "/images/promisesimg/Savings-374x545.jpg",
    alt: "pg in bangalore electronic city phase 2",
    link: "/promises/savings",
    button: "Explore Savings",
    tabIcon: { position: "-361px -364px", size: "986px" },
    features: [
      { position: "-863px -251px", size: "986px", text: "Pocket friendly value rentals" },
      { position: "-453px -249px", size: "986px", text: "2 months deposit" },
    ],
  },
  {
    id: "smart",
    title: "Smart",
    image: "/images/promisesimg/Smart-374x545.jpg",
    alt: "Pg in Tathawade",
    link: "/promises/smart",
    button: "Explore Smart",
    tabIcon: { position: "-562px -364px", size: "986px" },
    features: [
      { position: "-270px -54px", size: "986px", text: "Digital door locks" },
      { position: "-551px -252px", size: "986px", text: "High speed internet" },
      { position: "-650px -262px", size: "986px", text: "Urban co-working space" },
    ],
  },
  {
    id: "socials",
    title: "Social",
    image: "/images/promisesimg/Social-374x545.jpg",
    alt: "whitefield pg for ladies",
    link: "/promises/social",
    button: "Explore Social",
    tabIcon: { position: "-62px -152px", size: "986px" },
    features: [
      { position: "-365px -54px", size: "986px", text: "Cinema room" },
      { position: "-772px -66px", size: "986px", text: "Fitness room" },
      { position: "-770px -256px", size: "986px", text: "Community kitchen" },
      { position: "-357px -164px", size: "986px", text: "Events & celebrations" },
    ],
  },
];


type SpritePosition = {
  position: string;
  size: string;
};

const getSpriteStyle = ({
  position,
  size,
}: SpritePosition): React.CSSProperties => ({
  backgroundImage: `url('${spriteImage}')`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: position,
  backgroundSize: size,
  flexShrink: 0,
});

const PromisesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("style");

  const activePromise =
    promises.find((item) => item.id === activeTab) ?? promises[0];

  const isSavings = activePromise.id === "saving";
  const isSocial = activePromise.id === "socials";

  return (
    <section className=" homepage-wrap -mt-[2%] !pt-[5%]">
      <div className="features section-top pt-0 max-[767px]:pt-[45px]">

        {/* Navigation */}
        <div className="feature-wrap mt-0 w-full p-0">
          <ul className="m-0 flex list-none justify-center border-b border-[#760c4e] bg-gradient-to-b from-[#ef0073] to-[#760c4e] p-[10px]">
            {promises.map((item) => (
              <li
                key={item.id}
                className="flex flex-1 items-center justify-center p-0 text-center"
              >
                <button
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex h-full items-center justify-center font-semibold transition-colors duration-200 max-[767px]:text-[14px] ${
                    activeTab === item.id
                      ? "w-auto rounded-[10px] border-b-2 border-[#760c4e] bg-white px-[10px] text-[#760c4e]"
                      : "w-full text-white"
                  }`}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Tab Content */}
        <div className="tab-content pb-0">
          <div className="flex flex-wrap">

            {/* Left Image */}
            <div className="w-full p-0 md:w-1/3 lg:w-1/4">
              <div className="owl-image text-center">
                <img
                  src={activePromise.image}
                  alt={activePromise.alt}
                  loading="lazy"
                  className="mx-auto h-auto max-w-full"
                />
              </div>
            </div>

            {/* Right Content */}
            <div
              id="Blog_Align"
              className="Blog_Align flex w-full flex-wrap items-center md:w-2/3 lg:w-3/4"
            >
              <div className="RightOurSection w-full px-0 pb-0 pl-[62px] pt-[29px] max-[767px]:!p-0">

                {/* Main Heading */}
                <div className="section-heading-our">
                  <div className="Heading_blog text-[62px] font-bold leading-[70px] text-[#112950] min-[768px]:max-[992px]:text-[45px] max-[767px]:mt-[15px] max-[767px]:text-center max-[767px]:text-[37px] max-[767px]:leading-[50px]">
                    <h1 className="m-0 text-[inherit] font-bold leading-[inherit]">
                      OUR 6S PROMISES
                    </h1>
                  </div>
                </div>

                {/* Promise Content */}
                <div className="our_promises">

                  {/* Tab Heading */}
                  <div className="flex flex-wrap">
                    <div className="TabAlignSec mt-8 flex min-h-[72px] items-center pl-0">
                    <div
                        className="h-[90px] w-[90px] shrink-0"
                        style={getSpriteStyle(activePromise.tabIcon)}
                    />

                    <span className="TabSecTitle pl-[4px] text-[32px] font-bold text-[var(--primary-clr)]">
                        {activePromise.title}
                    </span>
                    </div>
                  </div>

                  {/* Explore Button */}
                  <div className="TabSecExplore mt-[14px] mb-[42px]">
                    <a
                      href={activePromise.link}
                      className="TabExploreBtn inline-block cursor-pointer border-2 border-[#112950] bg-[#112950] px-[42px] py-[10px] text-[16px] font-semibold text-white"
                    >
                      {activePromise.button}
                    </a>
                  </div>

                    {/* Feature Items */}
                    <div className="flex flex-wrap">
                    {activePromise.features.map((feature, index) => (
                        <div
                        key={`${activePromise.id}-${index}`}
                        className={`o-feature flex w-full flex-col items-center text-center md:w-1/3 ${
                            isSocial ? "lg:w-1/4" : ""
                        }`}
                        >
                        <div
                            className="TabAlignImg h-[90px] w-[90px] shrink-0"
                            style={getSpriteStyle(feature)}
                        />

                        <p className="m-0 w-full border-0 pt-[8px] pb-5 text-center text-[15px] font-medium leading-[1.5]">
                            {feature.text}
                        </p>
                        </div>
                    ))}
                    </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromisesPage;
