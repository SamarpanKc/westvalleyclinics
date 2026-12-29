import Image from "next/image";
import { scrollToContact } from "../../../utils/scrollToContact";

function Banner() {
  return (
    <section className="relative w-full bg-[#EEF4FB] overflow-hidden">
      {/* ── Background gradient ── */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <Image
          src="/images/hairTransplant/clean_blue_gradient_background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* ── Bottom fade blending into next section ── */}
      <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 lg:h-28 bg-gradient-to-t from-white/70 to-transparent pointer-events-none z-20" />

      {/* Text above the photo up to lg, then side by side */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1600px] flex-col items-center px-6 pb-6 pt-12 text-center sm:px-10 sm:pt-14 md:px-16 md:pt-16 lg:min-h-[calc(100vh-88px)] lg:flex-row lg:justify-between lg:px-10 lg:py-10 lg:text-left xl:px-16 2xl:px-20">
        <div className="max-w-[620px] lg:flex-1 xl:max-w-[680px] 2xl:max-w-[720px]">
          <h1
            className="font-semibold text-[#0E1A2B] leading-[1.1] tracking-[-0.03em]"
            style={{ fontSize: "clamp(32px, 4.4vw, 64px)" }}
          >
            <span className="block [text-wrap:balance]">
              Skin concerns or&nbsp;STDs?
            </span>{" "}
            <span className="block [text-wrap:balance]">
              Get checked in&nbsp;private.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-[1.7] tracking-normal text-[#536273] sm:text-[17px] lg:mx-0">
            Our Clinical Dermatology &amp; STDs team in Pokhara listens,
            examines the problem and plans the right treatment with you.
          </p>

          <button
            type="button"
            onClick={scrollToContact}
            id="skin-banner-book-appointment-btn"
            className="mt-8 inline-flex min-h-[48px] items-center justify-center px-8 py-3 rounded-full bg-[linear-gradient(135deg,#2D4F6F_0%,#4F7A9E_100%)] text-white text-[15px] font-medium tracking-normal hover:brightness-95 active:scale-[0.98] transition-[filter,transform] duration-200 cursor-pointer"
          >
            Book a Private Consultation
          </button>
        </div>

        {/* Same corner shape as the service photos further down the page */}
        <Image
          src="/images/skin&aethetics/skinInfections.webp"
          alt="Doctor examining a patient's skin under a magnifier lamp"
          width={1400}
          height={981}
          priority
          sizes="(min-width: 1024px) 42vw, (min-width: 640px) 560px, 100vw"
          className="mb-8 mt-9 aspect-[7/5] h-auto w-full max-w-[560px] select-none object-cover pointer-events-none lg:mb-0 lg:ml-10 lg:mt-0 lg:aspect-[6/5] lg:w-[42%] lg:max-w-[660px] lg:flex-shrink-0 xl:ml-14"
          style={{ borderRadius: "clamp(64px, 8vw, 108px) 16px 22px 22px", objectPosition: "60% center" }}
        />
      </div>
    </section>
  );
}

export default Banner;
