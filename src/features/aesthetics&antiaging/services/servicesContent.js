// Text for the Aesthetics & Anti-Ageing page, from the clinic's website document (29 Dec 2026).
// HydraFacial and medical skincare are left out of the concern lists on purpose:
// the clinic asked for them to be removed there. HydraFacial stays under Technology.

export const concerns = [
  {
    id: "fine-lines",
    concern: "Fine Lines & Wrinkles",
    description:
      "Fine lines and wrinkles develop through natural ageing, repeated facial expressions, sun exposure and gradual changes in skin structure.",
    options: [
      "Botulinum toxin treatment",
      "Fractional CO₂ laser",
      "Ultraformer III",
      "Skin boosters",
      "Profhilo",
    ],
  },
  {
    id: "skin-laxity",
    concern: "Skin Laxity & Sagging",
    description:
      "As collagen and elastin levels change with age, the skin may gradually lose firmness. This can become noticeable around the cheeks, jawline, neck and lower face.",
    options: [
      "Ultraformer III (HIFU)",
      "Profhilo",
      "Skin boosters",
      "Selected combination treatments",
    ],
  },
  {
    id: "pigmentation",
    concern: "Pigmentation, Melasma & Uneven Skin Tone",
    description:
      "Sun exposure, hormonal changes and post-inflammatory pigmentation can contribute to dark spots, melasma and uneven skin tone.",
    options: ["Pico laser", "Chemical peels", "Individualised pigmentation management"],
  },
  {
    id: "acne-scars",
    concern: "Acne Scars & Uneven Skin Texture",
    description:
      "Acne can leave different types of scars, including ice-pick, boxcar and rolling scars. Treatment depends on scar depth, type, skin characteristics and the presence of active acne.",
    options: [
      "Fractional CO₂ laser",
      "Pico laser where appropriate",
      "RF microneedling, where indicated",
      "Combination scar treatment protocols",
    ],
  },
  {
    id: "enlarged-pores",
    concern: "Enlarged Pores & Rough Skin",
    description:
      "Visible pores, excess oil production and uneven skin texture can affect the overall appearance of the skin.",
    options: [
      "Fractional CO₂ laser",
      "Carbon laser rejuvenation",
      "RF microneedling, where indicated",
    ],
  },
  {
    id: "dull-skin",
    concern: "Dull & Dehydrated Skin",
    description:
      "Dehydration, environmental exposure and changes in skin quality can make the complexion appear tired, rough or less radiant.",
    options: ["Skin boosters", "Profhilo", "PDRN-based treatments"],
  },
  {
    id: "volume-loss",
    concern: "Facial Volume Loss",
    description:
      "Age-related changes in facial fat distribution and structural support can lead to volume loss in the cheeks, temples and other facial areas.",
    options: ["Dermal fillers", "Facial contouring", "Selected biostimulatory treatments"],
  },
  {
    id: "jawline",
    concern: "Jawline Definition & Double Chin",
    description:
      "Changes in skin laxity and submental fullness can affect the appearance of the lower face and neck.",
    options: [
      "Ultraformer III",
      "Selected dermal filler treatments",
      "Individualised submental contouring assessment",
    ],
  },
  {
    id: "under-eye",
    concern: "Under-Eye Rejuvenation",
    description:
      "Dark circles, hollowness, fine lines and changes in under-eye skin quality can have different causes and require different approaches.",
    options: [
      "Polynucleotide-based treatments (PDRN)",
      "Selected skin boosters",
      "Dermal filler assessment in suitable patients",
      "Medical management of underlying causes",
    ],
  },
  {
    id: "neck",
    concern: "Neck Lines & Skin Ageing",
    description:
      "The neck can develop fine lines, skin laxity and textural changes due to ageing and cumulative sun exposure.",
    options: [
      "Ultraformer III",
      "Profhilo",
      "Selected skin boosters",
      "Fractional laser where appropriate",
    ],
  },
  {
    id: "hair-removal",
    concern: "Unwanted Facial & Body Hair",
    description:
      "Unwanted hair can be managed with medical laser hair reduction, depending on hair colour, skin type and treatment area.",
    optionsLead: "Laser hair reduction for:",
    options: ["Face", "Underarms", "Arms and legs", "Other suitable body areas"],
  },
  {
    id: "rejuvenation",
    concern: "Overall Facial Rejuvenation",
    description:
      "For patients with multiple concerns, a combination of treatments may be considered to address skin texture, pigmentation, wrinkles, volume changes and skin laxity.",
    options: [
      "Ultraformer III with selected skin-quality treatments",
      "Pico laser with appropriate pigmentation management",
      "Fractional CO₂ with scar-focused treatment plans",
      "Injectable treatments with appropriate skin rejuvenation procedures",
    ],
  },
];

