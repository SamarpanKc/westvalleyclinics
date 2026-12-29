import cn from "classnames";
import { Droplet, Info, Layers, Search, Shield } from "react-feather";
import { scrollToContact } from "../../../utils/scrollToContact";
import Accordion from "../../../components/ui/Accordion";
import { dermatologyIntro, dermatologyServices, stdCare } from "./servicesContent";

// Icons for groups that don't have clinic photography yet
const placeholderIcons = {
  nail: Layers,
  infection: Shield,
  allergy: Droplet,
  lesion: Search,
};

const quickLinks = [
  ...dermatologyServices.map(({ id, title }) => ({ id, label: title })),
  { id: stdCare.id, label: stdCare.navTitle },
];

const scrollToGroup = (event, id) => {
  const element = document.getElementById(id);
  if (!element) return;
  event.preventDefault();
  element.scrollIntoView({ behavior: "smooth", block: "start" });
};

function ServiceImage({ service, imageRight }) {
  // Same organic corner the CardLeft / CardRight images use, mirrored by side
  const radius = imageRight ? "108px 16px 22px 22px" : "16px 22px 22px 108px";
  const Icon = placeholderIcons[service.icon] || Search;

  return (
    <div
      className="relative w-full h-[240px] sm:h-[300px] lg:h-full lg:min-h-[340px] overflow-hidden border border-[#EAECEF]"
      style={{ borderRadius: radius }}
    >
      {service.image ? (
        <img
          src={service.image}
          alt={service.imageAlt || service.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: service.imagePosition }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#F7F9FC_0%,#DCE8F1_100%)]"
        >
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#527E9F] border border-[#D8E7F1]">
            <Icon size={30} strokeWidth={1.5} />
          </span>
        </div>
      )}
    </div>
  );
}

