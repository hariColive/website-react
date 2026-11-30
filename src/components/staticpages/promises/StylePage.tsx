
import React from "react";

const StylePage = () => {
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
                Style
                <span className="pl-[10px] text-[20px] max-[767px]:text-[18px]">
                  is what we have
                </span>
              </h1>
            </div>

            <div className="Our6s_Tag_Heading mb-4 text-[24px] font-medium text-black max-[767px]:text-[20px] max-[767px]:leading-[1.3]">
              Colive provides chick and contemporary design with well furnished
              accommodation to the residents. Looking at the attractive designs
              and interiors every where your eyes can reach.
            </div>

            {/* Chick & Contemporary furniture */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Chick & Contemporary furniture
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Each of the private & common area are fully furnished with
                  attractive interiors.
                </li>
                <li>
                  Our properties comprise a Reception Area & a Guest lounge to
                  receive and host friends and family while the star gazing deck
                  makes for a perfect place to enjoy your morning and evening
                  hours.
                </li>
              </ul>
            </div>

            {/* Modern storage space */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Modern storage space
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  All the private rooms have its own and unique storage spaces
                  which provides at most storage place inside the room.
                </li>
              </ul>
            </div>

            {/* Self-cooking equipment */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Self-cooking equipment
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Basic equipment for the kitchen is provided in all the
                  properties & private spaces for cooking (Induction, Induction
                  table, Gas , Stove)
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
                src="/images/promisesimg/Style.jpg"
                alt="Style"
                className="max-[767px]:w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StylePage;
