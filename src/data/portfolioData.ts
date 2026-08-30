import { Project, ServiceItem, TechnologyItem, PrincipleItem, ProcessItem } from '../types';
import profilePhotoImg from '../assets/images/profile_photo_1788074788435.jpg';

export const DEVELOPER_INFO = {
  name: "NAGHUL PRANAV",
  role: "Web Developer",
  tagline: "I BUILD DIGITAL EXPERIENCES THAT STAND OUT.",
  heroSubtext: "I create modern, responsive and interactive digital experiences that combine thoughtful design with powerful technology.",
  bio: "I’m a Web Developer passionate about creating modern, responsive and interactive digital experiences. I enjoy combining clean development, thoughtful UI/UX, creative design, 3D experiences and AI to turn ideas into engaging digital products.",
  portraitUrl: profilePhotoImg,
  email: "studiovc8@gmail.com",
  whatsapp: "https://wa.me/919342354428",
  whatsappNumber: "+91 9342354428",
  whatsappDisplay: "9342354428",
  github: "https://github.com/batman255",
  githubUsername: "batman255",
  linkedin: "https://linkedin.com/in/vc-studio",
  linkedinDisplay: "Vc Studio",
  status: "AVAILABLE FOR SELECT PROJECTS",
};

export const PROJECTS: Project[] = [
  {
    id: "automotive-3d",
    number: "01",
    category: "AUTOMOTIVE",
    title: "Automotive",
    subtitle: "Premium 3D Car Showroom",
    tagline: "Real-time 3D configurator with customizable materials and studio lighting.",
    description: "An immersive, WebGL-powered 3D showroom exploring dynamic vehicular geometry, metallic shaders, and real-time interactive camera pivots.",
    badge: "SELF-INITIATED CONCEPT",
    technologies: ["React", "Three.js", "React Three Fiber", "GLSL Shaders", "Tailwind CSS"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDokL7rkFtwqmdQlHukFBi1DResBcnMquSlBMf5CFYP1ZK4XU5CzUdqPZdakZqhFf9bRmTZ_wfyn68_3fPinCo9Y_mjRPZ5hgfB00zCThX8-OUbgjB-J6tp88Qfo9PyPRxbyKxneRo87USHuBM5EQlNmHVKUf3AEIGGvb8PA5spoa9d7lPJ3IP7YaAsHb9mLWgOEsfEZEylq_OiszCUmlHf_sQgc5A_GuS0kuDF19jm9Kx7v2j3PU1p",
    galleryImages: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "A self-initiated technical concept exploring how modern web technologies like WebGL and Three.js can replace static product catalogs with real-time, high-fidelity 3D vehicle customization experiences.",
    objective: "Engineered to test WebGL performance ceilings in browser environments, rendering multi-layered metallic car paint shaders, directional rim lighting, and smooth orbital camera controls without framerate drop.",
    designDirection: "Dark, minimalist architectural showroom aesthetic. High-contrast monochrome typography framed around precise vehicular geometry and cinematic studio spotlights.",
    uxApproach: "Zero cognitive load. Seamless drag-to-orbit navigation, intuitive paint color swatches with instant material reflection calculation, and dynamic spec breakdowns.",
    keyFeatures: [
      "Real-time 60fps WebGL rendering using custom PBR (Physically Based Rendering) materials",
      "Interactive multi-angle camera switching (Exterior, Interior cockpit, Aero aerodynamics)",
      "Dynamic metallic flake and clearcoat material customizer with live environment maps",
      "Responsive telemetry HUD displaying aerodynamic drag coefficients and simulated specs"
    ],
    finalExperience: "Demonstrated that rich 3D configurators can load rapidly and run smoothly on modern web browsers with responsive fallback for mobile touch controls."
  },
  {
    id: "fashion-ecommerce",
    number: "02",
    category: "FASHION",
    title: "Fashion",
    subtitle: "Luxury Fashion E-Commerce",
    tagline: "High-end editorial apparel showcase with kinetic typography and smooth micro-interactions.",
    description: "An editorial e-commerce interface blending avant-garde runway visuals with fluid layout transitions and high-performance product browsing.",
    badge: "SELF-INITIATED CONCEPT",
    technologies: ["React", "TypeScript", "Motion", "Tailwind CSS", "Vite"],
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7wHJxHjdbVNUJqRRzE597a4X_convw7ICurKgmAeiy4WSX3G9pEISARThB4_hP_PWoJzsgbBbRvD0NsZvKNPYZQt2h5Gw53PnmUnYBDBLOfIj_3kInq3qgVLXynatsrAqi2eZVUSHq7cUm7tJ3o_OTxCpNBr_2bmjQcZG-fwgDAg3v4w7_S8kqETOvZQCagSKhgPWXW4OAglYox2-lHn_1yaOsfMNu5MfXFyuSd2n4mp6owfFenpW",
    galleryImages: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "A concept store interface crafted to challenge traditional grid-based e-commerce layouts, infusing editorial magazine typography and smooth canvas reveals into the apparel shopping journey.",
    objective: "Explore fluid motion physics and image curtain reveals while preserving rapid browsing speed, accessible keyboard shopping states, and responsive checkout ergonomics.",
    designDirection: "Monochromatic editorial palette with high-contrast typography, generous negative space, stark architectural runway photography, and restrained electric violet micro-accents.",
    uxApproach: "Cursor-driven image reveals, gesture-based lookbook slider, magnetic item detail modals, and seamless cart state synchronization.",
    keyFeatures: [
      "Kinetic typography headers reacting smoothly to viewport scroll velocity",
      "Custom cursor-following image magnification and fabric texture inspection",
      "Instant multi-currency conversion preview and reactive filter pills",
      "Streamlined single-sheet bag drawer with animated quantity adjustments"
    ],
    finalExperience: "Created a refined, magazine-like shopping experience that balances artistic visual daring with frictionless transaction UX."
  },
  {
    id: "business-hardware",
    number: "03",
    category: "BUSINESS",
    title: "Business",
    subtitle: "Premium Hardware Business Website",
    tagline: "Industrial design showcase with precision CAD wireframes and technical data visualization.",
    description: "A precision-engineered corporate platform for next-generation computing hardware, featuring interactive exploded component views.",
    badge: "SELF-INITIATED CONCEPT",
    technologies: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Lucide React"],
    heroImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "A concept web architecture designed for advanced enterprise computing and hardware manufacturers seeking to communicate complex technical specs with clarity and aesthetic distinction.",
    objective: "Bridge the gap between dense engineering schematics and modern executive-level presentation through interactive 3D component breakdown and benchmark charts.",
    designDirection: "Sleek dark titanium surfaces, technical grid overlays, monospaced metadata callouts, and subtle glowing diode indicators.",
    uxApproach: "Hierarchical scroll storytelling guiding users from macroscopic enclosure aesthetics down into microscopic silicon substrate architecture.",
    keyFeatures: [
      "Exploded 3D view of internal circuitry and cooling vapor chambers on scroll",
      "Interactive thermal dissipation and performance benchmarking comparative matrix",
      "Dynamic spec sheet generator with instant PDF export preview",
      "Comprehensive enterprise RFQ (Request for Quote) interactive calculator"
    ],
    finalExperience: "Transformed dense hardware specifications into an engaging, visual narrative tailored for enterprise decision-makers and technology enthusiasts."
  },
  {
    id: "fitness-experience",
    number: "04",
    category: "FITNESS",
    title: "Fitness",
    subtitle: "Modern Fitness Experience",
    tagline: "Biometric tracking dashboard with real-time physiological telemetry and training protocols.",
    description: "A high-performance digital wellness web platform emphasizing telemetry visualization, workout choreography, and responsive metrics tracking.",
    badge: "SELF-INITIATED CONCEPT",
    technologies: ["React", "TypeScript", "Motion", "Tailwind CSS", "REST APIs"],
    heroImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "A self-initiated application prototype exploring athletic performance interfaces, real-time biometric metrics, and structured strength programming.",
    objective: "Design a focused, high-contrast dark interface optimized for gym environments and mobile athlete workflows without visual clutter.",
    designDirection: "High-contrast tactical dark mode, vibrant functional status rings, bold athletic typography, and sharp micro-dividers.",
    uxApproach: "Fast-tap navigation, oversized numerical timers readable from distance, and intuitive workout split organization.",
    keyFeatures: [
      "Interactive workout regimen builder with real-time volume and recovery calculations",
      "Biometric heart rate zone visualizer with smooth animated waveforms",
      "Custom interval timer featuring audio-visual pulse synchronization",
      "Progressive overload tracking charts with local state persistence"
    ],
    finalExperience: "Delivered a clean, distraction-free fitness companion demonstrating responsive mobile ergonomics and reactive state management."
  },
  {
    id: "technology-ai",
    number: "05",
    category: "TECHNOLOGY",
    title: "Technology",
    subtitle: "AI Technology Experience",
    tagline: "Interactive neural network canvas exploring autonomous AI agents and conversational interfaces.",
    description: "An experimental web portal showcasing generative AI interfaces, neural particle matrices, and low-latency prompt interaction paradigms.",
    badge: "SELF-INITIATED CONCEPT",
    technologies: ["React", "Three.js", "TypeScript", "REST APIs", "Tailwind CSS"],
    heroImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "A technical exploratory platform built to visualize complex AI model interactions, latent space embeddings, and generative token streaming on the web.",
    objective: "Craft an interactive, futuristic interface that demystifies neural network processing while providing a tactile playground for web developers.",
    designDirection: "Deep obsidian backdrop illuminated by electric violet nodal connections, translucent glassmorphic inspection cards, and glowing vector paths.",
    uxApproach: "Node-based canvas interaction, smooth conversational message streaming, and real-time parameter tuning sliders.",
    keyFeatures: [
      "Interactive 3D particle neural graph responding dynamically to user query input",
      "Real-time token generation stream simulator with syntax highlighting",
      "Embedding dimension visualizer utilizing WebGL point clouds",
      "Clean prompt parameter inspector (Temperature, Top-K, Context Window)"
    ],
    finalExperience: "Illustrated the seamless fusion of creative coding, 3D WebGL visuals, and modern AI interface design."
  }
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "WEB DESIGN & DEVELOPMENT",
    description: "Building responsive, modern, and high-performance websites using modern component architectures, clean semantic markup, and reliable engineering standards.",
    deliverables: ["Single Page Applications (SPAs)", "Custom Web Applications", "Responsive Layouts", "Clean & Maintainable Code"],
    iconName: "Code2"
  },
  {
    number: "02",
    title: "INTERACTIVE & 3D WEBSITES",
    description: "Creating engaging WebGL and 3D web experiences using Three.js and React Three Fiber to bring products, concepts, and ideas to life with interactive depth.",
    deliverables: ["Three.js / WebGL Scenes", "3D Product Configurator Concepts", "Interactive Micro-animations", "Shader Effects & Particles"],
    iconName: "Boxes"
  },
  {
    number: "03",
    title: "E-COMMERCE",
    description: "Developing modern, conversion-focused online shopping experiences with frictionless navigation, interactive product showcases, and responsive carts.",
    deliverables: ["Custom Storefront Concepts", "Product Detail Experience", "Fluid Filter & Search Systems", "Mobile Checkout Ergonomics"],
    iconName: "ShoppingBag"
  },
  {
    number: "04",
    title: "UI / UX DESIGN",
    description: "Designing intuitive user interfaces in Figma with a focus on typography hierarchy, intentional spacing, design systems, and user empathy.",
    deliverables: ["Wireframing & Prototyping", "Design Systems in Figma", "Interaction Choreography", "Accessibility & Usability Audits"],
    iconName: "Layout"
  },
  {
    number: "05",
    title: "AI-POWERED WEB EXPERIENCES",
    description: "Integrating modern AI capabilities, conversational flows, and intelligent web interfaces to build smart, helpful digital tools.",
    deliverables: ["AI Interface Prototyping", "REST API Integrations", "Interactive Prompt Workflows", "Dynamic Content Generation"],
    iconName: "Sparkles"
  },
  {
    number: "06",
    title: "VIDEO EDITING",
    description: "Crafting polished digital video cuts, product demo reels, and dynamic motion teasers that complement digital web launches.",
    deliverables: ["Product Motion Teasers", "UI Demo Walkthroughs", "Pacing & Sound Syncing", "Digital Showcase Clips"],
    iconName: "Video"
  }
];

