
import React from "react";

interface SitemapLink {
  label: string;
  href: string;
}

interface SitemapGroup {
  title: string;
  href: string;
  links: SitemapLink[];
}

const bangaloreGroups: SitemapGroup[] = [
  {
    title: "PG in Whitefield",
    href: "/Bangalore/PG-in-Whitefield/",
    links: [
      { label: "PG in AECS Layout", href: "/bangalore/whitefield/pg-in-aecs-layout/" },
      { label: "PG in Kundalahalli", href: "/bangalore/whitefield/pg-in-kundalahalli/" },
      { label: "PG in Varthur", href: "/bangalore/whitefield/pg-in-varthur/" },
      { label: "PG in Hope Farm", href: "/bangalore/whitefield/pg-in-hope-farm/" },
      { label: "PG in ITPL", href: "/bangalore/whitefield/pg-in-itpl/" },
      { label: "PG in Brookefield", href: "/bangalore/whitefield/pg-in-brookfield/" },
      { label: "PG in Shantiniketan", href: "/bangalore/whitefield/pg-in-shantiniketan/" },
      { label: "PG in Hoodi", href: "/bangalore/whitefield/pg-in-hoodi/" },
    ],
  },
  {
    title: "PG in Marathahalli",
    href: "/bangalore/pg-in-marathahalli/",
    links: [
      { label: "PG in Munnekolala", href: "/bangalore/marathahalli/pg-in-munnekolala/" },
      { label: "PG in Doddannekundi", href: "/bangalore/marathahalli/pg-in-doddanekundi/" },
      { label: "PG in Mahadevapura", href: "/bangalore/marathahalli/pg-in-mahadevapura/" },
      { label: "PG in KR Puram", href: "/bangalore/marathahalli/pg-in-kr-puram/" },
      { label: "PG in Kadubeesanahalli", href: "/bangalore/marathahalli/pg-in-kadubeesanahalli/" },
      { label: "PG in Thippasandra", href: "/bangalore/marathahalli/pg-in-thippasandra/" },
      { label: "PG in Murugeshpalya", href: "/bangalore/marathahalli/pg-in-murugeshpalya/" },
      { label: "PG in HAL Road", href: "/bangalore/marathahalli/pg-in-hal-road/" },
      { label: "PG in Bagmane Tech Park", href: "/bangalore/marathahalli/pg-in-bagmane-tech-park/" },
    ],
  },
  {
    title: "PG in Silk Board",
    href: "/bangalore/pg-in-silk-board/",
    links: [
      { label: "PG in Electronic City", href: "/bangalore/silk-board/pg-in-electronic-city/" },
      { label: "PG in Bommanahalli", href: "/bangalore/silk-board/pg-in-bommanahalli/" },
      { label: "PG in Tavarekere", href: "/bangalore/silk-board/pg-in-tavarekere/" },
      { label: "PG in Axa Building", href: "/bangalore/silk-board/pg-in-axa-building/" },
      { label: "PG in Kudlu Gate", href: "/bangalore/silk-board/pg-in-kudlu-gate/" },
      { label: "PG in Bommasandra", href: "/bangalore/silk-board/pg-in-bommasandra/" },
      { label: "PG in Madiwala", href: "/bangalore/silk-board/pg-in-madiwala/" },
    ],
  },
  {
    title: "PG in North",
    href: "/bangalore/pg-in-north/",
    links: [
      { label: "PG in Nagawara", href: "/bangalore/north/pg-in-nagawara/" },
      { label: "PG in Hebbal", href: "/bangalore/north/pg-in-hebbal/" },
      { label: "PG in Hennur Road", href: "/bangalore/north/pg-in-hennur-road/" },
      { label: "PG in HBR layout", href: "/bangalore/north/pg-in-hbr-layout/" },
      { label: "PG in Banaswadi", href: "/bangalore/north/pg-in-banaswadi/" },
      { label: "PG in Manyata Tech Park", href: "/bangalore/north/pg-in-manyata-tech-park/" },
      { label: "PG in Thanisandra", href: "/bangalore/north/pg-in-thanisandra/" },
    ],
  },
  {
    title: "PG in Central",
    href: "/bangalore/pg-in-central/",
    links: [
      { label: "PG in Koramangala", href: "/bangalore/central/pg-in-koramangala/" },
      { label: "PG in Domlur", href: "/bangalore/central/pg-in-domlur/" },
      { label: "PG in Indiranagar", href: "/bangalore/central/pg-in-indiranagar/" },
      { label: "PG in MG Road", href: "/bangalore/central/pg-in-mg-road/" },
      { label: "PG in Ejipura", href: "/bangalore/central/pg-in-ejipura/" },
      { label: "PG in Vivek Nagar", href: "/bangalore/central/pg-in-vivek-nagar/" },
      { label: "PG in Richmond Town", href: "/bangalore/central/pg-in-richmond-town/" },
    ],
  },
  {
    title: "PG in South",
    href: "/bangalore/pg-in-south/",
    links: [
      { label: "PG in Dairy Circle", href: "/bangalore/south/pg-in-dairy-circle/" },
      { label: "PG in Bannerghatta road", href: "/bangalore/south/pg-in-bannerghatta-road/" },
      { label: "PG in Jayanagar", href: "/bangalore/south/pg-in-jaya-nagar/" },
      { label: "PG in J P Nagar", href: "/bangalore/south/pg-in-j-p-nagar/" },
      { label: "PG in Wilson Garden", href: "/bangalore/south/pg-in-wilson-garden/" },
      { label: "PG in Lal bagh", href: "/bangalore/south/pg-in-lal-bagh/" },
      { label: "PG in Christ college", href: "/bangalore/south/pg-in-christ-college/" },
      { label: "PG in Jain College", href: "/bangalore/south/pg-in-jain-college/" },
      { label: "PG in Mysore Road", href: "/bangalore/south/pg-in-mysore-road/" },
    ],
  },
  {
    title: "PG in Sarjapur",
    href: "/bangalore/pg-in-sarjapur/",
    links: [
      { label: "PG in Bellandur", href: "/bangalore/sarjapur/pg-in-bellandur/" },
      { label: "PG in HSR Layout", href: "/bangalore/sarjapur/pg-in-hsr-layout/" },
      { label: "PG in Wipro", href: "/bangalore/sarjapur/pg-in-wipro/" },
      { label: "PG in Ecospace", href: "/bangalore/sarjapur/pg-in-ecospace/" },
      { label: "PG in Green Glen layout", href: "/bangalore/sarjapur/pg-in-green-glen-layout/" },
      { label: "PG in Central Mall", href: "/bangalore/sarjapur/pg-in-central-mall/" },
    ],
  },
];

