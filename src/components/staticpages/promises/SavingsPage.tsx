
import React from "react";

const SavingsPage: React.FC = () => {
  return (
    <section
      className="Our6s_Content_wrapper Our6s_Safety_Wrapper mt-[10%] flex h-full items-center px-[40px] pb-[40px] pt-[50px] max-[767px]:mt-12 max-[767px]:block max-[767px]:p-[18px]"
      id="Our6s_Safety_Wrapper"
    >
      <div className="container-fluid w-full p-0">
        <div className="-mx-3 flex flex-wrap">

          {/* Left Content Section */}
          <div className="col w-full px-3 sm:w-2/3 md:w-2/3 lg:w-2/3">

            {/* Heading */}
            <div className="Our6S_Heading mb-2 text-right text-[52px] font-semibold text-[#ef0075] max-[767px]:text-left max-[767px]:text-[36px]">
              <h1 className="mb-2 text-[52px] font-semibold leading-normal text-[#ef0075] max-[767px]:text-[36px]">
                Savings
                <span className="Our6s_Heading_Tag pl-[10px] text-[20px] max-[767px]:text-[18px]">
                  with our stay
                </span>
              </h1>
            </div>

            {/* Tag Heading */}
            <div className="Our6s_Tag_Heading mb-4 text-[24px] font-medium leading-normal text-black max-[767px]:text-[20px] max-[767px]:leading-[1.3]">
              Colive also cares about your money and gives you the best
              service which is economical, with pocket friendly value rental
              which includes your basic services.
            </div>

            {/* 2 Months Deposit */}
            <div className="Our6s_Content mb-[15px]">

              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                2 months deposit
              </div>

              <ul className="list-disc pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  At{" "}
                  <a
                    href="/"
                    className="cursor-pointer text-black"
                  >
                    Colive
                  </a>{" "}
                  the Security Deposit it as low as that of 2 months rent
                  which again is completely refundable
                </li>
              </ul>

            </div>

            {/* Pocket Friendly Value Rentals */}
            <div className="Our6s_Content mb-[15px]">

              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Pocket friendly value rentals
              </div>

              <ul className="list-disc pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Great Savings on buying / renting of home appliances or any
                  other necessary equipment, Colive provides all the
                  necessities to its residents.
                </li>

                <li>
                  Colive also provides the option of Deposit Funding to the
                  residents.
                </li>

                <li>
                  Colive residents can enjoy hassle-free move-in to any other
                  location within Colive without any added charges.
                </li>

                <li>
                  Save up the time wasted in commuting to workplace &amp; beat
                  the traffic chaos by opting to stay within walking distance
                  from your workplace.
                </li>
              </ul>

            </div>

            {/* Schedule a Visit Button */}
            <div className="TabSecExplore m-0">

              <button
                type="button"
                className="scheduleFreeVissit mb-[15px] mt-[5px] cursor-pointer rounded-[5px] border-[1.5px] border-[#ef0075] bg-transparent px-[22px] py-[6px] font-medium text-[#ef0075]"
                id="btnExplore6S"
                name="btnExplore6S"
              >
                Schedule a Visit
              </button>

            </div>

          </div>

          {/* Right Image Section */}
          <div className="col w-full px-3 sm:w-1/3 md:w-1/3 lg:w-1/3">

            <div className="Image_Wrapper_Our6s flex h-full items-center justify-center">

              <img
                src="/images/promisesimg/Savings.jpg"
                className="img-fluid h-auto max-w-full max-[767px]:w-full"
                alt="Savings at Colive"
              />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default SavingsPage;