export const TECHNOLOGIES: TechnologyItem[] = [
  { name: "HTML5", category: "Frontend", description: "Semantic structure & web standards" },
  { name: "CSS3", category: "Frontend", description: "Modern styling & responsive layouts" },
  { name: "JavaScript", category: "Frontend", description: "ESNext standards & asynchronous logic" },
  { name: "TypeScript", category: "Frontend", description: "Type safety & scalable architecture" },
  { name: "React", category: "Frontend", description: "Component-driven UI engineering" },
  { name: "Vite", category: "Frontend", description: "Ultra-fast frontend build tooling" },
  { name: "Tailwind CSS", category: "Frontend", description: "Utility-first design systems" },
  { name: "Three.js", category: "3D & Creative", description: "3D WebGL rendering & scenes" },
  { name: "React Three Fiber", category: "3D & Creative", description: "Declarative Three.js in React" },
  { name: "Motion", category: "3D & Creative", description: "Production-grade animations & physics" },
  { name: "Supabase", category: "Backend & Tools", description: "Modern backend & database integration" },
  { name: "Git", category: "Backend & Tools", description: "Version control & collaboration" },
  { name: "GitHub", category: "Backend & Tools", description: "Code hosting & CI/CD workflows" },
  { name: "REST APIs", category: "Design & APIs", description: "Data fetching & endpoint integration" },
  { name: "Figma", category: "Design & APIs", description: "UI/UX design & vector wireframing" }
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "DESIGNED WITH PURPOSE",
    description: "Every visual decision, spacing choice, and typographic scale is chosen with clarity in mind. Form and function work together seamlessly."
  },
  {
    number: "02",
    title: "DETAILS MATTER",
    description: "From smooth cursor transitions to micro-interactions, the subtle details create the distinction between ordinary and memorable digital products."
  },
  {
    number: "03",
    title: "TECHNOLOGY WITH INTENTION",
    description: "Leveraging 3D WebGL, modern React, and clean code to solve practical problems rather than adding complexity for its own sake."
  },
  {
    number: "04",
    title: "ALWAYS LEARNING",
    description: "Constantly exploring new tools, refining coding standards, building self-initiated projects, and expanding technical craftsmanship."
  }
];

