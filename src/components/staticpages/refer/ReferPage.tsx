
"use client";

import React, { useState } from "react";

const referralFaqs = [
  {
    question: "How much can I earn through Colive's referral program?",
    answer:
      "Through Colive's referral program, you can earn Rs.303 every month for each new customer you successfully refer, with the amount credited to your account as long as the referred customer remains with Colive. This program offers a passive income opportunity, allowing your earnings to accumulate with each successful referral, potentially leading to significant monthly income. Keep an eye out for additional promotional opportunities to maximize your earnings further.",
  },
  {
    question: "Is there a limit to the number of referrals I can make?",
    answer:
      "There is no limit to the number of referrals you can make. You can refer as many customers as you like and continue to earn the referral bonus for each successful referral.",
  },
  {
    question:
      "What benefit do I receive if the referred customer stays for the standard rental agreement period?",
    answer:
      "If the customer you refer stays at Colive for the standard rental agreement period, which is typically 33 months, you will receive an additional benefit. Colive offers a discount of Rs.9,999 on your rent for each referred customer who completes this period.",
  },
  {
    question: "What are the potential earnings from referring 10 customers?",
    answer:
      "Referring 10 customers could earn you a significant total referral bonus of Rs.3033. This includes the monthly bonuses you receive for each customer you refer, as well as extra discounts on your rent for those who stay for the standard rental period.",
  },
  {
    question: "Is there a time limit for earning referral bonuses?",
    answer:
      "No, there is no time limit for earning referral bonuses. As long as the referred customers remain with Colive, you will continue to receive the monthly referral bonus of Rs.303 for each customer.",
  },
  {
    question: "How do I track the status of my referrals?",
    answer:
      "You can easily track the status of your referrals through your Colive account dashboard. Alternatively, you can reach out to Colive's customer support for assistance regarding your referrals. Get in Touch with Us at 7676 000 500",
  },
  {
    question: "Can I refer existing Colive customers?",
    answer:
      "No, the referral program is specifically designed for new customers who haven't previously rented with Colive. Referring existing customers is not eligible for the referral bonus.",
  },
  {
    question:
      "Are there any restrictions on how I can use the referral bonuses?",
    answer:
      "Referral bonuses can be utilized towards your rent payments or any other services provided by Colive. There are no restrictions on how you can use the earned referral bonuses.",
  },
  {
    question:
      "What happens if a referred customer leaves Colive before completing 33 months?",
    answer:
      "If a referred customer leaves Colive before completing the standard rental agreement period of 33 months, you will not receive the Rs.9,999 discount on your rent for that particular referral.",
  },
  {
    question: "Do I need to sign up for the referral program separately?",
    answer:
      "No, you are automatically enrolled in the Colive referral program when you become a resident. There's no separate sign-up process required.",
  },
  {
    question:
      "Is there a referral code I need to provide to the new customers?",
    answer:
      "Yes, upon enrollment in the referral program, you will be provided with a unique referral code. The new customers need to mention this code during their signup process to ensure that you receive credit for the referral.",
  },
  {
    question:
      "Can I refer customers who rent different types of accommodations at Colive?",
    answer:
      "Absolutely! You can refer customers who rent any type of accommodation offered by Colive, whether it's shared rooms, private rooms, or entire apartments. Referrals across all accommodation types are eligible for the referral bonuses.",
  },
];

const benefits = [
  {
    image: "/images/Refer&Earn/Rewards.png",
    alt: "Rewards",
    title: "Earn Rewards",
    description:
      "Refer friends to Colive for a chance to earn up to 1 Lakh.",
  },
  {
    image: "/images/Refer&Earn/SocialStatus.png",
    alt: "SocialStatus",
    title: "Boost Social Status",
    description:
      "Share Colive benefits to become a Social Guru and elevate your influence.",
  },
  {
    image: "/images/Refer&Earn/ConvenientLiving.png",
    alt: "ConvenientLiving",
    title: "Convenient Living",
    description:
      "Introduce friends to Colive for access to premium living spaces tailored to their lifestyle needs.",
  },
  {
    image: "/images/Refer&Earn/Community.png",
    alt: "Community",
    title: "Join a Community",
    description:
      "Connect with like-minded individuals who value Colive's quality accommodations.",
  },
];

