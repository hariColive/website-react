import type { ComponentType } from "react";

import AwardsAndRecognition from "@/components/staticpages/aboutus/AwardsAndRecognition";
import OurTeam from "@/components/staticpages/aboutus/OurTeam";
import People from "@/components/staticpages/aboutus/People";
import ContactUs from "@/components/staticpages/contactus/ContactUs";
import Community from "@/components/staticpages/ColiveCommunity/Community";
import ReviewsPage from "@/components/staticpages/ColiveCommunity/ReviewsPage";
import MessageToCEOPage from "@/components/staticpages/ColiveCommunity/MessageToCEOPage";
import EscalationPage from "@/components/staticpages/ColiveCommunity/EscalationPage";
import ExperienceManagerPage from "@/components/staticpages/ColiveCommunity/ExperienceManagerPage";
import ClubColiveHubPage from "@/components/staticpages/ColiveCommunity/ClubColivePage";
import CoupleSpecialsPage from "@/components/staticpages/ColiveCommunity/CoupleSpecialsPage";
import VasPage from "@/components/staticpages/ColiveCommunity/VasPage";
import HIPPage from "@/components/staticpages/ColiveCommunity/HIPPage";
import Offers from "@/components/staticpages/offer/Offers";
import BSTPage from "@/components/staticpages/ColiveCommunity/BSTPage";
import EducityPage from "@/components/staticpages/ColiveCommunity/EducityPage";
import TermsPage from "@/components/staticpages/terms/TermsPage";
import PrivacyPage from "@/components/staticpages/Privacy/PrivacyPage";
import FaqPage from "@/components/staticpages/FAQ/FaqPage";
import PressPage from "@/components/staticpages/press/PressPage";
import LaunchPage from "@/components/staticpages/newlaunch/LaunchPage";
import HandbookPage from "@/components/staticpages/handbook/HandbookPage";
import SocialMediaPage from "@/components/staticpages/social/SocialMediaPage";
import PromisesPage from "@/components/staticpages/promises/PromisesPage";
import StylePage from "@/components/staticpages/promises/StylePage";
import SafetyPage from "@/components/staticpages/promises/SafetyPage";
import ServisePage from "@/components/staticpages/promises/ServisePage";
import SavingsPage from "@/components/staticpages/promises/SavingsPage";
import SmartPage from "@/components/staticpages/promises/SmartPage";
import SocialPage from "@/components/staticpages/promises/SocialPage";
import ReelsPage from "@/components/staticpages/reels/ReelsPage";
import CsuitePage from "@/components/staticpages/csuite/CsuitePage";
import ReferPage from "@/components/staticpages/refer/ReferPage";

const staticPageConfig: Record<string, ComponentType> = {
  contactus: ContactUs,
  "contact-us": ContactUs,
  "aboutus/our-team": OurTeam,
  "aboutus/awards-and-recognition": AwardsAndRecognition,
  "aboutus/people": People,
  community: Community,
  reviews: ReviewsPage,
  ceo:MessageToCEOPage,
  escalation:EscalationPage,
  experience:ExperienceManagerPage,
  club:ClubColiveHubPage,
  "cuddle/packages":CoupleSpecialsPage,
  vas:VasPage,
  hip:HIPPage,
  educity:EducityPage,
  bst:BSTPage,
  "terms-and-conditions":TermsPage,
  privacypolicy:PrivacyPage,
  faq:FaqPage,
  "news-and-press-releases":PressPage,
  offers:Offers,
  newlaunch:LaunchPage,
  handbook:HandbookPage,
  socialmedia:SocialMediaPage,
  promises:PromisesPage,
  "promises/style":StylePage,
  "promises/safety":SafetyPage,
  "promises/service":ServisePage,
  "promises/savings":SavingsPage,
  "promises/smart":SmartPage,
  "promises/social":SocialPage,
  reels:ReelsPage,
  csuites:CsuitePage,
  "refer-and-earn":ReferPage,
};

export default staticPageConfig;