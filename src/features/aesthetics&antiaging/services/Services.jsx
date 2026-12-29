import cn from "classnames";
import { ChevronDown, Info } from "react-feather";
import { scrollToContact } from "../../../utils/scrollToContact";
import { concerns, injectables, technologies, technologyIntro } from "./servicesContent";

// Concern, description and options line up as columns from lg up
const concernGrid = "lg:grid lg:grid-cols-12 lg:gap-x-10";

/** One full-width row per concern, so patients can scan all of them at once. */
function ConcernRow({ item }) {
  return (
    <li
      id={`concern-${item.id}`}
      className={`scroll-mt-28 border-t border-white/15 py-7 lg:items-start lg:py-8 ${concernGrid}`}
    >
      <h3
        className="font-semibold leading-[1.2] tracking-[-0.02em] lg:col-span-4"
        style={{ fontSize: "clamp(22px, 2vw, 27px)", color: "#ffffff" }}
      >
        {item.concern}
      </h3>

      <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.7] tracking-normal text-[#D3DFEA] sm:text-[16px] lg:col-span-4 lg:mt-0.5">
        {item.description}
      </p>

      <div className="mt-4 lg:col-span-4 lg:mt-0">
        <h4 className="mb-2.5 text-[14px] font-medium tracking-normal lg:sr-only" style={{ color: "#ABC1D8" }}>
          Treatment options
        </h4>
        {item.optionsLead && (
          <p className="mb-2.5 text-[15px] leading-[1.5] tracking-normal text-[#D3DFEA]">
            {item.optionsLead}
          </p>
        )}
        <ul className="flex flex-wrap gap-2">
          {item.options.map((option) => (
            <li
              key={option}
              className="rounded-control bg-white/10 px-3 py-1.5 text-[14px] font-medium leading-[1.4] text-white"
            >
              {option}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function DotList({ items, className = "" }) {
  return (
    <ul className={cn("grid gap-y-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-[1.55] tracking-normal text-[#0E2236]">
          <span
            aria-hidden="true"
            className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#527E9F]"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Photo, name and what it treats. The longer explanation folds out below. */
function TechnologyCard({ technology, className }) {
  return (
    <li
      id={technology.id}
      className={cn("flex scroll-mt-28 flex-col rounded-3xl bg-white p-4 sm:p-5", className)}
    >
      <div
        className="h-[240px] flex-shrink-0 overflow-hidden border border-[#EAECEF] sm:h-[230px] lg:h-[260px]"
        style={{ borderRadius: "16px 16px 16px 72px" }}
      >
        <img
          src={technology.image}
          alt={technology.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition: technology.imagePosition }}
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5 sm:px-2">
        <h3 className="text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#0E1A2B] sm:text-[22px]">
          {technology.name}
          <span className="block text-[16px] font-medium tracking-[-0.01em] text-[#2D6A94]">
            {technology.type}
          </span>
        </h3>
        <p className="mt-2 text-[15px] leading-[1.6] tracking-normal text-[#536273]">
          {technology.tagline}
        </p>
        <DotList items={technology.treatments} className="mb-5 mt-4" />

        <details className="group mt-auto border-t border-[#E1E9F0]">
          <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[15px] font-semibold leading-snug tracking-normal text-[#2D4F6F] [&::-webkit-details-marker]:hidden">
            How it works and who it suits
            <ChevronDown
              size={18}
              aria-hidden="true"
              className="flex-shrink-0 text-[#527E9F] transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="pb-3 text-[15px] leading-[1.7] tracking-normal text-[#536273]">
            <p>{technology.about}</p>
            <p className="mt-3">
              <strong className="font-semibold text-[#0E2236]">
                Suitability and expectations:{" "}
              </strong>
              {technology.suitability}
            </p>
          </div>
        </details>
      </div>
    </li>
  );
}

function Injectables() {
  return (
    <div
      id="injectable-treatments"
      className="mt-5 scroll-mt-28 rounded-3xl bg-white p-4 sm:p-5 lg:mt-6 lg:grid lg:grid-cols-12 lg:gap-12 lg:p-8"
    >
      <div className="lg:col-span-5">
        <div
          className="h-[240px] overflow-hidden border border-[#EAECEF] sm:h-[300px]"
          style={{ borderRadius: "16px 16px 16px 72px" }}
        >
          <img
            src={injectables.image}
            alt={injectables.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ objectPosition: injectables.imagePosition }}
          />
        </div>
        <div className="px-1 pt-5 sm:px-2">
          <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#0E1A2B] sm:text-[26px]">
            {injectables.title}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.75] tracking-normal text-[#536273] sm:text-[16px]">
            {injectables.text}
          </p>
          <p className="mt-5 flex gap-2.5 rounded-2xl border border-[#EAECEF] bg-[#F7F9FC] px-4 py-3 text-[14px] leading-relaxed tracking-normal text-[#536273]">
            <Info size={16} aria-hidden="true" className="mt-1 flex-shrink-0 text-[#527E9F]" />
            <span>{injectables.note}</span>
          </p>
        </div>
      </div>

      <div className="mt-7 gap-x-10 px-1 sm:columns-2 sm:px-2 lg:col-span-7 lg:mt-1">
        {injectables.groups.map((group) => (
          <div key={group.name} className="mb-7 break-inside-avoid border-t border-[#E1E9F0] pt-4">
            <h4 className="mb-3 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-[#0E2236]">
              {group.name}
            </h4>
            <DotList items={group.uses} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <>
      {/* ── Explore by Concern ──
          Navy because it is the main section of the page: patients arrive
          with a concern, not with the name of a machine. */}
      <section
        id="concerns"
        className="bg-[linear-gradient(160deg,#0E2236_0%,#1D3A55_100%)] py-16 sm:py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="max-w-[860px]">
                <h2
                  className="font-semibold leading-[1.05] tracking-[-0.04em]"
                  style={{ fontSize: "clamp(34px, 5vw, 64px)", color: "#ffffff" }}
                >
                  Explore Treatments by{" "}
                  <span className="text-brand-mist">Concern.</span>
                </h2>
                <p className="mt-5 max-w-[720px] text-[16px] leading-[1.7] tracking-normal text-[#D3DFEA] sm:text-[17px]">
                  Different skin and facial concerns require different treatment approaches. Our aesthetic services are organised around the concerns patients commonly want to address.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToContact}
                id="aesthetics-concerns-top-book-btn"
                className="inline-flex min-h-[52px] flex-shrink-0 items-center justify-center self-start whitespace-nowrap rounded-full bg-white px-8 py-3 text-[16px] font-semibold text-[#0E2236] transition-[background-color,transform] duration-200 hover:bg-[#EBF3F8] focus-visible:outline-white active:scale-[0.98] cursor-pointer lg:self-auto"
              >
                Book a Consultation
              </button>
            </div>

            {/* Column labels, desktop only; each row carries its own label for
                screen readers and smaller screens */}
            <div
              aria-hidden="true"
              className={`mt-14 hidden pb-4 text-[14px] font-medium text-brand-mist ${concernGrid}`}
            >
              <span className="col-span-4">Concern</span>
              <span className="col-span-4">About the concern</span>
              <span className="col-span-4">Treatment options</span>
            </div>

            <ul className="mt-10 border-b border-white/15 lg:mt-0">
              {concerns.map((item) => (
                <ConcernRow key={item.id} item={item} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Technology ── */}
      <section className="bg-neutral-50 pb-6 pt-16 sm:pt-20 lg:pt-24" id="technology">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="mx-auto max-w-[1240px]">
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.04em] text-[#0E1A2B]"
              style={{ fontSize: "clamp(26px, 3vw, 40px)" }}
            >
              Advanced Aesthetic Technology at{" "}
              <span className="text-[#527E9F]">West Valley.</span>
            </h2>
            <p className="mt-4 max-w-[820px] text-[15px] leading-[1.75] tracking-normal text-[#536273] sm:text-[16px]">
              {technologyIntro}
            </p>

            <ul className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
              {/* Five cards: two wide, then three, so no row is left short */}
              {technologies.map((technology, index) => (
                <TechnologyCard
                  key={technology.id}
                  technology={technology}
                  className={cn(
                    index < 2 ? "lg:col-span-3" : "lg:col-span-2",
                    index === technologies.length - 1 && "sm:col-span-2"
                  )}
                />
              ))}
            </ul>

            <Injectables />

            {/* Consultation callout */}
            <div className="mt-6 flex flex-col gap-6 rounded-3xl bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10">
              <div className="max-w-[720px]">
                <p className="text-[20px] font-semibold leading-snug tracking-[-0.02em] text-[#0E2236] sm:text-[22px]">
                  Start with an expert assessment.
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] tracking-normal text-[#536273]">
                  Whether you are considering skin tightening, laser resurfacing, pigmentation treatment, acne scar management or facial rejuvenation, our team can help you understand your options and discuss a treatment plan based on your skin, facial features and individual goals.
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] tracking-normal text-[#536273]">
                  Every treatment begins with a professional assessment, a discussion of suitable options and a clear explanation of expected outcomes, limitations and potential risks.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToContact}
                id="aesthetics-concerns-book-btn"
                className="inline-flex min-h-[48px] flex-shrink-0 items-center justify-center self-start whitespace-nowrap rounded-full bg-[linear-gradient(135deg,#2D4F6F_0%,#4F7A9E_100%)] px-8 py-3 text-[15px] font-medium text-white transition-[filter,transform] duration-200 hover:brightness-95 active:scale-[0.98] cursor-pointer lg:self-auto"
              >
                Book a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
