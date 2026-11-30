
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { apiPost } from "@/lib/api/apiClient";

interface ReelsItem {
  ReelsId: number;
  FileName?: string;
  Description?: string;
  CategoryId?: number;
  IsPublish?: number;
  Image?: string;
  ReelsFile?: string;
  CategoryName?: string;
  LocationName?: string;
  LocationLink?: string;
}

interface ReelsApiResponse {
  ReelsList?: ReelsItem[];
}

const PAGE_SIZE = 8;

const ReelsPage: React.FC = () => {
  const [reels, setReels] = useState<ReelsItem[]>([]);
  const [categoryId, setCategoryId] = useState("0");
  const [searchText, setSearchText] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [playingReelId, setPlayingReelId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const getReels = async () => {
      try {
        setIsLoading(true);
        setError("");
        const result = await apiPost<ReelsApiResponse>(
        "GetReelsDetails",
        {
            CategoryId: categoryId === "0" ? "" : categoryId,
            MicroMarket: "",
            PageId: 1,
        },
        controller.signal
        );
        if (controller.signal.aborted) return;

        setReels(result?.ReelsList ?? []);
        setVisibleCount(PAGE_SIZE);
        setPlayingReelId(null);
      } catch (err) {
        if (controller.signal.aborted) return;

        console.error("GetReelsDetails API error:", err);
        setError("Unable to load reels. Please try again.");
        setReels([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    getReels();

    return () => controller.abort();
  }, [categoryId]);

  const filteredReels = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) return reels;

    return reels.filter((reel) =>
      [
        reel.FileName,
        reel.Description,
        reel.CategoryName,
        reel.LocationName,
      ]
        .filter((value): value is string => typeof value === "string")
        .some((value) => value.toLowerCase().includes(search))
    );
  }, [reels, searchText]);

  const visibleReels = filteredReels.slice(0, visibleCount);

  return (
    <div className="reelswrap mx-auto mt-0 w-full max-w-[1320px] px-3">

      {/* Heading */}
      <div className="mb-[20px] px-[12px]">
        <h1 className="m-0 text-[40px] font-bold leading-[1.2] text-[#f0086e]">
          Reels
        </h1>
      </div>

      {/* Search and Category */}
      <div className="search flex flex-wrap items-center justify-between gap-y-3 px-[5px]">

        {/* Category Dropdown */}
        <div className="relative flex h-[46px] w-full max-w-[322px] items-center overflow-hidden rounded-full border border-[#f8049c] sm:w-[25%]">
          <select
            id="ddlReels"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="absolute left-0 z-[2] h-full w-full cursor-pointer appearance-none rounded-full bg-transparent py-[10px] pl-[10px] pr-12 text-[14px] text-[#260808] outline-none"
          >
            <option value="0">All</option>
            <option value="2">Customer Testimony</option>
            <option value="1">Property Reels</option>
            <option value="3">Event Highlights</option>
          </select>

            <span className="pointer-events-none absolute right-[2px] top-1/2 flex h-[35px] w-[35px] -translate-y-1/2 items-center justify-center rounded-full bg-[#e9008b]">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-[22px] w-[22px] fill-none stroke-white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="m5 9 7 7 7-7" />
            </svg>
            </span>
        </div>

        {/* Search Box */}
        <div className="relative ml-auto flex h-[46px] w-full max-w-[322px] items-center rounded-full border border-[#f8049c] py-[8px] pl-[14px] pr-[12px] sm:w-[25%]">
          <input
            type="text"
            id="txtReelsSearch"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search here"
            className="h-full w-full border-0 bg-transparent text-[14px] text-[#260808] outline-none placeholder:text-gray-500"
          />

        <button
        type="button"
        onClick={() => setVisibleCount(PAGE_SIZE)}
        aria-label="Search reels"
        className="flex h-[30px] w-[30px] shrink-0 items-center justify-center bg-transparent text-[#e9008b]"
        >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-[20px] w-[20px] fill-none stroke-current"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
        </svg>
        </button>
        </div>
      </div>

      {/* Reels Content */}
      <div className="mt-[29px]" id="pills-tabContent">

        {isLoading && (
          <p className="py-8 text-center">Loading reels...</p>
        )}

        {!isLoading && error && (
          <p className="py-8 text-center text-red-600">{error}</p>
        )}

        {!isLoading && !error && (
          <>
            {/* Reels Grid */}
            <div
              id="reelslist"
              className="grid grid-cols-1 gap-x-[22px] gap-y-[7px] sm:grid-cols-2 lg:grid-cols-4"
            >
              {visibleReels.map((reel) => {
                const isPlaying = playingReelId === reel.ReelsId;

                return (
                  <div
                    key={reel.ReelsId}
                    className="videolist relative mb-[4%] min-w-0"
                  >
                    <div className="relative h-[450px] w-full overflow-hidden rounded-[20px] bg-black">

                      {isPlaying && reel.ReelsFile ? (
                        <video
                          src={reel.ReelsFile}
                          poster={reel.Image || undefined}
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                          onEnded={() => setPlayingReelId(null)}
                          className="absolute inset-0 h-full w-full rounded-[20px] object-cover"
                        />
                      ) : (
                        <>
                          {reel.Image ? (
                            <img
                              src={reel.Image}
                              alt={reel.FileName || "Reel"}
                              className="h-full w-full rounded-[20px] object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center bg-gray-200 text-gray-500">
                              Reel image unavailable
                            </div>
                          )}

                          {reel.ReelsFile && (
                           <button
                            type="button"
                            onClick={() => setPlayingReelId(reel.ReelsId)}
                            aria-label="Play reel"
                            className="absolute left-1/2 top-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-transform hover:scale-110"
                            >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="ml-1 h-[25px] w-[25px] fill-black"
                            >
                                <path d="M7 4.5v15l12-7.5z" />
                            </svg>
                            </button>
                          )}
                        </>
                      )}

                      {/* Bottom Overlay */}
                      {!isPlaying && (
                        <div className="absolute bottom-0 left-0 flex h-[43px] w-full items-center justify-between gap-2 rounded-b-[20px] bg-black/50 px-[12px] text-white">

                          <div className="flex min-w-0 flex-1 items-center gap-[8px] overflow-hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="h-[15px] w-[15px] shrink-0 fill-white"
                                >
                                <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5Z" />
                                </svg>

                            <span className="truncate text-[12px] font-semibold text-white">
                              {reel.FileName || reel.Description || "Colive Reel"}
                            </span>
                          </div>

                          <span className="shrink-0 bg-[#e91e63] px-[5px] py-[3px] text-[10px] font-semibold leading-none text-white">
                            Bid Now
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {visibleReels.length === 0 && (
                <div className="col-span-full py-10 text-center text-gray-500">
                  No reels found.
                </div>
              )}
            </div>

            {/* View More */}
            {visibleCount < filteredReels.length && (
              <div
                id="dvmorereelslist"
                className="morereels mb-5 flex justify-end"
              >
                <button
                  id="btnViewMore"
                  type="button"
                  onClick={() =>
                    setVisibleCount((previous) => previous + PAGE_SIZE)
                  }
                  className="mt-[10px] cursor-pointer border-0 bg-transparent px-[5px] py-[3px] text-[18px] font-semibold text-[#ef0d73]"
                >
                  view more ...
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ReelsPage;
