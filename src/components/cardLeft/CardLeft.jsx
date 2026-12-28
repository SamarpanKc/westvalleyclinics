// img is on the left side of the card

function CardLeft({
  img = "",
  imgAlt = "",
  imgPosition = "center", // which part of the photo stays in view when it is cropped
  title = "",
  tag = "",
  description = "",
  options = [],
  optionsTitle = "Treatment Options:",
}) {
  return (
    <div className="app-layout pt-10 bg-neutral-50">
      <div className="p-5 sm:p-8 lg:p-10 md:grid md:grid-cols-2 gap-6 md:gap-10 lg:gap-12 items-center bg-white rounded-3xl">
        <div className="flex justify-center md:block">
          <div
            className="relative w-full max-w-[500px] h-[280px] sm:h-[340px] lg:h-[360px]"
            style={{
              borderRadius: "16px 22px 22px 108px",
              overflow: "hidden",
            }}
          >
            <img
              src={img}
              alt={imgAlt || title}
              className="w-full h-full object-cover"
              style={{ objectPosition: imgPosition }}
            />
            {tag && (
              <div className="absolute top-0 right-0 z-10">
                <span className="inline-flex items-center bg-[#527E9F] px-3.5 py-1 text-[12px] font-semibold tracking-wide text-[#ffffff] rounded-bl-2xl">
                  {tag}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 md:mt-0">
          <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#0E1A2B] tracking-[-0.02em]">
            {title}
          </h3>
          <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#536273]">
            {description}
          </p>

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
      </div>
    </div>
  );
}

export default CardLeft;
