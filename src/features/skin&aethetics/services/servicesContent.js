// Text for /skin, from the clinic's website document (29 Dec 2026).
// `imagePosition` keeps the subject in view when the frame crops the photo.
// `hint` is the plain-language line under each name. Keep it to a few words.
// `procedures` is optional: tests and treatments, listed apart from conditions.
// Eczema, psoriasis, pigmentation and cold sore photos are free Pexels stock (https://www.pexels.com/license/).

export const dermatologyIntro = {
  lead: "West Valley Hair & Skin Clinic provides clinical dermatology consultations and treatment for skin, hair, scalp and nail conditions in New Road, Pokhara, Nepal.",
  paragraphs: [
    "Clinical dermatology focuses on the diagnosis, medical management and ongoing care of conditions affecting the skin, hair, scalp and nails. At West Valley Hair & Skin Clinic, patients receive a detailed dermatological consultation, clinical examination and an individualised treatment plan based on their symptoms, medical history and skin condition.",
    "Our dermatology services cover common and complex skin concerns, including acne, pigmentation, eczema, psoriasis, fungal infections, allergic skin conditions, hair loss, scalp disorders and nail diseases. Where clinically indicated, appropriate diagnostic investigations help support an accurate diagnosis and guide treatment decisions.",
    "Whether you are looking for a dermatologist in Pokhara, a skin specialist for persistent skin problems, or professional medical advice about hair and scalp conditions, West Valley Hair & Skin Clinic offers consultation-led dermatological care in Pokhara, Gandaki Province, Nepal.",
  ],
  servicesText:
    "These are the core areas patients commonly seek help for. The exact treatment plan depends on the confirmed diagnosis and clinical assessment.",
};

