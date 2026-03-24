// ============================================================
// Site-wide data for Advanced Foot and Ankle Center
// ============================================================

export const SITE_CONFIG = {
  name: "Advanced Foot & Ankle Center",
  shortName: "Advanced Foot",
  tagline: "Expert Podiatric Care in McKinney & Prosper, TX",
  phone: "(972) 542-2155",
  phoneHref: "tel:+19725422155",
  email: "info@advancedfoottexas.com",
  established: 1998,
  url: "https://www.advancedfoottexas.com",
  description:
    "Advanced Foot & Ankle Center provides expert podiatric care in McKinney and Prosper, TX. Our board-certified podiatrists treat heel pain, bunions, sports injuries, diabetic foot care, and more.",
};

export const LOCATIONS = [
  {
    id: "mckinney",
    name: "McKinney Office",
    address: "5531 Virginia Parkway, Suite 100",
    city: "McKinney",
    state: "TX",
    zip: "75071",
    phone: "(972) 542-2155",
    mapUrl: "https://maps.google.com/?q=5531+Virginia+Parkway+Suite+100+McKinney+TX+75071",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3339.5!2d-96.6698!3d33.1971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s5531+Virginia+Pkwy+McKinney+TX!5e0!3m2!1sen!2sus!4v1",
    hours: [
      { day: "Monday", time: "8:00 AM – 5:00 PM" },
      { day: "Tuesday", time: "8:00 AM – 5:00 PM" },
      { day: "Wednesday", time: "9:00 AM – 5:00 PM" },
      { day: "Thursday", time: "8:00 AM – 5:00 PM" },
      { day: "Friday", time: "7:30 AM – 4:00 PM" },
      { day: "Saturday", time: "Closed" },
      { day: "Sunday", time: "Closed" },
    ],
    description:
      "Our McKinney location is conveniently located on Virginia Parkway, offering full-service podiatric care including in-office X-ray and minor surgical procedures.",
  },
  {
    id: "prosper",
    name: "Prosper Office",
    address: "301 North Preston Road, Suite A",
    city: "Prosper",
    state: "TX",
    zip: "75078",
    phone: "(972) 542-2155",
    mapUrl: "https://maps.google.com/?q=301+North+Preston+Road+Suite+A+Prosper+TX+75078",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3339.5!2d-96.8!3d33.24!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s301+N+Preston+Rd+Prosper+TX!5e0!3m2!1sen!2sus!4v1",
    hours: [
      { day: "Monday", time: "8:00 AM – 5:00 PM" },
      { day: "Tuesday", time: "Closed" },
      { day: "Wednesday", time: "8:00 AM – 5:00 PM" },
      { day: "Thursday", time: "8:00 AM – 5:00 PM" },
      { day: "Friday", time: "8:00 AM – 3:30 PM" },
      { day: "Saturday", time: "Closed" },
      { day: "Sunday", time: "Closed" },
    ],
    description:
      "Our Prosper office is located on Preston Road, just North of 1st Street, providing the same excellent podiatric care closer to the Prosper and Celina communities.",
  },
];

