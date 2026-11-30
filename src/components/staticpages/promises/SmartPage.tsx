
import React from "react";

const SmartPage = () => {
  return (
    <section
      className="Our6s_Content_wrapper Our6s_Safety_Wrapper mt-[10%] flex h-full items-center px-[40px] pb-[40px] pt-[50px] max-[767px]:mt-12 max-[767px]:block max-[767px]:p-[18px]"
      id="Our6s_Safety_Wrapper"
    >
      <div className="container-fluid w-full p-0">
        <div className="row flex flex-wrap">
          {/* Content Section */}
          <div className="col w-full sm:w-8/12 md:w-8/12 lg:w-8/12">
            <div className="Our6S_Heading mb-2 text-right text-[52px] font-semibold text-[#ef0075] max-[767px]:text-left max-[767px]:text-[36px]">
              <h1 className="mb-2 text-[52px] font-semibold text-[#ef0075] max-[767px]:text-[36px]">
                Smart
                <span className="pl-[10px] text-[20px] max-[767px]:text-[18px]">
                  Stay
                </span>
              </h1>
            </div>

            <div className="Our6s_Tag_Heading mb-4 text-[24px] font-medium text-black max-[767px]:text-[20px] max-[767px]:leading-[1.3]">
              Stay smart at Colive with modern features and upgrade your
              lifestyle to the millennium & next generation experiance.
            </div>

            {/* Digital door locks */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Digital door locks
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  <a href="/" className="cursor-pointer text-black">
                    Colive
                  </a>{" "}
                  assists you with SHONA (Smart Home Operations & Networking
                  Assistance) for any sales and service queries and provide
                  immediate assistance or clarifications to its residents &
                  customers.
                </li>
                <li>
                  All the Bestow properties at Colive are installed with the
                  digital smart locks for the easy usage & effective security
                  within the premises.
                </li>
              </ul>
            </div>

            {/* High Speed internet */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                High Speed internet
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Internet is very much essential in our day lives! At Colive
                  every property is provided with high speed internet for the
                  residents for an uninterrupted networking.
                </li>
                <li>
                  Colive Apps is one stop solution, from searching for an
                  accommodation to raising the service request for any issues.
                </li>
              </ul>
            </div>

            {/* Urban co-working space */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Urban co-working space
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Co-working Spaces & Meeting rooms are available to enable a
                  comfortable work from home experience.
                </li>
                <li>
                  Big Basket Instant is installed at all our properties for the
                  quick need.
                </li>
              </ul>
            </div>

            {/* Schedule Visit Button */}
            <div className="TabSecExplore m-0">
              <button
                type="button"
                className="scheduleFreeVissit mt-[5px] mb-[15px] cursor-pointer rounded-[5px] border-[1.5px] border-[#ef0075] bg-transparent px-[22px] py-[6px] font-medium text-[#ef0075]"
                id="btnExplore6S"
                name="btnExplore6S"
              >
                Schedule a Visit
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div className="col w-full sm:w-4/12 md:w-4/12 lg:w-4/12">
            <div className="Image_Wrapper_Our6s flex h-full items-center justify-center">
              <img
                src="/images/promisesimg/Smart.jpg"
                alt="Smart"
                className="max-[767px]:w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartPage;