const hyderabadGroups: SitemapGroup[] = [
  {
    title: "PG in Gachibowli",
    href: "/hyderabad/pg-in-gachibowli/",
    links: [
      { label: "PG in Gowlidoddi", href: "/hyderabad/gachibowli/pg-in-gowlidoddi/" },
      { label: "PG in Wipro Circle", href: "/hyderabad/gachibowli/pg-in-wipro-circle/" },
      { label: "PG in Financial District", href: "/hyderabad/gachibowli/pg-in-financial-district/" },
    ],
  },
];

const puneGroups: SitemapGroup[] = [
  {
    title: "PG in Hinjewadi",
    href: "/pune/pg-in-hinjewadi/",
    links: [
      { label: "PG in Tathawade", href: "/pune/pg-in-tathawade/" },
      { label: "PG in Wakad", href: "/pune/pg-in-wakad/" },
      { label: "PG in Pimpri Chinchwad", href: "/pune/pg-in-pimpri-chinchwad/" },
    ],
  },
];

interface CitySectionProps {
  id: string;
  title: string;
  href: string;
  groups: SitemapGroup[];
  isBangalore?: boolean;
}

const CitySection: React.FC<CitySectionProps> = ({
  id,
  title,
  href,
  groups,
  isBangalore = false,
}) => {
  return (
    <div
      id={id}
      className={
        isBangalore
          ? "CityContainer city-div w-full min-w-0"
          : "CityContainer city-div w-full min-w-0 lg:w-[25%]"
      }
    >
      <span className="mb-[18px] block text-[24px] font-bold leading-[1.3] text-[#171412] sm:mb-5 sm:text-[27px]">
        <a
          href={href}
          className="font-head text-[#171412] no-underline transition-colors duration-150 hover:text-[#5b6472]"
        >
          {title}
        </a>
      </span>

      <div
        className={
          isBangalore
            ? "grid grid-cols-2 gap-x-4 gap-y-7 min-[576px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:gap-x-6 lg:gap-y-9"
            : "grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-1 lg:gap-x-6 lg:gap-y-9"
        }
      >
        {groups.map((group) => (
          <div key={group.href} className="cityWrapper min-w-0">
            <span className="mb-3 block text-[14px] font-semibold leading-[1.4] text-[#171412] sm:text-[15px]">
              <a
                href={group.href}
                className="font-head text-[#171412] no-underline transition-colors duration-150 hover:text-[#5b6472]"
              >
                {group.title}
              </a>
            </span>

            <ul className="m-0 flex list-none flex-col gap-[5px] p-0">
              {group.links.map((link) => (
                <li key={link.href} className="m-0 p-0 leading-[1.35]">
                  <a
                    href={link.href}
                    className="inline-block text-[13px] font-normal leading-[1.35] text-[#5b6472] no-underline transition-colors duration-150 hover:text-[#171412] hover:underline sm:text-[13.5px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

const SitemapPage: React.FC = () => {
  return (
    <section className="Span_location mt-[5%] bg-[#FAF6F1] px-4 py-10 sm:px-6 sm:py-16 md:px-8 md:py-[72px] lg:px-12 lg:py-20">
      <div className="SpanLoc_Containerfluid mx-auto w-full max-w-[1280px]">
        <div className="flex flex-col gap-y-14 lg:flex-row lg:flex-wrap lg:items-start lg:gap-x-10 lg:gap-y-14">
          {/* Bangalore */}
          <CitySection
            id="Bangalore"
            title="PG in Bangalore"
            href="/pg-in-bangalore/"
            groups={bangaloreGroups}
            isBangalore
          />

          {/* Hyderabad */}
          <div className="min-w-0 w-full lg:w-[25%] lg:flex-[0_1_25%]">
            <CitySection
              id="Hyderabad"
              title="PG in Hyderabad"
              href="/pg-in-hyderabad/"
              groups={hyderabadGroups}
            />
          </div>

          {/* Pune */}
          <div className="min-w-0 w-full lg:w-[30%] lg:flex-[0_1_30%]">
            <CitySection
              id="Pune"
              title="PG in Pune"
              href="/pg-in-pune/"
              groups={puneGroups}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SitemapPage;
