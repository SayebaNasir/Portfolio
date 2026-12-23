export const profile = {
  name: "Sayeba Nasir",
  role: "Full-Stack MERN Developer & ML Researcher",
  tagline:
    "B.Sc. in Computer Science & Engineering graduate from BRAC University building full-stack MERN applications with real-time messaging, demo online payment integration, and map-based search, alongside machine learning research on NLP, federated learning, and spiking neural networks.",
  location: "Dhaka, Bangladesh",
  email: "sayebanasir07@gmail.com",
  phone: "01713624549",
  linkedin: "https://www.linkedin.com/in/sayebanasir/",
  github: "https://github.com/SayebaNasir",
  facebook: "https://www.facebook.com/sayebaaa.n",
  whatsapp: "https://wa.me/sayebanasir?s=p",
  dob: "25 September 2003",
  availability: "Interested in MERN Developer & Software Engineering related opportunities",
};

export const education = [
  {
    institution: "BRAC University",
    location: "Dhaka, Bangladesh",
    degree: "Bachelor of Science in Computer Science and Engineering",
    period: "Fall 2022 – Summer 2026",
    grade: "CGPA: 3.41 / 4.00",
    coursework: [
      "Operating Systems",
      "Database Systems",
      "Computer Interfacing",
      "Systems Analysis and Design",
      "Neural Networks",
      "Machine Learning",
      "VLSI Design",
      "Compiler Design",
    ],
  },
  {
    institution: "Birshrestha Noor Mohammad Public College",
    location: "Peelkhana, Dhaka, Bangladesh",
    degree: "Higher Secondary Certificate (HSC), Science Group",
    period: "2021",
    grade: "GPA: 5.00 / 5.00",
    coursework: [],
  },
  {
    institution: "Birshrestha Noor Mohammad Public College",
    location: "Peelkhana, Dhaka, Bangladesh",
    degree: "Secondary School Certificate (SSC), Science Group",
    period: "2019",
    grade: "GPA: 5.00 / 5.00",
    coursework: [],
  },
];

export const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "C", "Verilog"],
  },
  {
    title: "Web Development",
    skills: [
      "MongoDB",
      "Mongoose",
      "Express.js",
      "React",
      "Node.js",
      "Vite",
      "Tailwind CSS",
      "REST APIs",
      "API Testing",
      "Socket.IO",
      "Leaflet",
      "SSLCommerz",
      "Nodemailer",
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      "CNNs",
      "GNNs",
      "Autoencoders",
      "Transformers",
      "LSTMs",
      "NLP (BERT, BanglaBERT)",
      "Federated Learning",
      "Spiking Neural Networks",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "MongoDB Atlas",
      "Figma",
      "Flex",
      "Bison",
      "Quartus II",
      "Emu8086",
      "PyOpenGL",
      "LaTeX",
    ],
  },
  {
    title: "Spoken Languages",
    skills: ["Bangla (Native)", "English (Professional)"],
  },
];

