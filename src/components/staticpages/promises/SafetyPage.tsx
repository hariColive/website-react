
import React from "react";

const SafetyPage: React.FC = () => {
  return (
    <section
      className="Our6s_Content_wrapper Our6s_Safety_Wrapper mt-[10%] flex h-full items-center px-[40px] pb-[40px] pt-[50px] max-[767px]:mt-12 max-[767px]:block max-[767px]:p-[18px]"
      id="Our6s_Safety_Wrapper"
    >
      <div className="container-fluid w-full">
        <div className="-mx-3 flex flex-wrap">

          {/* Left Content Section */}
          <div className="col w-full px-3 sm:w-2/3 md:w-2/3 lg:w-2/3">

            {/* Heading */}
            <div className="Our6S_Heading mb-2 text-right text-[52px] font-semibold text-[#ef0075] max-[767px]:text-left max-[767px]:text-[36px]">
              <h1 className="mb-2 text-[52px] font-semibold leading-normal text-[#ef0075] max-[767px]:text-[36px]">
                Safety
                <span className="Our6s_Heading_Tag pl-[10px] text-[20px] max-[767px]:text-[18px]">
                  first
                </span>
              </h1>
            </div>

            {/* Tag Heading */}
            <div className="Our6s_Tag_Heading mb-4 text-[24px] font-medium text-black leading-normal max-[767px]:text-[20px] max-[767px]:leading-[1.3]">
              Colive cares and provides the maximum security to ensure the
              safety for each &amp; every residents at the property.
            </div>

            {/* Facial Recognition */}
            <div className="Our6s_Content mb-[15px]">

              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Facial Recognition Access Management Engine
              </div>

              <ul className="list-disc pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  <a
                    href="/"
                    className="cursor-pointer text-black"
                  >
                    Colive
                  </a>{" "}
                  has a Frame (Facial Recognition Access Management Engine)
                  across all the properties to shield its residents from
                  non-residents, it protects from or unlikely to cause danger,
                  risk incident
                </li>
              </ul>

            </div>

            {/* Emergency Response Team */}
            <div className="Our6s_Content mb-[15px]">

              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                Emergency Response Team
              </div>

              <ul className="list-disc pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  ERT (Emergency Response Team) is available 24/7 to its
                  residents in case of any emergency; the team shall response
                  immediately to any incident raised at the doorstep.
                </li>
              </ul>

            </div>

            {/* CCTV & Video Surveillance */}
            <div className="Our6s_Content mb-[15px]">

              <div className="Our6s_Heading1 mb-2 text-[18px] font-medium text-black">
                CCTV &amp; Video Surveillance
              </div>

              <ul className="list-disc pl-[22px] text-[14px] font-normal text-[#222]">
                <li>
                  Colive properties are well-equipped with CCTV &amp; Video
                  Surveillance. The CSM team (Central Security Monitoring
                  Team) will be monitoring all the events happening across the
                  locations and report any untoward incidents to the security
                  to act on the situation immediately.
                </li>
              </ul>

            </div>

            {/* Schedule a Visit Button */}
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

          {/* Right Image Section */}
          <div className="col w-full px-3 sm:w-1/3 md:w-1/3 lg:w-1/3">

            <div className="Image_Wrapper_Our6s flex h-full items-center justify-center">

              <img
                src="/images/promisesimg/Safety.jpg"
                className="img-fluid h-auto max-w-full max-[767px]:w-full"
                alt="pg in Bangalore"
              />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default SafetyPage;
