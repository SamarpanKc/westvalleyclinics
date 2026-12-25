import { Droplet, Info, Layers, Search, Shield } from "react-feather";
import { scrollToContact } from "../../../utils/scrollToContact";
import { dermatologyServices } from "./servicesContent";

// Icons for groups that don't have clinic photography yet
const placeholderIcons = {
  nail: Layers,
  infection: Shield,
  allergy: Droplet,
  lesion: Search,
};

const scrollToGroup = (event, id) => {
  const element = document.getElementById(id);
  if (!element) return;
  event.preventDefault();
  element.scrollIntoView({ behavior: "smooth", block: "start" });
};

function ServiceImage({ service, number, imageRight }) {
  // Same organic corner the CardLeft / CardRight images use, mirrored by side
  const radius = imageRight ? "108px 16px 22px 22px" : "16px 22px 22px 108px";
  const Icon = placeholderIcons[service.icon] || Search;

  return (
    <div
      className="relative w-full h-[240px] sm:h-[300px] md:h-full md:min-h-[340px] overflow-hidden border border-[#EAECEF]"
      style={{ borderRadius: radius }}
    >
      {service.image ? (
        <img
          src={service.image}
          alt={service.imageAlt || service.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#F7F9FC_0%,#DCE8F1_100%)]"
        >
          <span className="absolute bottom-3 right-5 text-[96px] sm:text-[120px] font-semibold leading-none tracking-[-0.04em] text-[#527E9F]/10 select-none">
            {number}
          </span>
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#527E9F] border border-[#D8E7F1]">
            <Icon size={30} strokeWidth={1.5} />
          </span>
        </div>
      )}
    </div>
  );
}

function ServiceCard({ service, index }) {
  const number = String(index + 1).padStart(2, "0");
  const imageRight = index % 2 === 1;

  return (
    <article
      id={service.id}
      className="scroll-mt-28 p-5 sm:p-8 lg:p-10 bg-white rounded-3xl flex flex-col md:grid md:grid-cols-12 gap-6 md:gap-10 lg:gap-12 md:items-stretch"
    >
      {/* Image: always first on mobile, alternates sides from md up */}
      <div
        className={
          "md:col-span-5 " + (imageRight ? "md:order-2" : "md:order-1")
        }
      >
        <ServiceImage service={service} number={number} imageRight={imageRight} />
      </div>

      <div
        className={
          "md:col-span-7 flex flex-col justify-center " +
          (imageRight ? "md:order-1" : "md:order-2")
        }
      >
        <span className="flex items-center justify-center h-7 w-7 rounded-full bg-[#EBF3F8] text-[11px] font-bold text-[#2D4F6F] tracking-wider">
          {number}
        </span>

        <h3 className="mt-4 text-[22px] sm:text-[26px] font-semibold leading-snug text-[#0E1A2B] tracking-[-0.02em]">
          {service.title}
        </h3>
        <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#536273]">
          {service.description}
        </p>

        <div className="mt-6 pt-5 border-t border-[#EDF2F7]">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#8A9BA8] mb-3">
            What we assess and treat
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
            {service.conditions.map((condition) => (
              <li key={condition.name} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#527E9F]"
                />
                <span className="text-[14.5px] leading-[1.6] text-[#0E2236]">
                  {condition.name}
                  {condition.types && (
                    <span className="block text-[13px] text-[#536273]">
                      {condition.types.join(" · ")}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {service.note && (
          <p className="mt-5 flex gap-2.5 rounded-2xl bg-[#F7F9FC] border border-[#EAECEF] px-4 py-3 text-[13px] leading-relaxed text-[#536273]">
            <Info
              size={16}
              className="mt-0.5 flex-shrink-0 text-[#527E9F]"
              aria-hidden="true"
            />
            <span>{service.note}</span>
          </p>
        )}
      </div>
    </article>
  );
}

function Services() {
  return (
    <>
      {/* ── Section heading + quick links ── */}
      <section className="bg-neutral-50 pt-16 sm:pt-20 lg:pt-24" id="dermatology-services">
        <div className="app-layout">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="text-[13px] font-semibold uppercase tracking-wider text-[#527E9F]">
              Clinical Dermatology
            </span>
            <h2
              className="mt-3 font-semibold leading-[1.08] tracking-[-0.04em] text-[#0E1A2B]"
              style={{ fontSize: "clamp(28px, 4vw, 48px)" }}
            >
              Dermatology <span className="text-[#527E9F]">Services.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[680px] text-[15px] leading-7 text-[#536273] sm:text-[16px]">
              At West Valley Hair &amp; Skin Clinic, our Clinical Dermatology
              service focuses on the assessment, diagnosis and treatment of
              skin, hair and nail conditions. Our dermatology team provides
              individualised care for common skin concerns, chronic
              inflammatory disorders, infections, pigmentation changes, hair
              loss and nail diseases. Diagnostic investigations and procedures
              are recommended according to each patient&apos;s clinical needs.
            </p>
          </div>

          <nav
            aria-label="Dermatology service groups"
            className="mx-auto mt-8 flex max-w-[960px] flex-wrap justify-center gap-2"
          >
            {dermatologyServices.map((service, i) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                onClick={(event) => scrollToGroup(event, service.id)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#EAECEF] text-[13px] font-medium text-[#0E2236] transition-colors duration-200 hover:border-[#527E9F] hover:text-[#2D4F6F]"
              >
                <span className="text-[11px] font-bold text-[#527E9F]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {service.title}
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

      {/* ── Consultation call to action ── */}
      <section className="bg-neutral-50 pt-10 pb-4">
        <div className="app-layout">
          <div className="rounded-3xl bg-white p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-[640px]">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-[#527E9F] mb-2.5">
                Dermatology Consultation
              </p>
              <h3 className="text-[22px] sm:text-[26px] font-semibold leading-snug text-[#0E1A2B] tracking-[-0.02em]">
                Concerned about your skin, hair or nails?
              </h3>
              <p className="mt-3 text-[15px] leading-[1.78] text-[#536273]">
                Book a dermatology consultation at West Valley Hair &amp; Skin
                Clinic for professional assessment and an appropriate treatment
                plan.
              </p>
            </div>
            <button
              onClick={scrollToContact}
              id="dermatology-consultation-book-btn"
              className="self-start md:self-auto flex-shrink-0 inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[linear-gradient(135deg,#2D4F6F_0%,#6A97BC_100%)] text-white text-[15px] font-medium shadow-md hover:brightness-105 hover:shadow-lg active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