export const DOCTORS = [
  {
    id: "dr-christopher-witt",
    name: "Dr. Christopher S. Witt",
    credentials: "DPM, FACFAS",
    title: "Board-Certified Podiatrist",
    image: "/images/dr-witt.jpg",
    bio: "Dr. Witt is a board-certified podiatrist and Fellow of the American College of Foot and Ankle Surgeons. He earned his degree in Cell and Molecular Biology from Missouri State University and his doctorate from the Scholl College of Podiatric Medicine. He completed his surgical residency at Mt. Sinai Medical Center and Lovell Federal Health Care Center.",
    specialties: [
      "Foot & Ankle Surgery",
      "Sports Medicine",
      "Reconstructive Surgery",
      "Diabetic Foot Care",
    ],
    education: [
      "Missouri State University — B.S. Cell & Molecular Biology",
      "Scholl College of Podiatric Medicine — DPM",
    ],
    residency: "Mt. Sinai Medical Center / Lovell Federal Health Care Center",
    certifications: [
      "American Board of Foot and Ankle Surgery (ABFAS)",
      "American Board of Podiatric Medicine (ABPM)",
      "Fellow, American College of Foot and Ankle Surgeons (FACFAS)",
    ],
    joinedYear: 2017,
  },
  {
    id: "dr-melissa-sgro",
    name: "Dr. Melissa Sgro",
    credentials: "DPM",
    title: "Board-Certified Podiatrist",
    image: "/images/dr-sgro.jpg",
    bio: "Dr. Sgro is a board-certified podiatrist with a focus on preventive and regenerative podiatric medicine. She graduated with a Biology degree from SUNY Oneonta and earned her doctorate from Barry University School of Podiatric Medicine. She completed her residency at Long Island Jewish Medical Center where she served as Chief Resident, and was the first female podiatrist with privileges at NY-Presbyterian/Weill Cornell.",
    specialties: [
      "Preventive Podiatric Medicine",
      "Regenerative Therapies",
      "Women's Foot Health",
      "Pediatric Podiatry",
    ],
    education: [
      "SUNY Oneonta — B.S. Biology",
      "Barry University School of Podiatric Medicine — DPM",
    ],
    residency: "Long Island Jewish Medical Center (Chief Resident)",
    certifications: ["American Board of Podiatric Medicine (ABPM)"],
    joinedYear: 2020,
  },
  {
    id: "dr-garrett-nelson",
    name: "Dr. Garrett D. Nelson",
    credentials: "DPM",
    title: "Podiatrist",
    image: "/images/dr-nelson.jpg",
    bio: "Dr. Nelson brings a fresh, athletic perspective to podiatric medicine. A multi-sport athlete from Nebraska, Dr. Nelson understands the demands that active lifestyles place on your feet and ankles. He is passionate about getting patients back to the activities they love through both conservative and surgical treatment options.",
    specialties: [
      "Sports-Related Injuries",
      "Ankle Sprains & Fractures",
      "Conservative Treatment",
      "Surgical Intervention",
    ],
    education: [],
    residency: "",
    certifications: [],
    joinedYear: 2023,
  },
];

export const STAFF = [
  {
    name: "Loren",
    role: "Medical Assistant",
    since: 2019,
    bio: "Loren has been in the podiatry field since 2014 and joined our team in 2019. She is dedicated to ensuring each patient feels comfortable and well-cared-for.",
  },
  {
    name: "Colleen",
    role: "Billing & Coding Specialist",
    since: 1999,
    bio: "Colleen has been with the practice since 1999, making her our longest-tenured team member. When she's not managing billing and coding, she's training for her next marathon — she's a four-time Boston Marathon finisher!",
  },
  {
    name: "Luz",
    role: "Medical Assistant",
    since: 2021,
    bio: "Luz grew up in Plano, TX and is currently pursuing further education. She brings warmth and genuine care to every patient interaction.",
  },
  {
    name: "Mariah",
    role: "Front Desk Coordinator",
    since: 2023,
    bio: "Mariah joined the team in 2023 and is the first friendly face you'll see when you walk through our doors. She keeps our office running smoothly.",
  },
];

