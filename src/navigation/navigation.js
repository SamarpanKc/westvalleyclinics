/**
 * Primary site navigation links.
 * Order: Hair Transplant · Skin (Aesthetics & Anti-Aging, Clinical Dermatology, Plastic Surgery) · Pharmacy · Our Team · Contact
 *
 * Items with `children` open a menu on desktop and an expandable group
 * in the mobile drawer, so the parent label itself does not navigate.
 *
 * NOTE: The CTA button is rendered separately in the header
 * and is NOT included in this array.
 */
const navigation = [
  {
    id: "hairTransplant",
    name: "Hair Transplant",
    path: "/",
  },
  {
    id: "skin",
    name: "Skin",
    path: "/skin",
    children: [
      {
        id: "aesthetics&antiaging",
        name: "Aesthetics & Anti-Aging",
        path: "/aesthetics&antiaging",
      },
      {
        id: "skin-main",
        name: "Clinical Dermatology",
        path: "/skin",
      },
      {
        id: "plastic-surgery",
        name: "Plastic Surgery",
        path: "/plastic-surgery",
      },
    ],
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    path: "/pharmacy",
  },
  {
    id: "our-team",
    name: "Our Team",
    path: "/our-team",
  },
  {
    id: "contact",
    name: "Contact",
    path: "/contact",
  },
];

/** True when `pathname` is the item's page, or one of its children's pages. */
export const isItemActive = (item, pathname) =>
  item.children
    ? item.children.some((child) => child.path === pathname)
    : item.path === pathname;

export default navigation;