export const technologyIntro =
  "Our treatment options combine modern aesthetic technologies, laser procedures and medically supervised injectable treatments. Whether you are concerned about wrinkles, skin laxity, pigmentation, acne scars, enlarged pores, facial volume loss or dull skin, our team develops an individualised treatment plan based on your skin condition, facial anatomy and aesthetic goals.";

// `about` and `suitability` open under "How it works and who it suits" on each card.
// `imagePosition` keeps the subject in view when the frame crops the photo.
// Pico, CO₂, hair reduction and injectable photos are free Pexels stock (https://www.pexels.com/license/).
export const technologies = [
  {
    id: "ultraformer-iii",
    name: "Ultraformer III",
    type: "HIFU Skin Tightening",
    tagline: "Non-surgical skin tightening and facial contouring",
    image: "/images/skin&aethetics/ultraformerIII.webp",
    imageAlt: "Ultraformer III machine beside the treatment chair at West Valley",
    imagePosition: "left center",
    treatments: [
      "Facial skin laxity",
      "Jawline definition",
      "Cheek and lower-face laxity",
      "Neck skin laxity",
      "Submental fullness in suitable patients",
      "Selected body-contouring applications",
    ],
    about:
      "Ultraformer III is a micro- and macro-focused ultrasound platform used for selected skin-tightening and body-contouring applications. Focused ultrasound energy targets specific tissue depths to create controlled thermal effects and stimulate tissue remodelling.",
    suitability:
      "For patients seeking non-surgical treatment for selected concerns involving skin laxity and contour. Results vary according to age, skin condition, treatment area and individual response.",
  },
  {
    id: "pico-laser",
    name: "Pico Laser",
    type: "Pigmentation & Skin Rejuvenation",
    tagline: "Advanced laser technology for selected pigmentation concerns",
    image: "/images/skin&aethetics/picoLaser.webp",
    imageAlt: "Patient in protective glasses during a facial laser session",
    imagePosition: "center 92%",
    treatments: [
      "Selected sun spots and freckles",
      "Certain types of pigmentation",
      "Post-inflammatory hyperpigmentation, where appropriate",
      "Selected tattoo pigmentation",
      "Uneven skin tone",
      "Selected skin-rejuvenation indications",
    ],
    about:
      "Picosecond laser technology delivers very short pulses of laser energy. Depending on the device settings and indication, it can target selected pigment concerns and support certain skin-rejuvenation treatments.",
    suitability:
      "Melasma requires particular care because pigmentation can recur or worsen after inappropriate treatment. A proper diagnosis and skin assessment are essential.",
  },
  {
    id: "fractional-co2-laser",
    name: "Fractional CO₂ Laser",
    type: "Skin Resurfacing",
    tagline: "Advanced laser treatment for acne scars and skin texture",
    image: "/images/skin&aethetics/fractionalCo2Laser.webp",
    imageAlt: "Clinician treating a patient's cheek with a laser, both in protective glasses",
    treatments: [
      "Atrophic acne scars",
      "Uneven skin texture",
      "Selected enlarged pores",
      "Fine lines and wrinkles",
      "Selected surgical or traumatic scars",
      "Sun-damaged skin",
    ],
    about:
      "Fractional CO₂ laser resurfacing creates controlled microscopic treatment zones in the skin. The healing response encourages skin renewal and collagen remodelling.",
    suitability:
      "The treatment may involve downtime, redness, swelling and temporary changes in pigmentation. Suitability depends on skin type, scar characteristics and medical history.",
  },
  {
    id: "hydrafacial-md",
    name: "HydraFacial MD",
    type: "Deep Cleansing & Skin Hydration",
    tagline: "A multi-step facial treatment for refreshed-looking skin",
    image: "/images/skin&aethetics/hydraFacial01688.webp",
    imageAlt: "West Valley clinician giving a patient a HydraFacial",
    treatments: [
      "Dull-looking skin",
      "Dehydrated skin",
      "Congested pores",
      "Blackheads",
      "Uneven skin texture",
      "Routine skin maintenance",
    ],
    about:
      "HydraFacial is a device-assisted facial treatment that combines cleansing, exfoliation, extraction and hydration.",
    suitability:
      "Treatment protocols can be adjusted according to skin sensitivity and individual needs.",
  },
  {
    id: "laser-hair-reduction",
    name: "Laser Hair Reduction",
    type: "Face & Body",
    tagline: "Long-term reduction of unwanted hair",
    image: "/images/skin&aethetics/laserHairReduction.webp",
    imageAlt: "Laser hair reduction handpiece on a patient's lower leg",
    treatments: [
      "Upper lip and chin",
      "Full face",
      "Underarms",
      "Arms and legs",
      "Chest and back",
      "Bikini area, where offered",
    ],
    about:
      "Laser hair reduction uses targeted light energy absorbed by pigment in the hair follicle to reduce future hair growth.",
    suitability:
      "Multiple sessions are generally required because hair follicles respond differently depending on their growth cycle. Results depend on hair colour, skin type, hormonal factors and treatment parameters.",
  },
];