export const SERVICES = [
  {
    id: "heel-pain-plantar-fasciitis",
    name: "Heel Pain & Plantar Fasciitis",
    shortName: "Heel Pain",
    icon: "Footprints",
    description:
      "Plantar fasciitis is the most common cause of heel pain. Our podiatrists use advanced diagnostics and treatments including custom orthotics, shockwave therapy (EPAT), and laser therapy to get you back on your feet.",
    symptoms: [
      "Sharp pain in the bottom of the heel",
      "Pain that is worse in the morning or after rest",
      "Pain that increases after prolonged standing",
      "Stiffness in the arch of the foot",
    ],
    treatments: [
      "Custom orthotic devices",
      "Physical therapy and stretching",
      "EPAT shockwave therapy",
      "K-Laser cold laser therapy",
      "Corticosteroid injections",
      "Night splints",
    ],
    faq: [
      {
        question: "What causes plantar fasciitis?",
        answer:
          "Plantar fasciitis is caused by inflammation of the plantar fascia — the thick band of tissue connecting your heel bone to your toes. It's often caused by repetitive stress, improper footwear, obesity, or tight calf muscles.",
      },
      {
        question: "How long does plantar fasciitis take to heal?",
        answer:
          "Most cases improve within 6-12 months with conservative treatment. Our advanced therapies like EPAT and cold laser can accelerate healing significantly.",
      },
      {
        question: "Do I need surgery for heel pain?",
        answer:
          "Surgery is rarely needed. Over 90% of our heel pain patients find relief through conservative treatments. We always exhaust non-surgical options first.",
      },
    ],
  },
  {
    id: "bunions",
    name: "Bunion Treatment",
    shortName: "Bunions",
    icon: "Bone",
    description:
      "Bunions are misaligned big toe joints that become swollen and tender. We offer both conservative management and minimally invasive surgical correction when needed.",
    symptoms: [
      "Bony bump at the base of the big toe",
      "Swelling, redness, or soreness around the joint",
      "Big toe angling toward other toes",
      "Pain that limits shoe choices",
    ],
    treatments: [
      "Padding and taping",
      "Custom orthotics",
      "Anti-inflammatory medications",
      "Bunion splints",
      "Minimally invasive bunion surgery",
    ],
    faq: [
      {
        question: "Can bunions be treated without surgery?",
        answer:
          "Yes! Many bunions can be managed with custom orthotics, proper footwear, padding, and anti-inflammatory treatments. Surgery is only recommended when conservative measures fail to provide adequate relief.",
      },
      {
        question: "What causes bunions?",
        answer:
          "Bunions are often hereditary, but tight or narrow shoes, flat feet, and arthritis can accelerate their development.",
      },
    ],
  },
  {
    id: "diabetic-foot-care",
    name: "Diabetic Foot Care",
    shortName: "Diabetic Care",
    icon: "Heart",
    description:
      "Diabetes can lead to serious foot complications including neuropathy, poor circulation, and slow-healing wounds. Our team provides comprehensive diabetic foot exams and preventive care to protect your feet.",
    symptoms: [
      "Numbness or tingling in feet",
      "Slow-healing sores or wounds",
      "Changes in skin color or temperature",
      "Thickened, discolored toenails",
    ],
    treatments: [
      "Comprehensive diabetic foot exams",
      "Wound care management",
      "Custom diabetic shoes and inserts",
      "Neuropathy treatment with MicroVas therapy",
      "Patient education and prevention",
    ],
    faq: [
      {
        question: "How often should diabetic patients see a podiatrist?",
        answer:
          "We recommend diabetic patients have a comprehensive foot exam at least once a year, or more frequently if you have neuropathy, poor circulation, or a history of foot ulcers.",
      },
      {
        question: "What is diabetic neuropathy?",
        answer:
          "Diabetic neuropathy is nerve damage caused by high blood sugar levels. It typically affects the feet first, causing numbness, tingling, or burning pain. This loss of sensation makes it critical to inspect your feet daily.",
      },
    ],
  },
  {
    id: "ankle-sprains-fractures",
    name: "Ankle Sprains & Fractures",
    shortName: "Ankle Injuries",
    icon: "Activity",
    description:
      "Ankle sprains and fractures are caused by unnatural twisting or force on the ankle. We provide prompt diagnosis with in-office X-ray and comprehensive treatment plans to ensure proper healing and prevent re-injury.",
    symptoms: [
      "Sudden pain after twisting the ankle",
      "Swelling and bruising",
      "Difficulty bearing weight",
      "Instability or giving way",
    ],
    treatments: [
      "In-office X-ray for immediate diagnosis",
      "Immobilization with braces or walking boots",
      "Physical therapy",
      "RICE protocol (Rest, Ice, Compression, Elevation)",
      "Surgical repair for severe fractures",
    ],
    faq: [
      {
        question: "How do I know if my ankle is sprained or broken?",
        answer:
          "Both can cause pain and swelling, but fractures typically involve more severe pain, inability to bear weight, and visible deformity. We provide in-office X-rays for immediate diagnosis.",
      },
    ],
  },
  {
    id: "ingrown-toenails",
    name: "Ingrown Toenail Treatment",
    shortName: "Ingrown Toenails",
    icon: "Scissors",
    description:
      "Ingrown toenails occur when the nail grows into the surrounding skin, causing pain, redness, and potential infection. We offer quick, effective in-office procedures for lasting relief.",
    symptoms: [
      "Pain and tenderness along the nail border",
      "Redness and swelling around the toenail",
      "Drainage or pus (if infected)",
      "Overgrowth of skin around the nail",
    ],
    treatments: [
      "In-office nail avulsion (partial or complete)",
      "Chemical matrixectomy for permanent correction",
      "Antibiotic treatment for infections",
      "Patient education on proper nail trimming",
    ],
    faq: [
      {
        question: "Is ingrown toenail removal painful?",
        answer:
          "We use local anesthesia so the procedure itself is painless. Most patients experience minimal discomfort during recovery and can return to normal activities within a day or two.",
      },
    ],
  },
  {
    id: "toenail-fungus",
    name: "Toenail Fungus Treatment",
    shortName: "Toenail Fungus",
    icon: "Droplets",
    description:
      "Fungal toenail infections cause discolored, thickened, and brittle nails. We offer advanced treatment options including laser therapy and topical medications.",
    symptoms: [
      "Thickened, discolored nails (yellow, brown, or white)",
      "Brittle, crumbly, or ragged nails",
      "Distorted nail shape",
      "Mild odor from the affected nail",
    ],
    treatments: [
      "Topical antifungal medications",
      "Oral antifungal therapy",
      "Laser treatment for nail fungus",
      "Nail debridement",
      "Prevention strategies",
    ],
    faq: [
      {
        question: "How effective is laser treatment for toenail fungus?",
        answer:
          "Laser treatment shows improvement in over 80% of patients. It works by targeting the fungus beneath the nail without damaging surrounding tissue. Multiple sessions may be needed for optimal results.",
      },
    ],
  },
  {
    id: "flat-feet",
    name: "Flat Feet Treatment",
    shortName: "Flat Feet",
    icon: "ArrowDown",
    description:
      "Flat feet (fallen arches) can cause pain in the feet, ankles, knees, and even the lower back. Our podiatrists design custom orthotic solutions and treatment plans to provide arch support and relieve symptoms.",
    symptoms: [
      "Feet that tire easily",
      "Pain in the arches, heels, or ankles",
      "Swelling along the inner ankle",
      "Difficulty standing on tiptoes",
    ],
    treatments: [
      "Custom orthotic devices",
      "Supportive footwear recommendations",
      "Physical therapy exercises",
      "Ankle bracing",
      "Reconstructive surgery (severe cases)",
    ],
    faq: [
      {
        question: "Are flat feet serious?",
        answer:
          "Flat feet are common and don't always cause problems. However, when they cause pain or affect your gait, treatment can prevent issues from developing in your ankles, knees, hips, and back.",
      },
    ],
  },
  {
    id: "hammertoes",
    name: "Hammertoe Correction",
    shortName: "Hammertoes",
    icon: "Hand",
    description:
      "Hammertoes are toe deformities where the middle joint bends abnormally. We treat hammertoes with conservative approaches and, when necessary, surgical correction.",
    symptoms: [
      "Abnormal bend in the middle joint of a toe",
      "Pain or irritation when wearing shoes",
      "Corns or calluses on the top of the toe",
      "Difficulty moving the affected toe",
    ],
    treatments: [
      "Toe pads and cushions",
      "Proper footwear guidance",
      "Custom orthotics",
      "Toe exercises and stretching",
      "Surgical correction",
    ],
    faq: [
      {
        question: "Can hammertoes be fixed without surgery?",
        answer:
          "In early stages, hammertoes can often be managed with proper footwear, padding, and exercises. Once the toe becomes rigid and fixed, surgery may be necessary.",
      },
    ],
  },
  {
    id: "corns-calluses",
    name: "Corns & Calluses",
    shortName: "Corns & Calluses",
    icon: "Circle",
    description:
      "Corns and calluses are thickened areas of skin caused by friction or pressure. While they may seem minor, they can cause significant pain and may indicate underlying biomechanical issues.",
    symptoms: [
      "Thick, hardened areas of skin",
      "Bumpy or raised patches",
      "Tenderness or pain under the skin",
      "Flaky, dry, or waxy skin",
    ],
    treatments: [
      "Professional debridement",
      "Custom orthotics to reduce pressure",
      "Padding and cushioning",
      "Footwear modifications",
      "Addressing underlying structural causes",
    ],
    faq: [],
  },
  {
    id: "athletes-foot",
    name: "Athlete's Foot Treatment",
    shortName: "Athlete's Foot",
    icon: "Zap",
    description:
      "Athlete's foot is a fungal infection that causes itching, burning, and cracked skin between the toes and on the soles. We provide effective treatments and prevention strategies.",
    symptoms: [
      "Itching and burning between toes",
      "Red, scaly, or peeling skin",
      "Cracked or blistered skin",
      "Stinging or burning sensation",
    ],
    treatments: [
      "Prescription antifungal medications",
      "Topical treatments",
      "Foot hygiene education",
      "Prevention strategies",
    ],
    faq: [],
  },
  {
    id: "warts",
    name: "Plantar Warts",
    shortName: "Warts",
    icon: "Target",
    description:
      "Plantar warts are caused by the HPV virus and grow on the soles of the feet. They can be painful and persistent. We offer multiple effective treatment options.",
    symptoms: [
      "Hard, grainy growth on the sole of the foot",
      "Pain or tenderness when walking",
      "Black pinpoints (clotted blood vessels)",
      "Lesion that interrupts normal skin lines",
    ],
    treatments: [
      "Cryotherapy (freezing)",
      "Topical prescription treatments",
      "Laser therapy",
      "Surgical excision (stubborn cases)",
    ],
    faq: [],
  },
  {
    id: "custom-orthotics",
    name: "Custom Orthotic Devices",
    shortName: "Custom Orthotics",
    icon: "Layers",
    description:
      "Custom orthotics are prescription medical devices designed to support and comfort your feet. Unlike store-bought insoles, our custom orthotics are crafted from precise molds of your feet to address your specific biomechanical needs.",
    symptoms: [],
    treatments: [
      "Biomechanical assessment",
      "Digital or plaster casting",
      "Custom fabrication",
      "Follow-up fitting and adjustments",
    ],
    faq: [
      {
        question: "How long do custom orthotics last?",
        answer:
          "Quality custom orthotics typically last 2-5 years depending on usage and activity level. We recommend having them evaluated annually during your regular foot exam.",
      },
      {
        question: "Are custom orthotics covered by insurance?",
        answer:
          "Many insurance plans cover custom orthotics with a prescription. Our insurance liaisons can verify your coverage before your appointment.",
      },
    ],
  },
];