const steps = [
  {
    number: "Step 1",
    title: "Sign up & Refer your friends",
    description:
      "Invite and share your friends details to get referral discount",
  },
  {
    number: "Step 2",
    title: "Your friend Reserved a room",
    description:
      "With your referral id, your friend makes a reservation and ensures a delightful stay",
  },
  {
    number: "Step 3",
    title: "Get discount on your rent",
    description:
      "Enjoy a Rs. 9,999 discount on rent as a token of our appreciation for your referral",
  },
  {
    number: "Step 4",
    title: "Rs.1 lakh in total referral bonus",
    description:
      "If you refer 10 customers, You are eligible to make Rs.1 lakh in total as a referral bonus.",
  },
];

const inputClass =
  "mb-[15px] h-[45px] w-full rounded-[3px] border border-[#ccc] bg-white px-3 text-sm text-[#212529] outline-none transition focus:border-[#F2006C] focus:ring-1 focus:ring-[#F2006C]/20";

const ReferPage = () => {
  const [showReferralForm, setShowReferralForm] = useState(false);
  const [showSecondFriend, setShowSecondFriend] = useState(false);
  const [showMoreFaqs, setShowMoreFaqs] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeModal, setActiveModal] = useState<
    "enquire" | "success" | "tnc" | null
  >(null);
  const [referralCode, setReferralCode] = useState("");
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryMobile, setEnquiryMobile] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [friendName, setFriendName] = useState("");
  const [friendMobile, setFriendMobile] = useState("");
  const [friendEmail, setFriendEmail] = useState("");
  const [friendName2, setFriendName2] = useState("");
  const [friendMobile2, setFriendMobile2] = useState("");
  const [friendEmail2, setFriendEmail2] = useState("");

  const copyCode = async (value: string) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement("textarea");
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
  };

  const openModal = (modal: "enquire" | "success" | "tnc") => {
    setActiveModal(modal);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const handleReferralSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Connect this handler to the original ReferralMoreInsert API
    // once its request payload and response format are available.
    console.info("Referral form submitted", {
      friendName,
      friendMobile,
      friendEmail,
      friendName2,
      friendMobile2,
      friendEmail2,
    });
  };

  return (
    <main className="w-full overflow-x-hidden font-['Inter-Regular',sans-serif] text-[#212529]">
      {/* ==================== HERO SECTION ==================== */}
      <section className="mt-[70px] bg-[#FFF8FB] pt-[28px] pb-0 max-md:mt-0 max-md:pb-[8%]">
        <div className="mx-auto w-[calc(100%-94px)] max-md:w-[calc(100%-30px)]">
          {!showReferralForm ? (
            /* BEFORE CLICK: hero image left, heading and Refer Now right */
            <div className="grid min-h-[470px] grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-[45px]">
              <div className="flex justify-center">
                <img
                  src="/images/Refer&Earn/Hero.webp"
                  onError={(event) => {
                    event.currentTarget.src = "/images/Earn/Hero.png";
                  }}
                  alt="Refer and Earn"
                  className="h-auto w-full max-w-[620px] object-contain"
                />
              </div>

              <div className="flex flex-col justify-center text-left max-md:items-center max-md:text-center">
                <h1 className="font-['Inter-Bold',sans-serif] text-[38px] font-bold leading-tight max-md:text-[25px]">
                  Join our <span className="text-[#F2006C]">Referral Rewards Fiesta!</span>
                </h1>
                <p className="my-[10px] mb-[15px] text-xl max-md:text-xs">
                  Invite Your Friends!! Refer and get upto 1 Lakh on Colive
                </p>
                <button
                  type="button"
                  onClick={() => setShowReferralForm(true)}
                  className="w-fit rounded-[5px] border-0 bg-[#F2006C] px-[35px] py-[10px] text-[20px] font-normal leading-[26px] text-white transition hover:bg-[#d90060] max-md:px-[25px] max-md:py-2 max-md:text-lg"
                >
                  Refer Now
                </button>
              </div>
            </div>
          ) : (
            /* AFTER CLICK: heading and image left, referral form right */
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(420px,1fr)] lg:gap-[45px]">
              <div className="min-w-0">
                <h1 className="font-['Inter-Bold',sans-serif] text-[38px] font-bold leading-tight max-md:text-center max-md:text-[25px]">
                  Join our <span className="text-[#F2006C]">Referral Rewards Fiesta!</span>
                </h1>
                <p className="my-[10px] mb-[15px] text-xl max-md:text-center max-md:text-xs">
                  Invite Your Friends!! Refer and get upto 1 Lakh on Colive
                </p>
                <div className="mt-[15px] flex justify-center lg:justify-start">
                  <img
                    src="/images/Refer&Earn/Hero.webp"
                    onError={(event) => {
                      event.currentTarget.src = "/images/Earn/Hero.png";
                    }}
                    alt="Refer and Earn"
                    className="h-auto w-full max-w-[620px] object-contain object-center"
                  />
                </div>
              </div>

            <div
              id="referral-form"
              className="w-full max-w-[468px] justify-self-center lg:justify-self-end"
            >
              <div className="w-full rounded-[10px] border border-[#ccc] bg-white">
                <form onSubmit={handleReferralSubmit}>
                  {/* REFERRAL CODE */}
                  <div className="rounded-t-[10px] bg-[#FFF0F7] p-[10px]">
                    <p className="mb-[10px] mt-[10px] font-semibold">
                      Referral Code
                    </p>
                    <div className="my-[10px] flex items-center justify-between rounded-[5px] border border-dotted border-[#FF97C5] bg-[#F3117512] p-[10px]">
                      <input
                        id="txtReferralCode"
                        className="relative z-[9] w-1/2 border-0 bg-transparent font-semibold text-[#F2006C] outline-none"
                        type="text"
                        value={referralCode}
                        readOnly
                      />
                      <button
                        type="button"
                        onClick={() => copyCode(referralCode)}
                        className="flex cursor-pointer items-center gap-2 text-sm text-[#F31175]"
                      >
                        <img
                          src="/images/offers/copy.png"
                          className="h-auto w-5"
                          alt="copy"
                        />
                        Copy code
                      </button>
                    </div>
                  </div>

                  {/* FORM TITLE */}
                  <div className="px-[4%]">
                    <h2 className="pb-[2%] pl-0 pt-[2%] text-[23px] font-semibold">
                      Refer Your{" "}
                      <span className="text-[#F2006C]">Friends!</span>
                    </h2>
                  </div>
                  <hr className="my-[5px] h-[3px] border-0 bg-[#ccc]" />

                  {/* REFERRAL 1 */}
                  <div className="px-[4%]">
                    <p className="mb-[10px] mt-[10px] ml-[18px] font-semibold">
                      Referral 1
                    </p>
                    <input
                      className={inputClass}
                      type="text"
                      name="ReferralName"
                      id="ReferralName"
                      placeholder="Friend's Name*"
                      value={friendName}
                      onChange={(event) => setFriendName(event.target.value)}
                      required
                    />
                    <div className="relative">
                      <span className="absolute left-[10px] top-[10px] z-10 text-sm">
                        +91 |
                      </span>
                      <input
                        className={`${inputClass} pl-[17%]`}
                        type="tel"
                        name="ReferralMobile"
                        id="ReferralMobile"
                        pattern="[6789][0-9]{9}"
                        title="Enter a valid 10-digit mobile number"
                        placeholder="Friend's Mobile Number*"
                        value={friendMobile}
                        onChange={(event) => setFriendMobile(event.target.value)}
                        required
                      />
                    </div>
                    <input
                      className={inputClass}
                      type="email"
                      name="ReferralEmail"
                      id="ReferralEmail"
                      pattern="[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-zA-Z]{2,4}"
                      placeholder="Friend's Email"
                      value={friendEmail}
                      onChange={(event) => setFriendEmail(event.target.value)}
                    />
                    {!showSecondFriend && (
                      <button
                        type="button"
                        onClick={() => setShowSecondFriend(true)}
                        className="w-full cursor-pointer pb-2 text-center text-sm font-semibold text-[#F2006C]"
                      >
                        + Add one more friend
                      </button>
                    )}
                  </div>

                  {/* REFERRAL 2 */}
                  {showSecondFriend && (
                    <div className="px-[4%]">
                      <div className="flex justify-between">
                        <p className="mb-[10px] mt-[10px] ml-[18px] font-semibold">
                          Referral 2
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowSecondFriend(false)}
                          className="cursor-pointer text-xs font-medium text-[#F2006C]"
                        >
                          Remove
                        </button>
                      </div>
                      <input
                        className={inputClass}
                        type="text"
                        name="ReferralName1"
                        id="ReferralName1"
                        placeholder="Friend's Name*"
                        value={friendName2}
                        onChange={(event) => setFriendName2(event.target.value)}
                      />
                      <div className="relative">
                        <span className="absolute left-[10px] top-[10px] z-10 text-sm">
                          +91 |
                        </span>
                        <input
                          className={`${inputClass} pl-[17%]`}
                          type="tel"
                          name="ReferralMobile1"
                          id="ReferralMobile1"
                          pattern="[6789][0-9]{9}"
                          placeholder="Friend's Mobile Number*"
                          value={friendMobile2}
                          onChange={(event) => setFriendMobile2(event.target.value)}
                        />
                      </div>
                      <input
                        className={inputClass}
                        type="email"
                        name="ReferralEmail1"
                        id="ReferralEmail1"
                        pattern="[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-zA-Z]{2,4}"
                        placeholder="Friend's Email"
                        value={friendEmail2}
                        onChange={(event) => setFriendEmail2(event.target.value)}
                      />
                    </div>
                  )}

                  {/* SUBMIT */}
                  <div className="mt-1 px-[4%] pb-5 text-center">
                    <input
                      className="h-[45px] w-full cursor-pointer rounded-[5px] bg-[#F2006C] px-2 py-[10px] font-semibold text-white transition hover:bg-[#d90060]"
                      type="submit"
                      value="Submit"
                      name="submit"
                    />
                    <input
                      type="hidden"
                      name="refer"
                      id="hdnRefer"
                      value="0"
                    />
                  </div>
                </form>
              </div>

              <button
                type="button"
                onClick={() => openModal("tnc")}
                className="mt-1 block w-full cursor-pointer pr-2 text-right text-[10px] text-[#212529]"
              >
                *T&C Apply
              </button>
            </div>
            </div>
          )}
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="bg-[#FEEDF5] pb-[4%]">
        <div className="mx-auto w-[calc(100%-100px)] max-md:w-[calc(100%-50px)]">
          <h2 className="py-[3%] text-center font-['Inter-Bold',sans-serif] text-3xl font-bold max-md:py-[5%] max-md:text-[25px]">
            How does it works?
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div>
              {steps.slice(0, 2).map((step) => (
                <div
                  key={step.number}
                  className="mb-[25px] rounded-[10px] border border-[#F2006C] bg-white px-5 pb-8 pt-5 max-md:pb-5"
                >
                  <h6 className="text-lg font-semibold text-[#F2006C] max-md:text-sm">
                    {step.number}
                  </h6>
                  <h4 className="py-[10px] text-[25px] font-semibold text-black max-md:text-lg">
                    {step.title}
                  </h4>
                  <p className="mb-0 text-lg text-[#555] max-md:text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop image */}
            <div className="hidden md:block">
              <picture>
                <source
                  srcSet="/images/Refer&Earn/steps.webp"
                  type="image/webp"
                />
                <source
                  srcSet="/images/Refer&Earn/steps.webp"
                  type="image/png"
                />
                <img
                  src="/images/Earn/steps.png"
                  alt="Columbus"
                  className="h-auto w-full"
                />
              </picture>
            </div>

            <div>
              {steps.slice(2, 4).map((step) => (
                <div
                  key={step.number}
                  className="mb-[25px] rounded-[10px] border border-[#F2006C] bg-white px-5 pb-8 pt-5 max-md:pb-5"
                >
                  <h6 className="text-lg font-semibold text-[#F2006C] max-md:text-sm">
                    {step.number}
                  </h6>
                  <h4 className="py-[10px] text-[25px] font-semibold text-black max-md:text-lg">
                    {step.title}
                  </h4>
                  <p className="mb-0 text-lg text-[#555] max-md:text-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile image */}
            <div className="block md:hidden">
              <picture>
                <source
                  srcSet="/images/Refer&Earn/steps.webp"
                  type="image/webp"
                />
                <source
                  srcSet="/images/Refer&Earn/steps.webp"
                  type="image/png"
                />
                <img
                  src="/images/Refer&Earn/steps.png"
                  alt="Columbus"
                  className="h-auto w-full"
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BENEFITS ==================== */}
      <section className="py-8">
        <div className="mx-auto w-[calc(100%-100px)] max-md:w-[calc(100%-50px)]">
          <h2 className="py-[30px] text-center font-['Inter-Bold',sans-serif] text-3xl font-semibold max-md:text-[25px]">
            Benefits
          </h2>

          <div className="grid grid-cols-1 gap-x-8 lg:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="mb-[3%] max-md:mb-[15%] max-md:text-center"
              >
                <img
                  src={benefit.image}
                  alt={benefit.alt}
                  className="h-auto max-w-full"
                />
                <h5 className="py-[10px] text-[22px] font-semibold max-md:text-lg">
                  {benefit.title}
                </h5>
                <p className="text-lg text-[#555] max-md:text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQ ==================== */}
      <section className="bg-[#F3F3F3]">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="px-5">
            <h5 className="pb-[15px] pt-5 text-center font-['Inter-Bold',sans-serif] text-[32px] font-semibold max-md:text-lg">
              Frequently Asked Questions <span>(FAQ)</span>
            </h5>

            <div>
              {referralFaqs
                .slice(0, showMoreFaqs ? referralFaqs.length : 5)
                .map((faq, index) => {
                  const isOpen = activeFaq === index;

                  return (
                    <div
                      key={faq.question}
                      className="relative w-full border-b border-[#C8C8C8] pb-5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveFaq(isOpen ? null : index)
                        }
                        aria-expanded={isOpen}
                        className={`relative mt-[3px] flex w-full items-center justify-between gap-5 border-0 px-[15px] py-5 text-left font-bold text-[#2B374B] outline-none transition ${
                          isOpen ? "bg-[#747474]/10 text-black" : "bg-transparent"
                        }`}
                      >
                        <span>{faq.question}</span>

                        <span className="relative mr-1 h-[15px] w-4 shrink-0">
                          <span className="absolute right-0 top-1/2 h-[15px] w-[4px] -translate-y-1/2 rounded-[5px] bg-[#2B374B]" />
                          <span
                            className={`absolute right-0 top-1/2 h-[15px] w-[4px] -translate-y-1/2 rotate-90 rounded-[5px] bg-[#2B374B] transition-all duration-300 ${
                              isOpen
                                ? "rotate-[270deg] border-l-[4px] border-[#EF1284] bg-transparent"
                                : ""
                            }`}
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mb-[30px] border-t-0">
                          <p className="mb-0 px-5 text-sm leading-7 text-[#555]">
                            {faq.answer}
                            {index === 5 && (
                              <>
                                {" "}
                                <a
                                  href="tel:+917676000500"
                                  className="text-[#F2006C]"
                                >
                                  7676 000 500
                                </a>
                              </>
                            )}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>

            <div className="mt-4 flex items-center justify-center pb-4">
              <button
                type="button"
                onClick={() => {
                  setShowMoreFaqs((previous) => !previous);
                  setActiveFaq(null);
                }}
                className="cursor-pointer text-center text-base transition hover:text-red-600"
              >
                {showMoreFaqs ? "View Less" : "View More"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ENQUIRE NOW MODAL ==================== */}
      {activeModal === "enquire" && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-[500px] rounded-[10px] bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative border-b-2 border-[#555] pb-4">
              <h5 className="text-[23px] font-semibold">
                Enquire <span className="text-[#F2006C]">Now</span>
              </h5>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="absolute right-0 top-0 text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <form
              action="/api/Offers/LeadCapture"
              method="post"
              id="popupform"
              name="popupform"
              className="pt-5"
            >
              <div className="mb-4">
                <label htmlFor="first_name" className="mb-2 block text-sm">
                  Name<sup className="text-red-600">*</sup>
                </label>
                <input
                  className={inputClass}
                  type="text"
                  name="first_name"
                  id="first_name"
                  value={enquiryName}
                  onChange={(event) => setEnquiryName(event.target.value)}
                  required
                />
              </div>

              <div className="relative mb-4">
                <label
                  htmlFor="customer_mobile"
                  className="mb-2 block text-sm"
                >
                  Mobile Number<sup className="text-red-600">*</sup>
                </label>
                <span className="absolute left-[10px] top-[42px] z-10 text-sm">
                  +91 |
                </span>
                <input
                  className={`${inputClass} pl-[13%]`}
                  type="tel"
                  name="customer_mobile"
                  id="customer_mobile"
                  pattern="[6789][0-9]{9}"
                  value={enquiryMobile}
                  onChange={(event) => setEnquiryMobile(event.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="customer_email"
                  className="mb-2 block text-sm"
                >
                  E-mail
                </label>
                <input
                  className={inputClass}
                  type="email"
                  name="customer_email"
                  id="customer_email"
                  pattern="[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-zA-Z]{2,4}"
                  value={enquiryEmail}
                  onChange={(event) => setEnquiryEmail(event.target.value)}
                />
              </div>

              <div className="mb-4 mt-4">
                <input
                  className="h-[50px] w-full cursor-pointer rounded-[3px] bg-[#F2006C] text-lg font-medium text-white"
                  type="submit"
                  value="Submit"
                  name="submit"
                />

                <input type="hidden" name="gclid" id="gclid" />
                <input type="hidden" name="utm_source" id="utm_source" />
                <input type="hidden" name="utm_medium" id="utm_medium" />
                <input type="hidden" name="utm_campaign" id="utm_campaign" />
                <input type="hidden" name="utm_content" id="utm_content" />
                <input type="hidden" name="utm_term" id="utm_term" />
                <input type="hidden" name="utm_keyword" id="utm_keyword" />
                <input
                  type="hidden"
                  name="leadSource"
                  id="leadSource"
                  value="Colive BST"
                />
                <input
                  type="hidden"
                  name="LandingPageId"
                  id="LandingPageId"
                  value="64"
                />
                <input
                  type="hidden"
                  name="Mobile_Number_Validated"
                  id="Mobile_Number_Validated"
                  value="false"
                />
                <input
                  type="hidden"
                  name="redirectURL"
                  id="redirectURL"
                  value="/bst/?act=thankyou"
                />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== THANK YOU MODAL ==================== */}
      {activeModal === "success" && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4"
          onClick={closeModal}
        >
          <div
            className="relative mt-[10%] w-full max-w-[500px] rounded-[10px] bg-white p-6 shadow-xl max-md:mt-[30%]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-3 text-2xl text-gray-500"
            >
              ×
            </button>

            <div className="pt-5 text-center">
              <img
                className="mx-auto h-auto max-w-full"
                alt="success"
                src="/images/Refer&Earn/Thankscreen.png"
              />

              <h2 className="py-[10px] text-[30px] font-semibold italic leading-[50px]">
                Thank you for the referral!
              </h2>
            </div>

            <div className="text-center">
              <h6 className="mb-[22px] text-base font-medium leading-[1.5] tracking-[1px] text-[#212529]">
                Your friend is one step closer to their second home!
                <br />
                Our team will be reaching out shortly.
              </h6>

              <h5 className="font-semibold">Referral Id</h5>

              <div className="my-[10px] flex items-center justify-between rounded-[5px] border border-dotted border-[#FF97C5] bg-[#F3117512] p-[10px]">
                <input
                  id="txtReferralCode1"
                  className="w-1/2 bg-transparent font-semibold text-[#F2006C] outline-none"
                  type="text"
                  readOnly
                  value={referralCode}
                />

                <button
                  type="button"
                  onClick={() => copyCode(referralCode)}
                  className="flex cursor-pointer items-center gap-2 text-sm text-[#F31175]"
                >
                  <img
                    src="/images/offers/copy.png"
                    className="h-auto w-5"
                    alt="copy"
                  />
                  Copy code
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TERMS AND CONDITIONS MODAL ==================== */}
      {activeModal === "tnc" && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-[75%] rounded-[10px] bg-white shadow-xl max-md:max-w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <h5 className="text-xl font-semibold">
                Terms and Conditions
              </h5>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="text-2xl text-gray-500"
              >
                ×
              </button>
            </div>

            <div className="p-5">
              <ol className="list-decimal space-y-2 pl-5 text-base leading-[30px] max-md:leading-[22px]">
                <li>
                  Get Rs.303 every month on referring a new customer.
                </li>
                <li>
                  The new customer stays at Colive for 33 months i.e. the
                  standard rental agreement you get a Rs.9,999 discount on
                  your rent.
                </li>
                <li>
                  If you refer 10 customers, you can make Rs.1 lakh in total
                  as a referral bonus.
                </li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default ReferPage;