export const injectables = {
  title: "Medical Injectable Treatments",
  text: "Injectable aesthetic procedures are selected according to facial anatomy, skin condition and treatment goals. They should be performed by appropriately qualified medical professionals.",
  image: "/images/skin&aethetics/injectableTreatment.webp",
  imageAlt: "Gloved clinician giving an injection in a patient's forehead",
  imagePosition: "center 80%",
  note: "Every injectable procedure requires an individual suitability assessment, discussion of alternatives and informed consent.",
  groups: [
    {
      name: "Botulinum Toxin",
      uses: [
        "Forehead expression lines",
        "Frown lines",
        "Crow's feet",
        "Selected facial muscle-related concerns",
      ],
    },
    {
      name: "Dermal Fillers",
      uses: [
        "Cheek volume restoration",
        "Lip enhancement",
        "Selected facial contouring",
        "Nasolabial folds",
        "Chin and jawline enhancement in suitable patients",
      ],
    },
    {
      name: "Skin Boosters",
      uses: ["Skin hydration", "Fine skin texture", "Selected skin-quality concerns"],
    },
    {
      name: "Profhilo",
      uses: [
        "Selected concerns involving skin hydration and quality",
        "Skin laxity assessment",
      ],
    },
    {
      name: "PDRN / Polynucleotide Treatments",
      uses: [
        "Selected skin-quality concerns",
        "Under-eye skin assessment",
        "Skin rejuvenation protocols",
      ],
    },
  ],
};

export const aestheticsFaqs = [
  {
    title: "What is the best anti-ageing treatment in Pokhara?",
    text: "There is no single best anti-ageing treatment for everyone. Ultraformer III, botulinum toxin, dermal fillers, Profhilo, skin boosters and laser resurfacing address different concerns. The appropriate option depends on your skin condition, facial anatomy and treatment goals.",
  },
  {
    title: "What is the difference between HIFU and Botox?",
    text: "HIFU uses focused ultrasound energy to target selected tissue depths and stimulate tissue remodelling. Botulinum toxin temporarily reduces the activity of selected muscles responsible for dynamic expression lines. They have different indications and are not interchangeable.",
  },
  {
    title: "Does Ultraformer III help with sagging skin?",
    text: "Ultraformer III may improve selected concerns involving mild to moderate skin laxity and facial contour. Results vary, and it does not replace surgical lifting for significant skin sagging.",
  },
  {
    title: "Which laser treatment is suitable for pigmentation?",
    text: "Pico laser and other selected laser procedures may be considered for certain pigmentation conditions. However, melasma, post-inflammatory pigmentation and sun spots have different causes. A dermatologist should assess the pigmentation before treatment.",
  },
  {
    title: "Can CO₂ laser improve acne scars?",
    text: "Fractional CO₂ laser can improve the appearance of selected atrophic acne scars by promoting skin resurfacing and collagen remodelling. Different scar types may require different treatments, and multiple sessions may be needed.",
  },
  {
    title: "Is HydraFacial suitable for all skin types?",
    text: "HydraFacial can be suitable for many skin types, but treatment settings and products should be adjusted according to individual skin sensitivity and conditions. Active irritation or certain skin conditions may require postponing treatment.",
  },
  {
    title: "How many laser hair removal sessions are needed?",
    text: "Laser hair reduction generally requires multiple sessions because hair follicles respond differently during their growth cycles. The number of sessions depends on the treatment area, hair characteristics, skin type and hormonal factors.",
  },
  {
    title: "Are aesthetic injectable treatments safe?",
    text: "Injectable treatments are medical procedures and carry potential risks. Safety depends on appropriate patient selection, qualified practitioners, suitable products, anatomical knowledge, sterile technique and proper complication management.",
  },
  {
    title: "How much do aesthetic treatments cost in Pokhara?",
    text: "The cost depends on the treatment, area, technology, number of sessions and individual treatment plan. A consultation helps establish the most appropriate options and their costs.",
  },
  {
    title: "Where can I get medical aesthetic treatment in Pokhara?",
    text: "West Valley Hair & Skin Clinic is located on New Road, Pokhara, Nepal, and provides selected medical aesthetic, skin rejuvenation and anti-ageing services following individual assessment.",
  },
];