export const SPECIALTY_THERAPIES = [
  {
    id: "cold-laser-therapy",
    name: "K-Laser Cold Laser Therapy",
    shortName: "Cold Laser Therapy",
    description:
      "K-Laser therapy uses specific wavelengths of light to stimulate cellular regeneration, reduce inflammation, and accelerate healing. This painless, non-invasive treatment is effective for a wide range of foot and ankle conditions.",
    benefits: [
      "Reduces pain and inflammation",
      "Accelerates tissue repair",
      "Improves circulation",
      "No side effects or downtime",
      "FDA-cleared treatment",
    ],
    conditions: [
      "Plantar fasciitis",
      "Neuropathy",
      "Tendonitis",
      "Arthritis",
      "Post-surgical healing",
    ],
  },
  {
    id: "shockwave-therapy-epat",
    name: "EPAT Shockwave Therapy",
    shortName: "Shockwave Therapy",
    description:
      "Extracorporeal Pulse Activation Technology (EPAT) uses pressure waves to stimulate the body's natural healing process. It's particularly effective for chronic heel pain, tendon issues, and plantar fasciitis that hasn't responded to other treatments.",
    benefits: [
      "Non-invasive — no surgery needed",
      "No anesthesia required",
      "Quick treatment sessions (5-10 minutes)",
      "Over 80% patient satisfaction",
      "Minimal to no downtime",
    ],
    conditions: [
      "Chronic plantar fasciitis",
      "Achilles tendonitis",
      "Heel spurs",
      "Chronic musculoskeletal pain",
    ],
  },
  {
    id: "microvas-therapy",
    name: "MicroVas Therapy",
    shortName: "MicroVas Therapy",
    description:
      "MicroVas therapy uses electrical stimulation to improve blood flow to the lower extremities. It's especially beneficial for patients with diabetic neuropathy, poor circulation, and chronic pain or swelling in the feet and legs.",
    benefits: [
      "Improves microcirculation",
      "Reduces neuropathy symptoms",
      "Decreases swelling and edema",
      "Non-invasive and painless",
      "Helps prevent diabetic foot complications",
    ],
    conditions: [
      "Diabetic neuropathy",
      "Peripheral vascular disease",
      "Chronic swelling/edema",
      "Post-surgical recovery",
    ],
  },
];