export const projects = [
  {
    title: "GridPulse – EV Charging Network Operations Dashboard",
    period: "Fall 2026",
    category: "Full-Stack",
    liveUrl: "https://gridpulsebysn.vercel.app/",
    githubUrl: "https://github.com/SayebaNasir/GridPulse",
    images: [
      "/projects/gridpulse-2.png",
      "/projects/gridpulse-3.png",
      "/projects/gridpulse-4.png",
      "/projects/gridpulse-5.png",
      "/projects/gridpulse-6.png",
      "/projects/gridpulse-1.png",
    ],
    summary:
      "An EV charging network operations dashboard for monitoring Dhaka stations, prioritizing faults, comparing performance, and exploring charging demand.",
    highlights: [
      "Presents network health for 40 charging stations across 8 areas, with station status and urgent faults prioritized for dispatch.",
      "Compares weekly revenue, energy use, and charging sessions, with filters for time periods and areas.",
      "Includes a demand map and station details with charger status, energy trends, and technician tickets.",
    ],
    tech: ["React", "Vite", "Lucide"],
  },
  {
    title: "FixNest – Multiple Home Services Marketplace",
    period: "Summer 2026",
    category: "Full-Stack",
    liveUrl: "https://fixnest-mauve.vercel.app",
    githubUrl: "https://github.com/SayebaNasir/FIXNEST",
    image: "/projects/fixnest.jpg",
    summary:
      "A deployed MERN home-services marketplace with role-based dashboards for homeowners, service providers, and admins.",
    highlights: [
      "Designed interconnected UI modules in Figma as part of a team, then built them as a deployed MERN application (React, Vite, Tailwind CSS, Node/Express, MongoDB).",
      "Delivered a complete booking flow including booking, rescheduling, cancellation, and reviews.",
      "Added real-time chat and notifications with Socket.IO, map-based provider search with Leaflet, SSLCommerz sandbox payments, and email notifications via Nodemailer.",
      "Secured the platform with JWT authentication and bcrypt password hashing; collaborated through feature branches in Git.",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Socket.IO", "Leaflet", "SSLCommerz"],
  },
  {
    title: "Multi-Genre Music Generation (Neural Networks)",
    period: "Spring 2026",
    category: "Machine Learning",
    liveUrl: null,
    summary:
      "Deep learning music generation pipelines trained on the MAESTRO and Lakh MIDI datasets.",
    highlights: [
      "Built music generation pipelines using an LSTM Autoencoder, a VAE, and a Transformer Decoder.",
      "Contributed the Transformer Decoder and RLHF fine-tuning tasks, and co-authored the project survey.",
    ],
    tech: ["Python", "PyTorch", "Transformer Decoder", "LSTM Autoencoder", "VAE", "RLHF", "MIDI"],
  },
  {
    title: "BlingSpot – Full-Stack E-Commerce Web Application",
    period: "Fall 2025",
    category: "Full-Stack",
    liveUrl: "https://blingspotbysn.vercel.app",
    image: "/projects/blingspot.jpg",
    summary:
      "Full-stack jewellery and accessories e-commerce store built on the MERN stack.",
    highlights: [
      "Built with a React (Vite) client and a separate Node/Express server connected to MongoDB Atlas.",
      "Implemented JWT authentication and automated email sending.",
    ],
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB Atlas", "JWT"],
  },
  {
    title: "Local Event Booking System in 8086 Assembly",
    period: "Fall 2025",
    category: "Systems",
    liveUrl: null,
    githubUrl: "https://github.com/SayebaNasir/CSE341-MICROPROCESSORS",
    images: ["/projects/assembly-1.jpg", "/projects/assembly-2.jpg", "/projects/assembly-3.jpg"],
    summary:
      "Console-based event booking system written in 8086 Assembly (DOS interrupts, no libraries) and built/run in Emu8086.",
    highlights: [
      "Optional admin login with masked password to update ticket prices, ticket limits, and coupon discount %.",
      "Book up to 5 events (Concerts, Sports, Workshops) with ticket validation and add extras (Parking, Merchandise, VIP).",
      "Full cart modification: remove events, change quantities, or add/remove extras.",
      "Auto billing in BDT with 15% group discount on 3+ tickets plus optional coupon code and itemized bill confirmation.",
    ],
    tech: ["8086 Assembly", "Emu8086", "DOS Interrupts", "INT 21H"],
  },
  {
    title: "Rent A Ride – Vehicle Rental Web Application",
    period: "Summer 2025",
    category: "Full-Stack",
    liveUrl: "https://rentaride-one.vercel.app",
    githubUrl: "https://github.com/SayebaNasir/RENT-A-RIDE-CSE470-MERN-project-",
    image: "/projects/rentaride.jpg",
    summary:
      "Full-stack MERN vehicle rental application built as a Software Engineering course project.",
    highlights: [
      "Developed end-to-end vehicle browsing, booking, and management workflows using MongoDB, Express.js, React, and Node.js.",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    title: "3D Red Light, Green Light Game",
    period: "Spring 2025",
    category: "Graphics",
    liveUrl: null,
    githubUrl: "https://github.com/SayebaNasir/CSE423-PROJECT",
    images: ["/projects/rlgl-1.png", "/projects/rlgl-2.png"],
    summary:
      "A 3D game inspired by Mugunghwa from Squid Game built in Python with PyOpenGL and GLUT.",
    highlights: [
      "Developed interactive 3D graphics, movement mechanics, and game state logic as a group course project.",
    ],
    tech: ["Python", "PyOpenGL", "GLUT", "3D Graphics"],
  },
  {
    title: "Anywhere Door – Travel Planning & Database System",
    period: "Fall 2024",
    category: "Full-Stack",
    liveUrl: null,
    githubUrl: "https://github.com/SayebaNasir/ANYWHERE-DOOR-CSE370",
    images: [
      "/projects/ad-1.jpg",
      "/projects/ad-2.jpg",
      "/projects/ad-3.jpg",
      "/projects/ad-4.jpg",
      "/projects/ad-5.jpg",
      "/projects/ad-6.jpg",
      "/projects/ad-7.jpg",
    ],
    summary:
      "Relational database-backed travel planning web application (CSE370) for searching destinations, hotels, restaurants, tourist spots, and transport within budget.",
    highlights: [
      "Designed the relational schema diagram and built the user authentication (Sign In, Register, Logout), homepage, destination search, and train listings.",
      "Implemented MySQL CRUD operations (Selection, Insertion, Deletion) with PHP backend and email validation.",
      "Included role-based Admin Dashboard for user management alongside filterable Hotels, Restaurants, Tourist Spots, Bus, Train, and Flight pages.",
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS", "Database Systems"],
  },
];

export const research = [
  {
    title:
      "A Cross-Architecture Benchmark of Tree-Based and Neural Models for Intrusion Detection in Centralized and Federated Edge IoT Networks",
    type: "B.Sc. Thesis",
    period: "Summer 2026",
    description:
      "Benchmarking Decision Tree, XGBoost, spiking neural network (SNN), and ANN models for intrusion detection under a unified eight-class taxonomy across Edge-IIoTset, CICIDS2017, CICIoT2023, and ToN-IoT in centralized and federated (Dirichlet non-IID) training.",
    tags: ["Federated Learning", "Spiking Neural Networks", "XGBoost", "IoT Security", "Dirichlet non-IID"],
  },
  {
    title: "Suicide Ideation Detection from Social Media Text",
    type: "NLP Research",
    period: "Fall 2025",
    githubUrl: "https://github.com/SayebaNasir/CSE427-MACHINE_LEARNING/tree/main/Project",
    description:
      "Compared GloVe with classical ML models against fine-tuned BERT on a dataset of 232,074 Reddit posts. Extending the work with fuzzification on RoBERTa and BanglaBERT and additional Bangla datasets.",
    tags: ["BERT", "RoBERTa", "BanglaBERT", "NLP", "GloVe", "Fuzzification"],
  },
  {
    title: "Analog to Digital to Analog: Signal Conversion and Playback System",
    type: "Hardware & Signal Processing",
    period: "Fall 2025",
    image: "/research/ada-circuit.jpg",
    githubUrl: "https://github.com/SayebaNasir/CSE350_Analog-to-Digital-to-Analog-Signal-Conversion-and-Playback-System",
    demoUrl: "https://docs.google.com/document/d/1IeQAs8eVTFnFwpL1Un-VSusexwFW8yaANamj2wXUYRs/mobilebasic",
    description:
      "Hardware-level 3-bit Analog-to-Digital-to-Analog signal conversion pipeline built with discrete components: LM324 Flash ADC, SN74HC148 8-to-3 priority encoder, NOT-gate logic-level interfacing, R-2R ladder DAC, LM741 buffer, and low-pass reconstruction filter.",
    tags: ["Flash ADC", "R-2R DAC", "LM324", "LM741", "SN74HC148", "Signal Processing"],
  },
];

export const certifications = [
  {
    title: "Create Your First Python Program",
    issuer: "Coursera Project Network, UST",
    date: "August 2022",
    credentialUrl: "https://drive.google.com/file/d/1eiAME_rFRvEFP4WoUkZQZKaQQsIGqe0T/view",
  },
  {
    title: "Web Development Course",
    issuer: "BRAC University",
    date: "2023",
    credentialUrl: "https://drive.google.com/file/d/1XMdEfSUrqdMjFY_FeFh-8UoIJV_1gacA/view",
  },
  {
    title: "5th Place, Impectra National Quiz, Season 1",
    issuer: "Impectra",
    date: "2026",
    credentialUrl: null,
  },
];
