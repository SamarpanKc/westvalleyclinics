// Clinical Dermatology service groups shown on /skin.
// `image` is optional: groups without one show the branded placeholder
// until real clinic photography is added to /public/images/skin&aethetics.

export const dermatologyServices = [
  {
    id: "general-dermatology",
    title: "General Dermatology",
    description:
      "Diagnosis and medical management of common, inflammatory and chronic skin conditions.",
    image: "/images/skin&aethetics/scars.png",
    imageAlt: "Close-up of skin with active acne",
    conditions: [
      { name: "Acne and acne vulgaris" },
      {
        name: "Eczema and dermatitis",
        types: ["Atopic", "Contact", "Seborrhoeic", "Allergic"],
      },
      { name: "Psoriasis", types: ["Plaque", "Scalp", "Nail"] },
      { name: "Vitiligo" },
      { name: "Urticaria (hives)" },
      { name: "Rosacea" },
    ],
  },
  {
    id: "pigmentation-disorders",
    title: "Pigmentation Disorders",
    description:
      "Assessment and management of conditions that cause changes in skin colour or uneven pigmentation.",
    image: "/images/skin&aethetics/rejuvenation.png",
    imageAlt: "Face showing sun damage and uneven skin tone",
    conditions: [
      { name: "Melasma" },
      { name: "Freckles and solar lentigines (sun spots)" },
      { name: "Post-inflammatory hyperpigmentation" },
      { name: "Hypopigmentation" },
      { name: "Acanthosis nigricans" },
      { name: "Drug-induced pigmentation" },
      { name: "Sun damage and photoaging" },
    ],
    note: "Dark circles may be assessed as a cosmetic or medical concern depending on the underlying cause.",
  },
  {
    id: "hair-scalp-disorders",
    title: "Hair and Scalp Disorders",
    description:
      "Evaluation and treatment of hair loss, excessive hair growth and scalp conditions.",
    image: "/images/hairTransplant/smp.png",
    imageAlt: "Clinician examining a patient's scalp",
    conditions: [
      { name: "Male and female pattern hair loss (androgenetic alopecia)" },
      { name: "Alopecia areata" },
      { name: "Telogen effluvium" },
      { name: "Scarring alopecia" },
      { name: "Excessive hair shedding" },
      { name: "Dandruff and seborrhoeic dermatitis" },
      { name: "Scalp psoriasis" },
      { name: "Scalp fungal infections" },
      { name: "Hair shaft disorders" },
      { name: "Hirsutism and hypertrichosis" },
    ],
  },
  {
    id: "nail-disorders",
    title: "Nail Disorders",
    description:
      "Assessment and medical management of nail conditions affecting the fingernails and toenails.",
    image: "/images/skin&aethetics/nailDisorders.webp",
    imageAlt: "Clinician in gloves treating a toenail with a nail drill",
    conditions: [
      { name: "Fungal nail infections (onychomycosis)" },
      { name: "Ingrown toenails" },
      { name: "Nail psoriasis" },
      { name: "Nail dystrophy" },
      { name: "Brittle nails" },
      { name: "Nail pigmentation and discolouration" },
      { name: "Paronychia" },
    ],
  },
  {
    id: "skin-infections",
    title: "Skin Infections",
    description:
      "Diagnosis and treatment of common bacterial, viral, fungal and parasitic skin infections.",
    image: "/images/skin&aethetics/skinInfections.webp",
    imageAlt: "Doctor examining a patient's skin under a magnifier lamp",
    conditions: [
      { name: "Fungal skin infections (tinea/ringworm)" },
      { name: "Cutaneous candidiasis" },
      { name: "Scabies" },
      { name: "Viral warts" },
      { name: "Molluscum contagiosum" },
      { name: "Herpes simplex" },
      { name: "Herpes zoster (shingles)" },
      { name: "Folliculitis" },
      { name: "Impetigo" },
      { name: "Other bacterial skin infections" },
    ],
  },
  {
    id: "skin-allergy",
    title: "Skin Allergy and Immunodermatology",
    description:
      "Assessment of allergic and immune-mediated skin conditions, with testing when clinically indicated.",
    image: "/images/skin&aethetics/skinAllergy.webp",
    imageAlt: "Doctor examining a rash on a patient's back with a magnifying glass",
    conditions: [
      { name: "Skin prick allergy testing" },
      { name: "Patch testing for contact allergies" },
      { name: "Acute and chronic urticaria" },
      { name: "Allergic contact dermatitis" },
      { name: "Atopic dermatitis" },
      { name: "Suspected drug-related skin reactions" },
      { name: "Angioedema assessment" },
    ],
    note: "Allergy tests are selected according to the patient's history and clinical assessment. A test does not, by itself, confirm the cause of every symptom.",
  },
  {
    id: "skin-lesions-procedures",
    title: "Skin Lesions and Minor Dermatological Procedures",
    description:
      "Clinical assessment of skin growths and lesions, with diagnostic procedures or treatment where appropriate.",
    image: "/images/skin&aethetics/skinLesions.webp",
    imageAlt: "Gloved hand marking a mole on a patient's leg before assessment",
    conditions: [
      { name: "Mole and naevus assessment" },
      { name: "Skin tags (acrochordons)" },
      { name: "Seborrhoeic keratoses" },
      { name: "Warts and corns" },
      { name: "Cyst assessment" },
      { name: "Lipoma assessment" },
      { name: "Dermoscopy and skin-lesion evaluation" },
      { name: "Skin biopsy" },
      { name: "Cryotherapy" },
      { name: "Electrocautery" },
    ],
    note: "Removal or biopsy is recommended only after clinical assessment. Suspicious lesions may require histopathological examination or referral.",
  },
];
