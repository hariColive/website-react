
import React from "react";

const SocialPage = () => {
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
                Social
                <span className="pl-[10px] text-[20px] max-[767px]:text-[18px]">
                  gathering
                </span>
              </h1>
            </div>

            <div className="Our6s_Tag_Heading mb-4 text-[24px] font-medium text-black max-[767px]:text-[20px] max-[767px]:leading-[1.3]">
              Fun never stops at Colive, there is always social gathering
              with-in Colive community to make your life more interesting every
              moment.
            </div>

            {/* Cinema & Fitness room */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Cinema & Fitness room
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  <a href="/" className="cursor-pointer text-black">
                    Colive
                  </a>{" "}
                  Properties are equipped with fitness and cinema room which
                  keeps all the residents occupied and motivated every single
                  day.
                </li>
                <li>
                  Studio Hype, is one of a kind exclusive dance club for all the
                  Colivers with interesting workshop.
                </li>
              </ul>
            </div>

            {/* Events & Celebrations */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Events & Celebrations
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Colive organizes tournaments for Badminton, Table Tennis,
                  Football & more to the residents.
                </li>
                <li>
                  Colive Community members socialize everyday & Common spaces
                  are always buzzing with lot of happening crowd around.
                </li>
                <li>
                  Colive loves weekends with specially curated events every
                  weekend with special workshops for Zumba, Yoga, Kick Boxing,
                  Choreography, Dance & more.
                </li>
              </ul>
            </div>

            {/* Community kitchen */}
            <div className="Our6s_Content mb-[15px]">
              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Community kitchen
              </div>

              <ul className="pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  The common kitchen makes chefs out of the residents who are
                  free to cook food according to their tastes and stay healthy
                  and satisfied.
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
                src="/images/promisesimg/Social.jpg"
                alt="Social"
                className="max-[767px]:w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialPage;
