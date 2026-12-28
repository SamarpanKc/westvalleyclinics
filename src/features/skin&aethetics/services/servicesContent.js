// Clinical Dermatology service groups shown on /skin.
// `image` is optional: groups without one show the branded placeholder
// until real clinic photography is added to /public/images/skin&aethetics.
// `imagePosition` keeps the subject in view when the frame crops the photo.
// `hint` is the plain-language line under each name. Keep it to a few words.
// `procedures` is optional: tests and treatments, listed apart from conditions.
// Photos on images.pexels.com are free stock photos (https://www.pexels.com/license/).

export const dermatologyServices = [
  {
    id: "general-dermatology",
    title: "General Dermatology",
    description:
      "Diagnosis and medical management of common, inflammatory and chronic skin conditions.",
    image: "/images/skin&aethetics/skinInfections.webp",
    imageAlt: "Doctor examining acne on a patient's cheek under a magnifier lamp",
    conditions: [
      { name: "Acne", hint: "Pimples, blackheads and whiteheads" },
      {
        name: "Eczema and dermatitis",
        hint: "Itchy, inflamed skin: atopic, contact, seborrhoeic or allergic",
      },
      { name: "Psoriasis", hint: "Scaly patches on skin, scalp or nails" },
      { name: "Vitiligo", hint: "White patches where skin loses its colour" },
      { name: "Urticaria (hives)", hint: "Itchy, raised welts that come and go" },
      { name: "Rosacea", hint: "Facial redness, flushing and small bumps" },
    ],
  },
  {
    id: "pigmentation-disorders",
    title: "Pigmentation Disorders",
    description:
      "Assessment and management of conditions that cause changes in skin colour or uneven pigmentation.",
    image:
      "https://images.pexels.com/photos/9253774/pexels-photo-9253774.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Cheek with dark marks and uneven skin tone",
    imagePosition: "35% center",
    conditions: [
      { name: "Melasma", hint: "Brown or grey-brown patches on the face" },
      { name: "Freckles and sun spots", hint: "Small brown spots (solar lentigines)" },
      {
        name: "Post-inflammatory hyperpigmentation",
        hint: "Dark marks left after acne or injury",
      },
      { name: "Hypopigmentation", hint: "Patches lighter than the skin around them" },
      { name: "Acanthosis nigricans", hint: "Dark, velvety skin on the neck or in folds" },
      { name: "Drug-induced pigmentation", hint: "Colour changes caused by a medicine" },
      {
        name: "Sun damage and photoaging",
        hint: "Uneven tone, rough texture and fine lines from the sun",
      },
    ],
    note: "Dark circles may be assessed as a cosmetic or medical concern depending on the underlying cause.",
  },
  {
    id: "nail-disorders",
    title: "Nail Disorders",
    description:
      "Assessment and medical management of nail conditions affecting the fingernails and toenails.",
    image: "/images/skin&aethetics/nailDisorders.webp",
    imageAlt: "Clinician in gloves treating a toenail with a nail drill",
    conditions: [
      {
        name: "Fungal nail infection",
        hint: "Thick, discoloured or crumbling nails (onychomycosis)",
      },
      { name: "Ingrown toenails", hint: "Nail edge growing into the skin" },
      { name: "Nail psoriasis", hint: "Pitted, ridged or lifting nails" },
      { name: "Nail dystrophy", hint: "Nails that grow thick, ridged or misshapen" },
      { name: "Brittle nails", hint: "Nails that split, peel or break easily" },
      { name: "Nail discolouration", hint: "Dark streaks, yellow or white nails" },
      { name: "Paronychia", hint: "Painful, swollen skin around the nail" },
    ],
  },
  {
    id: "skin-infections",
    title: "Skin Infections",
    description:
      "Diagnosis and treatment of common bacterial, viral, fungal and parasitic skin infections.",
    image:
      "https://images.pexels.com/photos/5712684/pexels-photo-5712684.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageAlt: "Cold sore at the corner of a man's lower lip",
    imagePosition: "75% center",
    conditions: [
      { name: "Ringworm (tinea)", hint: "Itchy, scaly fungal rash, often ring-shaped" },
      { name: "Cutaneous candidiasis", hint: "Yeast infection, often in skin folds" },
      { name: "Scabies", hint: "Intense itching caused by tiny mites" },
      { name: "Viral warts", hint: "Rough, raised growths caused by a virus" },
      { name: "Molluscum contagiosum", hint: "Small, firm bumps with a dimple" },
      { name: "Herpes simplex", hint: "Cold sores and fluid-filled blisters" },
      { name: "Shingles (herpes zoster)", hint: "Painful, blistering rash on one side" },
      { name: "Folliculitis", hint: "Inflamed or infected hair follicles" },
      { name: "Impetigo", hint: "Crusted sores that spread easily" },
      { name: "Other bacterial infections", hint: "Red, swollen, warm or painful skin" },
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
      { name: "Acute and chronic urticaria", hint: "Hives that are new or keep coming back" },
      { name: "Allergic contact dermatitis", hint: "Rash from something you touched" },
      { name: "Atopic dermatitis", hint: "Long-term dry, itchy eczema" },
      { name: "Suspected drug reactions", hint: "Rash that starts after taking a medicine" },
    ],
    procedures: [
      { name: "Skin prick testing", hint: "Checks for immediate allergic reactions" },
      { name: "Patch testing", hint: "Checks for contact allergies" },
    ],
    proceduresTitle: "Allergy tests",
    note: "Allergy tests are selected according to the patient's history and clinical assessment. A test does not, by itself, confirm the cause of every symptom.",
  },
  {
    id: "skin-lesions-procedures",
    title: "Skin Lesions and Minor Dermatological Procedures",
    description:
      "Clinical assessment of skin growths and lesions, with diagnostic procedures or treatment where appropriate.",
    image: "/images/skin&aethetics/skinLesions.webp",
    imageAlt: "Gloved hand marking a mole on a patient's leg before assessment",
    imagePosition: "85% center",
    conditions: [
      { name: "Moles (naevi)", hint: "Checked for changes in shape or colour" },
      { name: "Skin tags", hint: "Small, soft growths, often on the neck" },
      { name: "Seborrhoeic keratoses", hint: "Waxy, raised brown or black growths" },
      { name: "Warts and corns", hint: "Rough or hardened bumps on the skin" },
      { name: "Cysts", hint: "Closed lumps under the skin" },
      { name: "Lipomas", hint: "Soft, fatty lumps under the skin" },
    ],
    procedures: [
      { name: "Dermoscopy", hint: "Close look at a lesion with a lit magnifier" },
      { name: "Skin biopsy", hint: "Small sample sent for laboratory testing" },
      { name: "Cryotherapy", hint: "Freezes and removes a growth" },
      { name: "Electrocautery", hint: "Removes a growth using heat" },
    ],
    proceduresTitle: "Tests and procedures",
    note: "Removal or biopsy is recommended only after clinical assessment. Suspicious lesions may require histopathological examination or referral.",
  },
];

// The STDs section has its own layout, so it is kept apart from the groups above.
export const stdCare = {
  id: "std-care",
  navTitle: "STDs",
  title: "Sexually Transmitted Diseases (STDs)",
  description:
    "Private assessment, testing advice and treatment for sexually transmitted diseases, also called sexually transmitted infections (STIs). Your doctor takes a history, examines you with your consent and explains which tests you need.",
  image: "/images/skin&aethetics/stdConsultation.webp",
  imageAlt: "West Valley doctor talking with a patient at his desk",
  imagePosition: "center 15%",
  symptoms: [
    "Sores, ulcers or blisters on or around the genitals",
    "Unusual discharge from the penis or vagina",
    "Burning or pain when passing urine",
    "Genital itching, rash or new lumps",
    "Pain during sex",
    "A partner who has been diagnosed with STDs",
  ],
  conditions: [
    "Syphilis",
    "Gonorrhoea",
    "Chlamydia",
    "Trichomoniasis",
    "Genital herpes",
    "Genital warts (HPV)",
  ],
  note: "Many STDs cause no symptoms. If you think you have been exposed, book an assessment even if you feel well.",
};
