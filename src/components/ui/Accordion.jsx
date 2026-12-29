import { ChevronDown } from "react-feather";

/**
 * Fold-out rows built on <details>, so they work with a keyboard, without
 * JavaScript, and search engines can still read the closed text.
 * items: [{ title, text?, list? }]
 */
function Accordion({ items, headingLevel: Heading = "h3", openFirst = false }) {
  return (
    <div className="border-b border-[#E1E9F0]">
      {items.map(({ title, text, list }, index) => (
        <details
          key={title}
          open={openFirst && index === 0}
          className="group border-t border-[#E1E9F0]"
        >
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <Heading className="text-[16px] font-semibold leading-snug tracking-[-0.01em] text-[#0E2236] sm:text-[17px]">
              {title}
            </Heading>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="flex-shrink-0 text-[#527E9F] transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="pb-6 pr-2 sm:pr-10">
            {text && (
              <p className="max-w-[68ch] text-[15px] leading-[1.75] tracking-normal text-[#536273] sm:text-[16px]">
                {text}
              </p>
            )}
            {list && (
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {list.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[15px] leading-[1.6] tracking-normal text-[#3F4E60]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#527E9F]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export default Accordion;
