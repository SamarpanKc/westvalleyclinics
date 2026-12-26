// img is on the right side of the card
// Pass `images` (2 or more paths) instead of `img` to show a slow photo
// slideshow in the same frame.
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

function CardRight({
  img = "",
  images = [],
  title = "",
  tag = "",
  description = "",
  descriptionTwo = "",
  descriptionThree = "",
  descriptionFour = "",
  options = [],
  optionsTitle = "Treatment Options:",
}) {
  return (
    <div className="app-layout pt-10 bg-neutral-50">
      <div className="p-5 sm:p-8 lg:p-10 flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-10 lg:gap-12 items-center bg-white rounded-3xl">
        <div>
          <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#0E1A2B] tracking-[-0.02em]">
            {title}
          </h3>
          <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#536273]">
            {description}
          </p>
          {descriptionTwo && (
            <p className="mt-2 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#536273]">
              {descriptionTwo}
            </p>
          )}
          {descriptionThree && (
            <p className="mt-2 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#536273]">
              {descriptionThree}
            </p>
          )}
          {descriptionFour && (
            <p className="mt-2 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#536273]">
              {descriptionFour}
            </p>
          )}

          {options && options.length > 0 && (
            <div className="mt-5">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#8A9BA8] mb-2.5">
                {optionsTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {options.map((opt) => (
                  <span
                    key={opt}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7F9FC] border border-[#EAECEF] text-[12.5px] font-medium text-[#0E2236]"
                  >
                    {opt}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Image — on mobile: order-first so it appears above text; md+: right column via grid */}
        <div className="order-first md:order-none mt-0 mb-6 md:mb-0 flex justify-center md:mt-0 md:ml-auto items-center w-full">
          <div
            className="relative border border-[#EAECEF] w-full max-w-[500px] h-[280px] sm:h-[340px] lg:h-[360px]"
            style={{
              borderRadius: "108px 16px 22px 22px",
              overflow: "hidden",
            }}
          >
            <CardImages img={img} images={images} title={title} />
            {tag && (
              <div className="absolute top-0 right-0 z-10">
                <span className="inline-flex items-center bg-[#527E9F] px-3.5 py-1 text-[12px] font-semibold tracking-wide text-[#ffffff] rounded-bl-2xl">
                  {tag}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CardImages({ img, images, title }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const photos = images && images.length ? images : [img];

  // Single photo, or first paint before the slideshow mounts
  if (photos.length < 2 || !isMounted) {
    return (
      <img src={photos[0]} alt={title} className="w-full h-full object-cover" />
    );
  }

  return (
    <Swiper
      modules={[Autoplay, EffectFade, Pagination]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={{ clickable: true }}
      loop
      speed={700}
      className="card-photo-swiper h-full w-full"
    >
      {photos.map((src, i) => (
        <SwiperSlide key={src}>
          <img
            src={src}
            alt={`${title} photo ${i + 1} of ${photos.length}`}
            loading={i === 0 ? "eager" : "lazy"}
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default CardRight;
