
"use client";

import React, { useEffect, useState } from "react";

import {
  getSocialMediaPageImages,
  type SocialMediaCategory,
  type SocialMediaImage,
} from "@/lib/coliveApi";

const normalizeImageUrl = (url: string) => url.replace(/\\/g, "/");

const SocialMediaPage: React.FC = () => {
  const [categories, setCategories] = useState<SocialMediaCategory[]>([]);
  const [images, setImages] = useState<SocialMediaImage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    getSocialMediaPageImages(controller.signal)
      .then((result) => {
        setCategories(result.categories);
        setImages(result.images);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          console.error("Failed to load social media images:", error);
          setCategories([]);
          setImages([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const visibleImages =
    selectedCategory === null
      ? images
      : images.filter(
          (image) => image.CategoryId === selectedCategory
        );

  return (
    <div id="site_homepage">

      {/* Banner Section */}
      <section
        id="index-banner"
        className=" homepage-wrap   bg-[url('/images/Socialmedia/homepage_banner.jpg')] bg-cover bg-center bg-no-repeat p-0"
      >
        <div className="banner pb-0 pt-[100px]">
          <div className="container mx-auto">
            <div className="row flex flex-wrap pb-5">

              {/* Banner Logo */}
              <div className="col w-full sm:w-1/4 md:w-1/4 lg:w-1/4">
                <div className="banner_img flex h-full items-center justify-center">
                  <img
                    src="/images/Socialmedia/ETI-logo.png"
                    alt="colive pg in bangalore"
                    className="img-fluid h-auto max-w-full"
                  />
                </div>
              </div>

              {/* Banner Heading */}
              <div className="col flex w-full items-center justify-center sm:w-3/4 md:w-3/4 lg:w-3/4">
                <div className="Banner_text">
                  <h1 className="Main_headertext mb-[7px] mt-0 text-left !text-[44px] font-medium text-white">
                    Social Media Posts
                  </h1>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section
        id="social_page_wrapper"
        className="social_page"
      >
        <div className="social_media_Slider pt-[50px]">

          <div className="container mx-auto">
            <div className="row -mx-3 flex flex-wrap">

              {/* Social Media Sidebar */}
              <div className="col w-full px-3 sm:w-1/3 md:w-1/4 lg:w-1/4">

                <div className="SocialProfile">
                  <div className="SocialMediaBtnGroup bg-white p-[15px] shadow-[0px_0px_6px_2px_#efefef]">

                    <div className="social_heading">
                      <h2 className="mb-[4px] mt-[15px] text-center text-[20px] font-semibold text-[#324b72]">
                        Social Media
                      </h2>

                      <h2 className="mb-4 mt-[15px] text-center text-[16px] font-normal leading-[1.5] text-[#989898]">
                        Gallery
                      </h2>
                    </div>

                    {/* Social Media Category Buttons */}
                    <div className="socialBtnSec">
                      <div
                        className="social-effect"
                        id="social-Buttons"
                      >
                        {!isLoading && (
                          <>
                            <button
                              type="button"
                              onClick={() => setSelectedCategory(null)}
                              className={`my-[6px] flex w-full items-center justify-center border-0 px-[10px] py-[9px] text-[12px] font-medium transition-colors ${
                                selectedCategory === null
                                  ? "bg-[#324b72] text-white"
                                  : "bg-[#f5f5f5] text-[#324b72] hover:bg-[#324b72] hover:text-white"
                              }`}
                            >
                              All
                            </button>

                            {categories.map((category) => (
                              <button
                                key={category.CategoryId}
                                type="button"
                                onClick={() =>
                                  setSelectedCategory(category.CategoryId)
                                }
                                className={`my-[6px] flex w-full items-center justify-center border-0 px-[10px] py-[9px] text-[12px] font-medium transition-colors ${
                                  selectedCategory === category.CategoryId
                                    ? "bg-[#324b72] text-white"
                                    : "bg-[#f5f5f5] text-[#324b72] hover:bg-[#324b72] hover:text-white"
                                }`}
                              >
                                {category.Category}
                              </button>
                            ))}
                          </>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

              </div>

              {/* Social Media Gallery */}
              <div className="col w-full px-3 sm:w-2/3 md:w-3/4 lg:w-3/4">

                <div className="SocialGrids">

                  {/* Gallery Images - 3 Per Row */}
                  <div
                    className="SocialView grid min-h-[256px] grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
                    id="SocialMediaImages"
                  >
                    {isLoading ? (
                      <div className="col-span-full flex w-full items-center justify-center py-16 text-[#324b72]">
                        Loading posts...
                      </div>
                    ) : (
                      visibleImages.map((image) => (
                        <div
                          key={image.ImageId}
                          className="Colive_SocialGallery ColiveSocialProduct w-full cursor-pointer"
                        >
                          <a
                            href={image.Url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block overflow-hidden rounded-[4px] border-2 border-[#e60070] bg-white shadow-[0px_0px_6px_2px_#efefef] transition-all duration-[250ms] ease-in-out hover:-translate-y-[7px] hover:shadow-[0_20px_50px_0_rgba(0,0,0,0.4)]"
                          >
                            <img
                              src={normalizeImageUrl(image.ImgPath)}
                              alt="Colive social media post"
                              loading="lazy"
                              className="aspect-square h-auto w-full object-cover"
                            />
                          </a>
                        </div>
                      ))
                    )}
                  </div>

                  {/* No Posts Available */}
                  {!isLoading && visibleImages.length === 0 && (
                    <div
                      className="flex min-h-[50vh] w-full items-center justify-center"
                      id="SocialMediaNoposts"
                    >
                      <h6>No Posts Available !</h6>
                    </div>
                  )}

                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default SocialMediaPage;
