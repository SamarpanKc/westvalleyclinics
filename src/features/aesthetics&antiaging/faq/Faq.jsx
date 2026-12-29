import Accordion from "../../../components/ui/Accordion";
import { aestheticsFaqs } from "../services/servicesContent";

function Faq() {
  return (
    <section id="aesthetics-faq" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto max-w-[1240px] lg:grid lg:grid-cols-12 lg:gap-12">
          <h2
            className="font-semibold leading-[1.1] tracking-[-0.035em] text-[#0E1A2B] lg:col-span-4"
            style={{ fontSize: "clamp(26px, 3vw, 40px)" }}
          >
            Frequently asked <span className="text-[#527E9F]">questions.</span>
          </h2>
          <div className="mt-7 lg:col-span-8 lg:mt-0">
            <Accordion items={aestheticsFaqs} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