export const SERVICE_AREAS = [
  "McKinney",
  "Prosper",
  "Frisco",
  "Allen",
  "Fairview",
  "Little Elm",
  "Plano",
  "Aubrey",
  "Celina",
  "Melissa",
  "Anna",
  "Princeton",
  "Farmersville",
  "Van Alstyne",
  "Sherman",
  "Denison",
];

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    location: "McKinney, TX",
    rating: 5,
    text: "Dr. Witt is superb! He's super friendly, always on time, and takes the time to explain everything. I came in for heel pain and within a few weeks of treatment, I was pain-free.",
    service: "Heel Pain Treatment",
  },
  {
    name: "James R.",
    location: "Prosper, TX",
    rating: 5,
    text: "Dr. Sgro is very thorough with her treatment plans. She explained all my options for my bunions and I appreciated that she tried conservative treatment first. Wonderful bedside manner!",
    service: "Bunion Treatment",
  },
  {
    name: "Maria L.",
    location: "Frisco, TX",
    rating: 5,
    text: "The entire staff is amazing. From the front desk to the back, everyone makes you feel comfortable. Dr. Lloyd was thorough, knowledgeable, efficient and friendly. Highly recommend!",
    service: "General Podiatry",
  },
  {
    name: "David K.",
    location: "Allen, TX",
    rating: 5,
    text: "I was dreading having to get my ingrown toenail removed, but the team made it so easy. Quick, painless, and I was back to normal activities the next day.",
    service: "Ingrown Toenail",
  },
  {
    name: "Linda P.",
    location: "Celina, TX",
    rating: 5,
    text: "As a diabetic, finding the right podiatrist is critical. Advanced Foot and Ankle Center provides excellent preventive care. They caught an issue early that could have been serious.",
    service: "Diabetic Foot Care",
  },
  {
    name: "Robert T.",
    location: "Plano, TX",
    rating: 5,
    text: "I avoided surgery thanks to the great treatment plan from Dr. Sgro. The EPAT shockwave therapy worked wonders for my chronic plantar fasciitis. Can't recommend enough!",
    service: "Shockwave Therapy",
  },
];