export const PROCESS_STEPS: ProcessItem[] = [
  {
    number: "01",
    title: "DISCOVER",
    tagline: "Understand the idea, audience and objective.",
    description: "Defining the core purpose, target audience, technical requirements, and functional scope before writing a single line of code.",
    deliverables: ["Project Goals & Scope", "Feature Architecture", "User Flow Mapping"]
  },
  {
    number: "02",
    title: "DESIGN",
    tagline: "Create the visual direction and UX.",
    description: "Developing visual systems, typographic hierarchy, dark-mode palettes, and interactive prototypes with intentional layout spacing.",
    deliverables: ["Wireframes & Layouts", "Visual Direction", "Design Systems in Figma"]
  },
  {
    number: "03",
    title: "DEVELOP",
    tagline: "Build the responsive digital experience.",
    description: "Transforming designs into performant, clean TypeScript code with modular React components, smooth animations, and interactive 3D WebGL elements.",
    deliverables: ["Modular React / TS Code", "Interactive 3D / WebGL", "Responsive Mobile Ergonomics"]
  },
  {
    number: "04",
    title: "REFINE",
    tagline: "Test, optimize and polish.",
    description: "Conducting rigorous cross-browser testing, verifying accessibility standards, optimizing asset loading, and polishing micro-interactions.",
    deliverables: ["Performance Optimization", "Accessibility Checks", "Final Polish & Deployment"]
  }
];
