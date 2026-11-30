import React from "react";
import Link from "next/link";

const PageNotFound = () => {
  return (
    <section className="relative isolate min-h-[700px] w-full overflow-hidden bg-[#2B001F]">
      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#57113F_0%,#2B001F_65%,#1D0016_100%)]" />

        <div className="absolute -left-[10%] top-[5%] h-[420px] w-[420px] rounded-full bg-[#E7A2CC]/10 blur-[100px]" />

        <div className="absolute -right-[8%] bottom-[5%] h-[460px] w-[460px] rounded-full bg-[#F0B4D8]/10 blur-[120px]" />

        {/* Animated background SVG */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" >
          <defs>
            <pattern id="colive404Dots" width="36" height="36" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#F5D7E9" opacity=".24" />
            </pattern>

            <linearGradient id="colive404Line" x1="0" y1="0" x2="1" y2="1" >
              <stop offset="0%" stopColor="#E7A2CC" stopOpacity="0" />
              <stop offset="50%" stopColor="#E7A2CC" stopOpacity=".65" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="1440" height="700"
            fill="url(#colive404Dots)"
          />

          <g fill="none" stroke="url(#colive404Line)" strokeWidth="1.5" >
            <path d="M-100 450 C200 180 390 650 700 390 S1150 150 1540 340">
              <animate attributeName="d" values="M-100 450 C200 180 390 650 700 390 S1150 150 1540 340;M-100 350 C200 600 390 200 700 450 S1150 500 1540 250;M-100 450 C200 180 390 650 700 390 S1150 150 1540 340"
                dur="20s" repeatCount="indefinite"
              />
            </path>

            <path d="M-100 560 C250 320 500 720 850 450 S1300 250 1540 480" />
          </g>

          <g fill="#F0B4D8">
            <circle cx="250" cy="190" r="3">
              <animate attributeName="opacity" values=".2;1;.2" dur="3s" repeatCount="indefinite"
              />
            </circle>

            <circle cx="1120" cy="170" r="2.5">
              <animate attributeName="opacity" values="1;.2;1" dur="4s" repeatCount="indefinite"
              />
            </circle>

            <circle cx="1050" cy="520" r="3">
              <animate attributeName="opacity" values=".2;1;.2" dur="2.5s" repeatCount="indefinite"
              />
            </circle>

            <circle cx="350" cy="530" r="2.5">
              <animate attributeName="opacity"
              values="1;.2;1" dur="3.5s" repeatCount="indefinite"/>
            </circle>
          </g>
        </svg>
      </div>

      {/* 404 Content */}
      <div className="relative z-10 flex min-h-[700px] w-full flex-col items-center justify-center px-4 pb-20 pt-16 text-center sm:px-6 md:px-8">
        <div className="mx-auto flex w-full max-w-[1140px] flex-col items-center">
          {/* House Illustration */}
          <div className="colive-404-house mb-6 flex
          items-center justify-center" aria-hidden="true" >
            <svg viewBox="0 0 160 140" width="150" height="132"
              xmlns="http://www.w3.org/2000/svg"
              className="h-[132px] w-[150px] max-w-full"
            >
              <circle cx="80" cy="70" r="65" fill="#FFFFFF" fillOpacity=".045"/>

              <circle cx="80" cy="70" r="55"
                fill="none" stroke="#E7A2CC" strokeOpacity=".5" strokeDasharray="4 7"
              >
                <animateTransform attributeName="transform" type="rotate"
                  from="0 80 70" to="360 80 70" dur="32s" repeatCount="indefinite"
                />
              </circle>

              <path
                d="M36 70 L80 33 L124 70 V116 H36 Z" fill="#F5D7E9" fillOpacity=".12"
                stroke="#F0B4D8" strokeWidth="2.5" strokeLinejoin="round"
               />

              <path d="M68 116 V85 Q80 72 92 85 V116"
                fill="#F0B4D8" fillOpacity=".8"/>

              <rect  x="47" y="76" width="14" height="15" rx="2"
                fill="#F0B4D8" fillOpacity=".8"/>

              <rect x="99" y="76" width="14" height="15" rx="2" fill="#F0B4D8" fillOpacity=".8"/>

              <path d="M119 29 C119 19 127 13 135 13 C143 13 151 19 151 29 C151 41 135 52 135 52 S119 41 119 29 Z"
                fill="#E7A2CC">
                <animateTransform attributeName="transform" type="translate"
                values="0 0;0 -5;0 0" dur="3s" repeatCount="indefinite"/>
              </path>

              <circle  cx="135" cy="28" r="4" fill="#2B001F"/>
            </svg>
          </div>

          {/* 404 Text */}
          <div className="text-center">
            <p className="m-0 text-[clamp(100px,18vw,180px)] font-extrabold leading-[0.9] tracking-[-0.06em] text-[#F5D7E9] drop-shadow-[0_8px_35px_rgba(231,162,204,0.2)]">
              404
            </p>

            <p className="mb-0 mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Page not found
            </p>
          </div>

          {/* Description */}
          <div className="mt-5 max-w-[600px] px-2">
            <p className="mb-0 text-base leading-7 text-[#F5D7E9]/80 sm:text-lg">
              Sorry, the page you are looking for can&apos;t be found.
            </p>
          </div>

          {/* Home Button */}
          <div className="colive-404-action mt-9">
            <Link href="/" className="group inline-flex min-h-[56px] items-center justify-center gap-4 rounded-full border border-[#F0B4D8]/50 bg-[#F0B4D8] px-7 py-4 text-sm font-bold tracking-wide text-[#2B001F] shadow-[0_8px_30px_rgba(231,162,204,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white
            hover:shadow-[0_12px_35px_rgba(231,162,204,0.3)] sm:px-9 sm:text-base">
              <span>Explore Colive Homes</span>

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2B001F] text-white transition-transform duration-300 group-hover:-translate-y-1">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5"  strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 19V5" />
                  <path d="m5 12 7-7 7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
};

export default PageNotFound;