export const FOOT_STORE_PRODUCTS = [
  {
    category: "Pain Relief",
    items: [
      "Topical pain creams",
      "Neuropathy relief products",
      "Arch support insoles",
      "Heel cushions and cups",
    ],
  },
  {
    category: "Skin & Nail Care",
    items: [
      "Emollients and skin rehydrators",
      "Anti-fungal treatments",
      "Cracked heel repair",
      "Nail care kits",
    ],
  },
  {
    category: "Foot Comfort",
    items: [
      "Anti-perspirants and deodorizers",
      "Toe pads and cushions",
      "Bunion and hammertoe splints",
      "Compression socks",
    ],
  },
  {
    category: "Footwear",
    items: [
      "Aetrex shoes and sandals",
      "Diabetic-friendly footwear",
      "Custom orthotic-ready shoes",
      "Athletic footwear with proper support",
    ],
  },
  {
    category: "Wound Care",
    items: [
      "Wound gel and dressings",
      "Antibacterial sprays",
      "Protective padding",
      "Blister care products",
    ],
  },
];

export const BLOG_POSTS = [
  {
    id: "what-is-shockwave-therapy-epat",
    title: "What Is Shockwave Therapy (EPAT) and How Does It Work?",
    excerpt:
      "Learn how EPAT shockwave therapy uses pressure waves to stimulate healing for chronic heel pain, tendonitis, and other musculoskeletal conditions.",
    date: "2024-11-15",
    category: "Treatments",
    readTime: "5 min read",
  },
  {
    id: "microvas-therapy-pain-swelling-neuropathy",
    title: "MicroVas Therapy for Pain, Swelling, and Neuropathy",
    excerpt:
      "Discover how MicroVas therapy improves circulation and reduces neuropathy symptoms for diabetic patients and those with chronic foot pain.",
    date: "2024-09-20",
    category: "Treatments",
    readTime: "4 min read",
  },
  {
    id: "using-laser-therapy-decrease-pain",
    title: "Using Laser Therapy to Decrease Pain, Inflammation, and Swelling",
    excerpt:
      "K-Laser cold laser therapy offers a painless, non-invasive solution for reducing inflammation and accelerating healing in foot and ankle conditions.",
    date: "2024-08-10",
    category: "Treatments",
    readTime: "4 min read",
  },
  {
    id: "diabetic-foot-care-essentials",
    title: "Essential Diabetic Foot Care: A Complete Guide",
    excerpt:
      "Understanding why diabetic foot care is critical and what you can do daily to prevent serious complications like ulcers and infections.",
    date: "2024-07-05",
    category: "Patient Education",
    readTime: "6 min read",
  },
  {
    id: "when-to-see-podiatrist-heel-pain",
    title: "When Should You See a Podiatrist for Heel Pain?",
    excerpt:
      "Heel pain is one of the most common foot complaints. Learn when home remedies aren't enough and it's time to seek professional treatment.",
    date: "2024-06-12",
    category: "Patient Education",
    readTime: "3 min read",
  },
  {
    id: "choosing-right-shoes-foot-health",
    title: "Choosing the Right Shoes for Your Foot Health",
    excerpt:
      "Your shoes matter more than you think. Learn how to choose footwear that supports your feet and prevents common problems like bunions and plantar fasciitis.",
    date: "2024-05-18",
    category: "Lifestyle",
    readTime: "4 min read",
  },
];