// Ruled rows: the name first, then a plain-language line under it.
// With two columns, an odd last item takes the full row so no gap is left.
function ConditionList({
  title,
  headingLevel: Heading = "h4",
  items,
  columns = 2,
  className = "",
}) {
  return (
    <div className={className}>
      <Heading className="mb-3 text-[16px] font-semibold leading-snug tracking-[-0.01em] text-[#2D4F6F]">
        {title}
      </Heading>
      <ul
        className={cn(
          "grid grid-cols-1 gap-x-8",
          columns === 2 && "sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2"
        )}
      >
        {items.map(({ name, hint }) => (
          <li key={name} className="border-t border-[#E1E9F0] py-3 tracking-normal">
            <span className="block text-[16px] font-medium leading-snug text-[#0E2236]">
              {name}
            </span>
            {hint && (
              <span className="mt-1 block text-[14px] leading-normal text-[#536273]">
                {hint}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceNote({ children }) {
  return (
    <p className="mt-5 flex gap-2.5 rounded-2xl bg-[#F7F9FC] border border-[#EAECEF] px-4 py-3 text-[13px] leading-relaxed tracking-normal text-[#536273]">
      <Info
        size={16}
        className="mt-0.5 flex-shrink-0 text-[#527E9F]"
        aria-hidden="true"
      />
      <span>{children}</span>
    </p>
  );
}

function ServiceCard({ service, index }) {
  const imageRight = index % 2 === 1;

  return (
    <article
      id={service.id}
      className="scroll-mt-28 p-5 sm:p-8 lg:p-10 bg-white rounded-3xl flex flex-col lg:grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 lg:items-stretch"
    >
      {/* Image: on top for phones and tablets, alternates sides from lg up */}
      <div
        className={
          "lg:col-span-5 " + (imageRight ? "lg:order-2" : "lg:order-1")
        }
      >
        <ServiceImage service={service} imageRight={imageRight} />
      </div>

      <div
        className={
          "lg:col-span-7 flex flex-col justify-center " +
          (imageRight ? "lg:order-1" : "lg:order-2")
        }
      >
        <h3 className="text-[22px] sm:text-[26px] font-semibold leading-snug text-[#0E1A2B] tracking-[-0.02em]">
          {service.title}
        </h3>
        <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.78] tracking-normal text-[#536273]">
          {service.description}
        </p>

        <ConditionList
          title="What we assess and treat"
          items={service.conditions}
          className="mt-6 sm:mt-7"
        />
        {service.procedures && (
          <ConditionList
            title={service.proceduresTitle}
            items={service.procedures}
            className="mt-7"
          />
        )}

        {service.note && <ServiceNote>{service.note}</ServiceNote>}
      </div>
    </article>
  );
}

const names = (list) => list.map((name) => ({ name }));

/** Heading and text on the left, fold-out rows on the right from lg up. */
function SplitPanel({ title, text, children, action }) {
  return (
    <div className="rounded-3xl bg-white p-5 sm:p-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:p-10">
      <div className="lg:col-span-5">
        <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#0E1A2B] sm:text-[26px]">
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-[1.78] tracking-normal text-[#536273] sm:text-[15.5px]">
          {text}
        </p>
        {action}
      </div>
      <div className="mt-6 lg:col-span-7 lg:mt-0">{children}</div>
    </div>
  );
}

function StdBookButton({ id, className = "" }) {
  return (
    <button
      type="button"
      onClick={scrollToContact}
      id={id}
      className={cn(
        "inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#2D4F6F] px-7 py-3 text-[15px] font-medium text-[#2D4F6F] transition-colors duration-200 hover:bg-[#2D4F6F] hover:text-white cursor-pointer",
        className
      )}
    >
      Book a Private Consultation
    </button>
  );
}

function StdCare() {
  return (
    <section
      id={stdCare.id}
      aria-labelledby="std-care-title"
      className="scroll-mt-20 bg-neutral-50 pt-16 sm:pt-20"
    >
      <div className="app-layout flex flex-col gap-6 sm:gap-8">
        {/* Introduction, when to come in, and why early */}
        <div className="rounded-3xl bg-white p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 sm:gap-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:order-2 lg:col-span-5">
              <ServiceImage service={stdCare} imageRight />
            </div>
            <div className="lg:order-1 lg:col-span-7">
              <h2
                id="std-care-title"
                className="font-semibold leading-[1.12] tracking-[-0.03em] text-[#0E1A2B] [text-wrap:balance]"
                style={{ fontSize: "clamp(26px, 3.4vw, 40px)" }}
              >
                {stdCare.title}
              </h2>
              {stdCare.intro.map((text) => (
                <p
                  key={text}
                  className="mt-4 text-[15px] leading-[1.78] tracking-normal text-[#536273] sm:text-[16px]"
                >
                  {text}
                </p>
              ))}
              <StdBookButton id="std-care-book-btn" className="mt-7" />
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10 lg:mt-12 lg:gap-12">
            <ConditionList
              title={stdCare.whenTitle}
              headingLevel="h3"
              items={names(stdCare.when)}
              columns={1}
            />
            <div>
              <ConditionList
                title={stdCare.whyTitle}
                headingLevel="h3"
                items={names(stdCare.why)}
                columns={1}
              />
              <ServiceNote>
                <strong className="font-semibold text-[#0E2236]">Important: </strong>
                {stdCare.note}
              </ServiceNote>
            </div>
          </div>
        </div>

        {/* Conditions, grouped by cause */}
        <div className="rounded-3xl bg-white p-5 sm:p-8 lg:p-10">
          <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#0E1A2B] sm:text-[26px]">
            {stdCare.conditionsTitle}
          </h3>
          <p className="mt-3 max-w-[820px] text-[15px] leading-[1.78] tracking-normal text-[#536273] sm:text-[15.5px]">
            {stdCare.conditionsText}
          </p>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:gap-x-12">
            {stdCare.conditionGroups.map((group) => (
              <ConditionList
                key={group.title}
                title={group.title}
                items={names(group.items)}
                columns={1}
              />
            ))}
          </div>
        </div>

        <SplitPanel title={stdCare.servicesTitle} text={stdCare.servicesText}>
          <Accordion items={stdCare.services} headingLevel="h4" openFirst />
        </SplitPanel>

        <SplitPanel
          title={stdCare.faqTitle}
          text={stdCare.faqText}
          action={<StdBookButton id="std-faq-book-btn" className="mt-6" />}
        >
          <Accordion items={stdCare.faqs} headingLevel="h4" />
        </SplitPanel>
      </div>
    </section>
  );
}

function Services() {
  return (
    <>
      {/* ── Introduction, service areas + quick links ── */}
      <section className="bg-neutral-50 pt-16 sm:pt-20 lg:pt-24" id="dermatology-services">
        <div className="app-layout">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2
                className="font-semibold leading-[1.08] tracking-[-0.04em] text-[#0E1A2B] [text-wrap:balance]"
                style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
              >
                Clinical Dermatology in{" "}
                <span className="text-[#527E9F]">Pokhara, Nepal.</span>
              </h2>
              <p className="mt-5 text-[17px] font-medium leading-[1.6] tracking-normal text-[#0E2236] sm:text-[18px]">
                {dermatologyIntro.lead}
              </p>
            </div>
            <div className="mt-5 lg:col-span-7 lg:mt-1">
              {dermatologyIntro.paragraphs.map((text) => (
                <p
                  key={text}
                  className="mb-4 text-[15px] leading-[1.8] tracking-normal text-[#536273] last:mb-0 sm:text-[16px]"
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-[760px] text-center sm:mt-16 lg:mt-20">
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.035em] text-[#0E1A2B] [text-wrap:balance]"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              Our clinical dermatology{" "}
              <span className="text-[#527E9F]">services.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[600px] text-[15px] leading-7 tracking-normal text-[#536273] sm:text-[16px]">
              {dermatologyIntro.servicesText}
            </p>
          </div>

          <nav
            aria-label="Dermatology service groups"
            className="mx-auto mt-8 flex max-w-[960px] flex-wrap justify-center gap-2"
          >
            {quickLinks.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => scrollToGroup(event, id)}
                className="inline-flex min-h-[44px] items-center px-4 py-2 rounded-full bg-white border border-[#EAECEF] text-[13px] font-medium text-[#0E2236] transition-colors duration-200 hover:border-[#527E9F] hover:text-[#2D4F6F]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ── Service group cards ── */}
      <section className="bg-neutral-50 pt-10">
        <div className="app-layout flex flex-col gap-6 sm:gap-8">
          {dermatologyServices.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      <StdCare />

      {/* ── Consultation call to action ── */}
      <section className="bg-neutral-50 pt-10 pb-4">
        <div className="app-layout">
          {/* Dark panel so the booking action stands out from the white cards */}
          <div className="rounded-3xl bg-[linear-gradient(135deg,#0E2236_0%,#2D4F6F_100%)] px-6 py-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 lg:gap-10">
            <div className="max-w-[640px]">
              <h2
                className="font-semibold leading-[1.18] text-white tracking-[-0.025em] [text-wrap:balance]"
                style={{ fontSize: "clamp(25px, 2.3vw, 30px)", color: "#ffffff" }}
              >
                Skin, hair, nails or&nbsp;STDs.{" "}
                <span className="block">You can talk to us about it.</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] tracking-normal text-white/85">
                These concerns are more common than you may think, and many
                can be treated. Your doctor listens first, examines you in
                private and explains everything clearly, so you leave knowing
                what to do next.
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToContact}
              id="dermatology-consultation-book-btn"
              className="w-full sm:w-auto sm:self-start lg:self-auto flex-shrink-0 inline-flex min-h-[54px] items-center justify-center whitespace-nowrap px-4 sm:px-8 py-3 rounded-full bg-white text-[#0E2236] text-[16px] font-semibold hover:bg-[#EBF3F8] focus-visible:outline-white active:scale-[0.98] transition-[background-color,transform] duration-200 cursor-pointer"
            >
              Book My Private Visit
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
