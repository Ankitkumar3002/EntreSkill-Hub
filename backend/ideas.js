// Static reference data: skill tags + business ideas with full roadmaps.
// This never changes at runtime, so it lives in code rather than the DB file.

const SKILL_TAGS = [
  { id: "tailoring", label: "Tailoring & Sewing" },
  { id: "cooking", label: "Cooking & Food Prep" },
  { id: "handicraft", label: "Handicrafts & Art" },
  { id: "digital", label: "Digital & Social Media" },
  { id: "repair", label: "Repair & Technical" },
  { id: "teaching", label: "Teaching & Tutoring" },
  { id: "photography", label: "Photography & Video" },
  { id: "beauty", label: "Beauty & Grooming" },
  { id: "carpentry", label: "Carpentry & Building" },
  { id: "events", label: "Event & People Skills" },
];

const IDEAS = [
  {
    id: "boutique",
    title: "Custom Tailoring & Boutique",
    tags: ["tailoring", "digital"],
    summary: "Turn stitching skill into a made-to-measure clothing line, sold locally and on social media.",
    roadmap: {
      validation: [
        "Interview 10 potential customers about fit problems with ready-made clothes",
        "Stitch 3 sample garments and get honest feedback from non-family testers",
        "Check footfall and pricing at 2 nearby tailoring shops",
      ],
      skillsTools: ["Sewing machine + overlock machine", "Measuring tape, pattern paper, tailor's chalk", "Basic invoicing (notebook or free app)"],
      legal: ["Register business name (Udyam/MSME registration, free & online)", "GST registration only if turnover crosses ₹40 lakh threshold", "Shop & Establishment license if operating from a shop"],
      costItems: [
        { name: "Sewing machine (used, good condition)", amount: 6000 },
        { name: "Overlock machine", amount: 9000 },
        { name: "Fabric & thread starting stock", amount: 8000 },
        { name: "Signage + basic interiors", amount: 5000 },
        { name: "Udyam registration", amount: 0 },
      ],
      marketing: [
        "Post before/after fitting photos on Instagram & WhatsApp Status",
        "Offer a free alteration on first order to build word-of-mouth",
        "Partner with a nearby fabric shop for referrals",
      ],
    },
    resources: {
      videos: ["tailoring business for beginners India", "how to price custom stitching orders"],
      articles: [{ title: "Udyam Registration Portal", url: "https://udyamregistration.gov.in" }, { title: "Startup India", url: "https://www.startupindia.gov.in" }],
    },
  },
  {
    id: "tiffin",
    title: "Home Tiffin & Catering Service",
    tags: ["cooking", "events"],
    summary: "Serve daily home-style meals or event catering starting from your own kitchen.",
    roadmap: {
      validation: [
        "Survey nearby offices/PG hostels on tiffin demand and price expectations",
        "Cook and deliver a free trial batch to 5 households, collect feedback",
        "Test 2 weeks of consistent daily delivery before taking paid subscriptions",
      ],
      skillsTools: ["FSSAI-compliant home kitchen setup", "Tiffin boxes / packaging", "Delivery arrangement (self, local rider, or app)"],
      legal: ["FSSAI basic registration (mandatory for food business)", "Udyam/MSME registration", "Local municipal health trade license"],
      costItems: [
        { name: "FSSAI basic registration", amount: 100 },
        { name: "Cooking utensils & tiffin boxes", amount: 5000 },
        { name: "First month raw material stock", amount: 6000 },
        { name: "Packaging & labels", amount: 1500 },
      ],
      marketing: [
        "List on WhatsApp community groups for offices & PGs",
        "Offer a 3-day free trial for new subscribers",
        "Share weekly menu photos to build trust in hygiene & taste",
      ],
    },
    resources: {
      videos: ["how to start a tiffin service from home", "FSSAI registration process explained"],
      articles: [{ title: "FSSAI Food Licensing", url: "https://www.fssai.gov.in" }, { title: "MSME Ministry", url: "https://msme.gov.in" }],
    },
  },
  {
    id: "handicraft-store",
    title: "Handicraft & Craft Product Line",
    tags: ["handicraft", "digital"],
    summary: "Sell handmade décor, jewellery, or gifting products through local markets and online stores.",
    roadmap: {
      validation: [
        "Sell a small batch at a local haat/exhibition to test real demand",
        "Compare your pricing against 5 similar products online",
        "Identify your 3 best-selling designs before scaling production",
      ],
      skillsTools: ["Raw material sourcing (clay, thread, beads, wood, etc.)", "Basic photography for product listing", "Packaging for safe shipping"],
      legal: ["Udyam/MSME registration", "GI-tag / craft cluster registration if applicable to your craft", "GST registration if selling on marketplaces (usually mandatory for e-commerce sellers)"],
      costItems: [
        { name: "Raw material starting stock", amount: 4000 },
        { name: "Packaging & shipping supplies", amount: 2000 },
        { name: "Product photography (phone + light setup)", amount: 1500 },
        { name: "Marketplace seller registration", amount: 0 },
      ],
      marketing: [
        "List products on Instagram Shop, Meesho, or Amazon Karigar",
        "Tell the story behind each craft piece — buyers pay more for provenance",
        "Attend local exhibitions and government craft melas for visibility",
      ],
    },
    resources: {
      videos: ["how to sell handmade products online India", "product photography with a smartphone"],
      articles: [{ title: "Startup India", url: "https://www.startupindia.gov.in" }, { title: "GeM - Government e-Marketplace", url: "https://gem.gov.in" }],
    },
  },
  {
    id: "digital-marketing",
    title: "Freelance Digital Marketing",
    tags: ["digital", "teaching"],
    summary: "Help local shops and small businesses manage social media, ads, and online presence.",
    roadmap: {
      validation: [
        "Offer a free 1-week social media audit to 3 local businesses",
        "Manage one shop's Instagram page for a month and track engagement growth",
        "Ask for a testimonial and referral after your first paid client",
      ],
      skillsTools: ["Smartphone/laptop with editing apps (Canva, CapCut)", "Basic understanding of Instagram/Facebook ads", "A portfolio website or Instagram page of your own"],
      legal: ["Udyam/MSME registration as a service provider", "GST registration if annual revenue crosses ₹20 lakh (services)", "Simple service agreement/contract template for clients"],
      costItems: [
        { name: "Canva Pro / editing tools (annual)", amount: 3500 },
        { name: "Ad spend for portfolio demo campaign", amount: 2000 },
        { name: "Portfolio website (optional)", amount: 2000 },
      ],
      marketing: [
        "Build 2-3 case studies from free/low-cost pilot projects",
        "Post your own results publicly to demonstrate skill",
        "Network in local trader/shopkeeper WhatsApp associations",
      ],
    },
    resources: {
      videos: ["freelance digital marketing for beginners", "how to pitch social media services to local shops"],
      articles: [{ title: "Meta Blueprint (free courses)", url: "https://www.facebook.com/business/learn" }, { title: "Google Digital Garage", url: "https://learndigital.withgoogle.com" }],
    },
  },
  {
    id: "repair",
    title: "Mobile & Appliance Repair Service",
    tags: ["repair"],
    summary: "Offer doorstep or shop-based repair for phones, appliances, and electronics.",
    roadmap: {
      validation: [
        "Fix devices for friends/family for free to build a review base",
        "Survey local repair shop pricing and average turnaround time",
        "Test doorstep-repair demand via a local WhatsApp group post",
      ],
      skillsTools: ["Repair toolkit (screwdriver set, multimeter, soldering iron)", "Spare parts sourcing contacts", "Basic diagnostic checklist for common faults"],
      legal: ["Udyam/MSME registration", "Shop license if operating from a fixed location", "Warranty/liability disclaimer for customer devices"],
      costItems: [
        { name: "Professional repair toolkit", amount: 4000 },
        { name: "Starter spare-parts inventory", amount: 6000 },
        { name: "Signage & counter setup", amount: 5000 },
      ],
      marketing: [
        "List on Google Maps/Google Business Profile for local search",
        "Offer a 7-day repair warranty to build trust",
        "Partner with mobile accessory shops for referrals",
      ],
    },
    resources: {
      videos: ["mobile repair business setup guide", "basic electronics repair toolkit essentials"],
      articles: [{ title: "Udyam Registration Portal", url: "https://udyamregistration.gov.in" }, { title: "MSME Ministry", url: "https://msme.gov.in" }],
    },
  },
  {
    id: "tutoring",
    title: "Home Tutoring & Skill Coaching",
    tags: ["teaching"],
    summary: "Teach academic subjects or a practical skill you know well, in person or online.",
    roadmap: {
      validation: [
        "Run one free trial batch with 5 students and gather feedback",
        "Test whether group or 1-on-1 sessions get better outcomes for your subject",
        "Check going rates for tutors in your subject and area",
      ],
      skillsTools: ["Subject mastery + a simple lesson plan", "Whiteboard/notebook or a video-call setup for online classes", "Basic scheduling and payment tracking"],
      legal: ["Udyam/MSME registration if operating as a coaching business", "Background verification is good practice if teaching minors at home", "Simple fee-and-refund policy shared with parents/students"],
      costItems: [
        { name: "Whiteboard & teaching materials", amount: 1500 },
        { name: "Webcam/mic for online classes", amount: 2500 },
        { name: "Printed worksheets (per batch)", amount: 500 },
      ],
      marketing: [
        "Ask satisfied students' parents for referrals in housing societies",
        "Offer a free diagnostic test to identify a student's weak areas",
        "Share short teaching tip videos to demonstrate expertise",
      ],
    },
    resources: {
      videos: ["how to start a home tuition business", "lesson planning basics for new tutors"],
      articles: [{ title: "Startup India", url: "https://www.startupindia.gov.in" }, { title: "MSME Ministry", url: "https://msme.gov.in" }],
    },
  },
  {
    id: "photography",
    title: "Photography & Videography Studio",
    tags: ["photography", "events"],
    summary: "Shoot events, portraits, or product photos for local clients and small businesses.",
    roadmap: {
      validation: [
        "Shoot 2-3 events for free/cost-price to build a portfolio",
        "Compare package pricing of 3 local photographers",
        "Test which service (events, products, portraits) gets the most enquiries",
      ],
      skillsTools: ["Camera/smartphone with good lens + basic lighting", "Editing software (Lightroom, CapCut)", "Portfolio on Instagram or a simple website"],
      legal: ["Udyam/MSME registration", "GST if annual revenue crosses ₹20 lakh (services)", "Model/usage release form for client shoots"],
      costItems: [
        { name: "Entry-level camera + lens (or use smartphone)", amount: 25000 },
        { name: "Basic lighting kit", amount: 4000 },
        { name: "Editing software subscription (annual)", amount: 3000 },
      ],
      marketing: [
        "Publish a curated portfolio reel every week",
        "Offer a discounted rate for the first 3 bookings in exchange for reviews",
        "Tie up with local banquet halls/event planners for referrals",
      ],
    },
    resources: {
      videos: ["how to start a photography business", "event photography pricing guide"],
      articles: [{ title: "Startup India", url: "https://www.startupindia.gov.in" }, { title: "Udyam Registration Portal", url: "https://udyamregistration.gov.in" }],
    },
  },
  {
    id: "beauty",
    title: "Beauty & Grooming Services",
    tags: ["beauty"],
    summary: "Offer salon, makeup, or grooming services from home or as a mobile/doorstep service.",
    roadmap: {
      validation: [
        "Offer trial services to 5-10 people to build a before/after portfolio",
        "Survey pricing of nearby salons and doorstep service apps",
        "Test demand for a specific niche (bridal, everyday, men's grooming)",
      ],
      skillsTools: ["Certified training in chosen service (hair, skin, makeup)", "Professional-grade kit and hygiene supplies", "Appointment booking system (even a shared calendar)"],
      legal: ["Udyam/MSME registration", "Local trade license if operating a salon space", "Hygiene/sanitisation compliance for client safety"],
      costItems: [
        { name: "Professional kit (tools + products)", amount: 12000 },
        { name: "Certification/training course", amount: 8000 },
        { name: "Hygiene & sanitisation supplies", amount: 1500 },
      ],
      marketing: [
        "Share transformation photos/reels with client consent",
        "List on doorstep-service apps to gain early bookings",
        "Offer a referral discount for repeat customers",
      ],
    },
    resources: {
      videos: ["how to start a home salon business", "doorstep beauty service business model"],
      articles: [{ title: "Udyam Registration Portal", url: "https://udyamregistration.gov.in" }, { title: "MSME Ministry", url: "https://msme.gov.in" }],
    },
  },
];

module.exports = { SKILL_TAGS, IDEAS };
