
import React from "react";

const ServisePage = () => {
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
                Service
                <span className="pl-[10px] text-[20px] max-[767px]:text-[18px]">
                  to its best
                </span>
              </h1>
            </div>

            <div className="Our6s_Tag_Heading mb-4 text-[24px] font-medium text-black max-[767px]:text-[20px] max-[767px]:leading-[1.3]">
              Colive provides the best service with Clean, Hygiene and well
              maintained properties across, we are aiming to fulfil more than
              the other providers in the industry in terms of Service &
              maintenance support
            </div>

            {/* Professional housekeeping */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Professional housekeeping
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  At Colive, we have the best professional house keeping staff
                  to ensure the place is neat and tidy for its residents to
                  enjoy cleaner ambience.
                </li>
              </ul>
            </div>

            {/* Power back-up */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Power back-up
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Considering that the house keeping staff are housed at the
                  respective Colive properties, hassle-free services are
                  guaranteed. Also Colive ensures to provide the residents with
                  adequate supply of water & electricity through 24/7 power back
                  system.
                </li>
                <li>
                  DG, Lift & RO are available at all the Colive Properties.
                </li>
                <li>
                  Designated laundry area with industrial washing machines is
                  available at all our properties.
                </li>
              </ul>
            </div>

            {/* Service & Maintenance Support */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Service & Maintenance Support
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Colive also provide Repairs & Electrical to the residents to
                  keep them away from their worries in case of any issues in
                  fixtures during the stay.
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
                src="/images/promisesimg/Service.jpg"
                alt="Service"
                className="max-[767px]:w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServisePage;
