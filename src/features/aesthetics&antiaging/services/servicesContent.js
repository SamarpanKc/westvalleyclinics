// Concerns and technologies shown on the Aesthetics & Anti-Aging page.

export const concerns = [
  {
    id: "fine-lines",
    concern: "Fine Lines & Wrinkles",
    description:
      "Targeted softening of dynamic and static lines while preserving natural facial expressions.",
    options: ["Botulinum Toxin", "Ultraformer III", "Skin Boosters", "Fractional CO₂"],
  },
  {
    id: "skin-laxity",
    concern: "Skin Laxity & Sagging",
    description:
      "Deep ultrasound stimulation of collagen and elastin to firm loose skin and restore facial definition.",
    options: ["Ultraformer III (HIFU)", "Profhilo", "Skin Boosters"],
  },
  {
    id: "pigmentation",
    concern: "Pigmentation & Melasma",
    description:
      "Ultra-short picosecond laser energy breaks down stubborn sun spots, melasma, and uneven tone.",
    options: ["Pico Laser", "Chemical Peel"],
  },
  {
    id: "acne-scars",
    concern: "Acne Scars & Texture",
    description:
      "Ablative micro-thermal zones stimulate rapid dermal renewal to smooth atrophic scars and roughness.",
    options: ["Fractional CO₂ Laser", "Pico Laser", "Combination Protocols"],
  },
  {
    id: "enlarged-pores",
    concern: "Enlarged Pores",
    description:
      "CO₂ laser stimulates dermal collagen while carbon laser reduces excess sebum, helping enlarged pores look smaller.",
    options: ["CO₂ Laser", "Carbon Rejuvenation"],
  },
  {
    id: "dull-skin",
    concern: "Dull & Dehydrated Skin",
    description:
      "Direct intradermal infusion of hyaluronic acid, polynucleotides, and restorative antioxidants.",
    options: ["Skin Boosters", "Profhilo", "PDRN"],
  },
  {
    id: "volume-loss",
    concern: "Loss of Facial Volume",
    description:
      "Replenishing deep structural volume in cheeks, temples, and under-eyes with biocompatible fillers.",
    options: ["Dermal Fillers", "Facial Contouring", "Biostimulators"],
  },
  {
    id: "jawline",
    concern: "Jawline & Contouring",
    description:
      "Sharpening the mandibular border and reducing submental fullness for balanced lower-face structure.",
    options: ["Ultraformer III", "Dermal Fillers", "Submental Contouring"],
  },
  {
    id: "under-eye",
    concern: "Under-Eye Concerns",
    description:
      "Revitalizing delicate periorbital tissue, softening dark hollows, and improving fine skin quality.",
    options: ["Polynucleotides (PDRN)", "Skin Boosters", "Light Fillers"],
  },
  {
    id: "neck",
    concern: "Neck Lines & Laxity",
    description:
      "Firming neck crepiness, softening horizontal bands, and restoring smooth jawline-to-neck continuity.",
    options: ["Ultraformer III", "Profhilo Neck", "Skin Boosters"],
  },
  {
    id: "sun-damage",
    concern: "Sun-Damaged Skin",
    description:
      "Reversing photo-induced pigmentation, texture damage, and cellular sluggishness for renewed radiance.",
    options: ["Pico Laser", "CO₂ Laser"],
  },
  {
    id: "hair-removal",
    concern: "Unwanted Hair",
    description:
      "Precision follicle deactivation with advanced contact cooling for comfortable, progressive hair reduction.",
    options: ["Laser Hair Removal"],
  },
  {
    id: "rejuvenation",
    concern: "Overall Facial Rejuvenation",
    description:
      "A harmonious multi-modality plan addressing laxity, texture, tone, and volume in staged sessions.",
    options: ["Ultraformer III", "Pico Laser", "Profhilo", "Dermal Fillers"],
  },
];

// `imagePosition` keeps the subject in view when the frame crops the photo.
// Photos on images.pexels.com are free stock photos (https://www.pexels.com/license/).
export const technologies = [
  {
    id: "ultraformer-iii",
    name: "Ultraformer III",
    image: "/images/skin&aethetics/ultraformerIII.webp",
    imageAlt: "Ultraformer III machine beside the treatment chair at West Valley",
    imagePosition: "left center",
    treatments: [
      "Skin Laxity & Sagging",
      "Non-Surgical Face & Neck Tightening",
      "Jawline & Facial Contouring",
      "Fine Lines & Wrinkle Reduction",
      "Submental / Double Chin Contouring",
    ],
  },
  {
    id: "pico-laser",
    name: "Pico Laser",
    image:
      "https://images.pexels.com/photos/3064717/pexels-photo-3064717.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Close-up of freckles and sun spots around a closed eye",
    treatments: [
      "Pigmentation & Uneven Tone",
      "Melasma & Sun Spots",
      "Post-Inflammatory Hyperpigmentation (PIH)",
      "Freckles & Blemishes",
      "Tone Clarification & Rejuvenation",
    ],
  },
  {
    id: "fractional-co2-laser",
    name: "Fractional CO₂ Laser",
    image:
      "https://images.pexels.com/photos/4586726/pexels-photo-4586726.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Clinician treating a patient's cheek with a laser, both in protective glasses",
    treatments: [
      "Acne Scars (Icepick, Boxcar, Rolling)",
      "Enlarged Pores & Rough Texture",
      "Surgical & Traumatic Scars",
      "Deep Facial Lines & Wrinkles",
      "Intensive Skin Resurfacing",
    ],
  },
  {
    id: "hydrafacial-md",
    name: "HydraFacial MD",
    image: "/images/skin&aethetics/hydraFacial01688.webp",
    imageAlt: "West Valley clinician giving a patient a HydraFacial",
    treatments: [
      "Dull & Dehydrated Skin",
      "Enlarged & Congested Pores",
      "Blackhead & Impurity Extraction",
      "Skin Texture & Elasticity",
      "Instant Complexion Glow",
    ],
  },
  {
    id: "laser-hair-removal",
    name: "Laser Hair Removal",
    image:
      "https://images.pexels.com/photos/36930734/pexels-photo-36930734.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Laser hair removal handpiece on a patient's leg",
    treatments: [
      "Unwanted Facial & Body Hair",
      "Ingrown Hairs & Razor Bumps",
      "Folliculitis Prevention",
      "Long-Term Hair Reduction",
      "Precision Hairline & Beard Shaping",
    ],
  },
  {
    id: "injectable-treatments",
    name: "Injectable Treatments",
    image: "/images/skin&aethetics/fillers.png",
    imageAlt: "Clinician injecting filler beside a patient's eye",
    treatments: [
      "Fine Lines & Wrinkles (Botulinum Toxin)",
      "Loss of Facial Volume (Dermal Fillers)",
      "Skin Boosters, Profhilo & PDRN",
      "Cheek, Lip & Jawline Contouring",
      "Under-Eye Rejuvenation & Skin Elasticity",
    ],
  },
];