export const INSURANCE_INFO = {
  accepted: [
    "Aetna",
    "Blue Cross Blue Shield",
    "Cigna",
    "Humana",
    "Medicare",
    "United Healthcare",
    "Most PPO plans",
    "Most HMO plans (with referral)",
    "Workers' Compensation",
  ],
  notes: [
    "Copayments, co-insurance, and deductibles are due at the time of service.",
    "HMO patients must obtain a referral from their primary care physician before their visit.",
    "Our dedicated insurance liaisons will help verify your coverage before your appointment.",
    "We accept checks (a $50 fee applies for returned checks).",
    "Accounts more than 60 days past due are subject to a $10/month re-billing charge.",
  ],
};

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Why Choose Us", href: "/about" },
      { label: "Our Doctors", href: "/doctors" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Heel Pain & Plantar Fasciitis", href: "/services/heel-pain-plantar-fasciitis" },
      { label: "Bunion Treatment", href: "/services/bunions" },
      { label: "Diabetic Foot Care", href: "/services/diabetic-foot-care" },
      { label: "Custom Orthotics", href: "/services/custom-orthotics" },
      { label: "Advanced Therapies", href: "/services#advanced-therapies" },
    ],
  },
  {
    label: "Locations",
    href: "/locations",
    children: [
      { label: "All Locations", href: "/locations" },
      { label: "McKinney Office", href: "/locations/mckinney" },
      { label: "Prosper Office", href: "/locations/prosper" },
    ],
  },
  {
    label: "Patients",
    href: "/new-patients",
    children: [
      { label: "New Patients", href: "/new-patients" },
      { label: "Insurance", href: "/insurance" },
      { label: "The Foot Store", href: "/foot-store" },
      { label: "Reviews", href: "/reviews" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