export const dermatologyServices = [
  {
    id: "acne",
    title: "Acne & Acne Scarring",
    description:
      "Assessment and management of acne breakouts, inflammation and residual marks or scars.",
    image: "/images/skin&aethetics/skinInfections.webp",
    imageAlt: "Doctor examining acne on a patient's cheek under a magnifier lamp",
    conditions: [
      { name: "Acne vulgaris", hint: "Common pimples and clogged pores" },
      { name: "Hormonal and adult acne", hint: "Breakouts linked to hormones or age" },
      { name: "Cystic and inflammatory acne", hint: "Deep, painful or swollen spots" },
      { name: "Blackheads and whiteheads", hint: "Clogged pores with little redness" },
      { name: "Post-acne pigmentation", hint: "Dark marks left after spots heal" },
      { name: "Atrophic and raised acne scars", hint: "Sunken or raised scars left by acne" },
    ],
  },
  {
    id: "eczema-dermatitis",
    title: "Eczema & Dermatitis",
    description: "Medical management of itchy, irritated, inflamed and sensitive skin.",
    image: "/images/skin&aethetics/eczema.webp",
    imageAlt: "Man scratching his itchy forearm",
    conditions: [
      { name: "Atopic dermatitis", hint: "Long-term dry, itchy eczema" },
      { name: "Allergic contact dermatitis", hint: "Rash from something you are allergic to" },
      { name: "Irritant contact dermatitis", hint: "Sore skin from soaps or chemicals" },
      { name: "Seborrhoeic dermatitis", hint: "Flaky, greasy patches on the scalp or face" },
      { name: "Hand and foot eczema", hint: "Itchy, cracked or blistered hands and feet" },
      { name: "Chronic and recurrent eczema", hint: "Eczema that lasts or keeps coming back" },
    ],
  },
  {
    id: "psoriasis-inflammatory",
    title: "Psoriasis & Inflammatory Skin Diseases",
    description:
      "Assessment and longer-term management of chronic inflammatory and immune-mediated skin conditions.",
    image: "/images/skin&aethetics/psoriasis.webp",
    imageAlt: "Close-up of red, flaky, scaly skin",
    imagePosition: "60% 30%",
    conditions: [
      { name: "Plaque psoriasis", hint: "Raised, scaly patches on the skin" },
      { name: "Scalp and nail psoriasis", hint: "Scaling on the scalp or pitted nails" },
      { name: "Guttate psoriasis", hint: "Small, drop-like scaly spots" },
      { name: "Vitiligo", hint: "White patches where skin loses its colour" },
      { name: "Lichen planus", hint: "Itchy, flat-topped purple bumps" },
      { name: "Other inflammatory skin disorders", hint: "Long-lasting red or irritated skin" },
    ],
  },
  {
    // Not listed as its own group in the clinic's document, but named in its introduction
    id: "pigmentation-disorders",
    title: "Pigmentation Disorders",
    description:
      "Assessment and management of conditions that cause changes in skin colour or uneven pigmentation.",
    image: "/images/skin&aethetics/pigmentation.webp",
    imageAlt: "Cheek with dark marks and uneven skin tone",
    imagePosition: "35% center",
    conditions: [
      { name: "Melasma", hint: "Brown or grey-brown patches on the face" },
      { name: "Freckles and sun spots", hint: "Small brown spots (solar lentigines)" },
      { name: "Post-inflammatory hyperpigmentation", hint: "Dark marks left after acne or injury" },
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
    id: "skin-infections",
    title: "Skin Infections",
    description:
      "Diagnosis and treatment planning for common bacterial, fungal, viral and parasitic skin infections.",
    image: "/images/skin&aethetics/coldSore.webp",
    imageAlt: "Cold sore at the corner of a man's lower lip",
    imagePosition: "75% center",
    conditions: [
      { name: "Ringworm and fungal infections", hint: "Itchy, scaly rash, often ring-shaped" },
      { name: "Athlete's foot", hint: "Itchy, peeling skin between the toes" },
      { name: "Fungal nail infections", hint: "Thick, discoloured or crumbling nails" },
      { name: "Bacterial skin infections", hint: "Red, swollen, warm or crusted skin" },
      { name: "Viral warts and herpes", hint: "Rough growths, cold sores or blisters" },
      { name: "Scabies and other infestations", hint: "Intense itching from mites or lice" },
    ],
  },
  {
    id: "nail-disorders",
    title: "Nail Disorders",
    description:
      "Diagnosis and management of nail changes, infections and inflammatory nail conditions.",
    image: "/images/skin&aethetics/nailDisorders.webp",
    imageAlt: "Clinician in gloves treating a toenail with a nail drill",
    conditions: [
      { name: "Fungal nail infections", hint: "Thick, discoloured or crumbling nails" },
      { name: "Nail psoriasis", hint: "Pitted, ridged or lifting nails" },
      { name: "Brittle and splitting nails", hint: "Nails that split, peel or break easily" },
      { name: "Nail discolouration", hint: "Dark streaks, yellow or white nails" },
      { name: "Ingrown nails", hint: "Nail edge growing into the skin" },
      { name: "Other nail abnormalities", hint: "Changes in shape, thickness or growth" },
    ],
  },
  {
    id: "skin-growths-lesions",
    title: "Skin Growths & Lesions",
    description: "Clinical assessment of new, changing or persistent skin growths and lesions.",
    image: "/images/skin&aethetics/skinLesions.webp",
    imageAlt: "Gloved hand marking a mole on a patient's leg before assessment",
    imagePosition: "85% center",
    conditions: [
      { name: "Moles and melanocytic naevi", hint: "Checked for changes in shape or colour" },
      { name: "Skin tags", hint: "Small, soft growths, often on the neck" },
      { name: "Epidermoid cysts", hint: "Closed lumps under the skin" },
      { name: "Seborrhoeic keratoses", hint: "Waxy, raised brown or black growths" },
      { name: "Benign skin growths", hint: "Non-cancerous lumps and bumps" },
      { name: "Suspicious or changing skin lesions", hint: "Spots that grow, bleed or change" },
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
  {
    id: "skin-allergy",
    title: "Allergic & Immunological Skin Conditions",
    description:
      "Assessment of allergic reactions, recurrent itching and selected immune-related skin conditions.",
    image: "/images/skin&aethetics/skinAllergy.webp",
    imageAlt: "Doctor examining a rash on a patient's back with a magnifying glass",
    conditions: [
      { name: "Acute and chronic urticaria", hint: "Hives that are new or keep coming back" },
      { name: "Allergic skin reactions", hint: "Itching or redness after a trigger" },
      { name: "Allergic contact dermatitis", hint: "Rash from something you are allergic to" },
      { name: "Drug-related skin reactions", hint: "Rash that starts after taking a medicine" },
      {
        name: "Selected immune-mediated skin disorders",
        hint: "Conditions where the immune system affects the skin",
      },
    ],
    procedures: [
      { name: "Skin prick testing", hint: "Checks for immediate allergic reactions" },
      { name: "Patch testing", hint: "Checks for contact allergies" },
    ],
    proceduresTitle: "Allergy tests",
    note: "Allergy tests are selected according to the patient's history and clinical assessment. A test does not, by itself, confirm the cause of every symptom.",
  },
];

// The STDs & STIs section has its own layout, so it is kept apart from the groups above.
export const stdCare = {
  id: "std-care",
  navTitle: "STDs & STIs",
  title: "Treatment for STDs\u00a0&\u00a0STIs in Pokhara, Nepal",
  intro: [
    "West Valley Hair & Skin Clinic provides confidential medical consultation, assessment and guidance for sexually transmitted diseases (STDs) and sexually transmitted infections (STIs) in New Road, Pokhara, Nepal.",
    "Our approach focuses on early detection, evidence-based medical management, infection prevention and patient confidentiality. Whether you are experiencing symptoms, have had a possible exposure or require routine STI screening, our team aims to provide a respectful, private and non-judgmental consultation experience.",
  ],
  image: "/images/skin&aethetics/stdConsultation.webp",
  imageAlt: "West Valley doctor talking with a patient at his desk",
  imagePosition: "center 15%",

  whenTitle: "When should you consult a doctor?",
  when: [
    "Unusual genital discharge",
    "Burning or pain during urination",
    "Genital itching, irritation or redness",
    "Genital sores, ulcers or blisters",
    "Genital warts or unusual skin growths",
    "Pain during sexual intercourse",
    "A possible exposure to an STI",
    "A sexual partner diagnosed with an STI",
    "Recurrent or unexplained genital infections",
  ],
  note: "Many sexually transmitted infections have no noticeable symptoms. Testing may be appropriate even when you feel completely healthy following a potential exposure.",
  whyTitle: "How early diagnosis and treatment help",
  why: [
    "Prevent long-term health complications",
    "Reduce the risk of transmission to sexual partners",
    "Protect reproductive and sexual health",
    "Identify infections that may otherwise remain unnoticed",
    "Support appropriate partner testing and treatment",
  ],

  conditionsTitle: "Conditions we assess and manage",
  conditionsText:
    "Sexually transmitted infections are infections primarily spread through sexual contact, including vaginal, oral and anal sex. Some infections may also spread through blood exposure or from mother to child. While certain STIs cause symptoms such as genital itching, unusual discharge, ulcers, sores or skin lesions, many infections can remain asymptomatic and may only be detected through appropriate laboratory testing.",
  conditionGroups: [
    {
      title: "Bacterial sexually transmitted infections",
      items: ["Gonorrhoea", "Chlamydia", "Syphilis", "Other bacterial genital infections"],
    },
    {
      title: "Viral sexually transmitted infections",
      items: [
        "Genital herpes (HSV-1 and HSV-2)",
        "Human papillomavirus (HPV)",
        "Genital warts",
        "Hepatitis B (assessment and referral where required)",
        "HIV (testing pathways and specialist referral where required)",
      ],
    },
    {
      title: "Other genital infections",
      items: [
        "Trichomoniasis",
        "Genital fungal infections",
        "Balanitis",
        "Non-specific genital inflammation",
      ],
    },
    {
      title: "Genital skin conditions",
      items: [
        "Genital itching and irritation",
        "Genital rashes and lesions",
        "Genital ulcers and sores",
        "Unusual genital skin growths",
        "Recurrent genital infections",
      ],
    },
  ],

  servicesTitle: "Clinical services for STDs\u00a0&\u00a0STIs",
  servicesText:
    "At West Valley Hair & Skin Clinic, patients can seek professional medical advice for concerns involving genital infections, genital ulcers, genital warts, unusual discharge, genital rashes and other symptoms associated with sexual health conditions. Assessment includes a detailed medical history, clinical examination and appropriate diagnostic investigations to support accurate diagnosis and treatment planning.",
  services: [
    {
      title: "Confidential sexual health consultation",
      list: [
        "Private medical history and risk assessment",
        "Evaluation of symptoms and possible exposure",
        "Genital skin and lesion examination, when appropriate",
        "Individualised diagnostic and treatment planning",
      ],
    },
    {
      title: "STI screening and diagnostic testing",
      list: [
        "Syphilis blood testing",
        "HIV screening through appropriate testing pathways",
        "Hepatitis B screening",
        "Gonorrhoea and chlamydia testing, where available",
        "HSV testing when clinically indicated",
        "HPV assessment and referral",
        "Other laboratory investigations based on clinical findings",
      ],
    },
    {
      title: "Medical treatment and management",
      list: [
        "Evidence-based antibiotic treatment for eligible bacterial infections",
        "Antiviral management for genital herpes",
        "Medical management of genital warts",
        "Treatment of genital fungal infections",
        "Management of balanitis and genital inflammation",
        "Follow-up assessment and treatment monitoring",
      ],
    },
    {
      title: "Genital warts and HPV management",
      list: [
        "Clinical examination of genital lesions",
        "Assessment of suspected HPV-related warts",
        "Appropriate medical treatment",
        "Procedural treatment or specialist referral when indicated",
        "Recurrence monitoring and prevention counselling",
      ],
    },
    {
      title: "Genital ulcers, sores and lesion assessment",
      list: [
        "Evaluation of genital ulcers and blisters",
        "Assessment of suspected syphilis and herpes",
        "Differential diagnosis of infectious and non-infectious lesions",
        "Appropriate diagnostic testing",
        "Treatment planning and specialist referral",
      ],
    },
    {
      title: "Sexual health counselling and prevention",
      list: [
        "Safe sexual practices and risk reduction",
        "Condom-use counselling",
        "HPV and hepatitis B vaccination guidance",
        "Partner testing and notification guidance",
        "Advice on preventing reinfection",
        "Follow-up and repeat testing recommendations",
      ],
    },
  ],

  faqTitle: "Questions about STDs & STIs",
  faqText:
    "If you are looking for treatment for STDs, STI testing or a confidential sexual health consultation in Pokhara, West Valley Hair & Skin Clinic offers professional medical assessment and guidance.",
  faqs: [
    {
      title: "Can I have an STI without symptoms?",
      text: "Yes. Many sexually transmitted infections can remain asymptomatic. Appropriate testing is important when there has been a possible exposure.",
    },
    {
      title: "Can STIs be diagnosed through a skin examination?",
      text: "Not always. Some conditions can be clinically suspected through examination, but laboratory investigations are often necessary to confirm the diagnosis.",
    },
    {
      title: "Are STIs treatable?",
      text: "Many bacterial and parasitic STIs are curable with appropriate treatment. Viral infections can often be managed with medication, although some may persist in the body.",
    },
    {
      title: "Should my partner also be tested?",
      text: "Depending on the infection, partner testing and treatment may be necessary to prevent reinfection and further transmission.",
    },
    {
      title: "Is my consultation confidential?",
      text: "Sexual health consultations are handled with privacy, respect and professional confidentiality.",
    },
  ],
};
