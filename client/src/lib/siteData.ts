// Premier Blasting — Site Data
// All copy, navigation, services, FAQs, testimonials, etc.

export const SITE = {
  name: 'Premier Blasting',
  tagline: 'Specialist Soda & Sandblasting Company in the UK',
  phone: '07970 566409',
  phoneHref: 'tel:07970566409',
  whatsapp: 'https://wa.me/447970566409',
  email: 'enquiry@premierblasting.co.uk',
  emailHref: 'mailto:enquiry@premierblasting.co.uk',
  facebook: 'https://www.facebook.com/PremierBlastingUK',
  instagram: 'https://www.instagram.com/premierblastinguk',
  linkedin: '#',
  rating: '4.9',
  reviewCount: 16,
  address: 'United Kingdom',
  coverage: 'All UK Regions',
};

export const NAV_LINKS = [
  { label: 'Our Services', href: '/services' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Process', href: '/our-process' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Get a Quote', href: '/get-a-quote' },
];

export const SERVICES = [
  {
    slug: 'oak-beam-restoration',
    title: 'Oak Beam Restoration',
    shortDesc: 'Restore the natural warmth and character hidden beneath layers of paint and dark varnish.',
    fullDesc: `Restore the natural warmth and character hidden beneath layers of paint and dark varnish. Our precision micro-blasting gently strips beams without gouging or damaging the original timber grain.`,
    longDesc: `There is nothing quite like the beauty of exposed oak beams in a period property. Over the years, however, layers of paint, varnish, and dark stain can obscure the natural grain and warmth of the original timber. Our specialist oak beam restoration service uses precision micro-blasting technology to gently and safely strip away these coatings — revealing the stunning natural wood beneath.

Unlike sanding or chemical stripping, our micro-blasting technique is carefully controlled to work with the contours of the timber, not against them. We adjust the pressure and media to suit the hardness and condition of each beam, ensuring we never gouge, score, or damage the original grain. The result is a beautifully restored surface that retains all the character and texture of the original oak.

We work on all types of period properties — from Cotswold farmhouses and Tudor cottages to Victorian terraces and converted barns. Whether you have a single feature beam or an entire vaulted ceiling, our team will assess the project thoroughly and provide a clear, fixed-price quote before any work begins.`,
    benefits: [
      'Precision micro-blasting — no gouging or grain damage',
      'Works on all timber types and conditions',
      'Indoor work — full dust containment included',
      'Leaves timber ready for oiling, waxing or sealing',
      'Suitable for listed buildings and heritage properties',
    ],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/oak-beams-hero-H3uAe9YKdEa2PC7k9MtJoe.webp',
    icon: '🪵',
  },
  {
    slug: 'staircase-banister-stripping',
    title: 'Staircase & Banister Stripping',
    shortDesc: 'Transform tired, painted staircases back to stunning natural wood.',
    fullDesc: `Transform tired, painted staircases back to stunning natural wood. Our soda blasting technique works on intricate spindles and carvings where hand-sanding simply can't reach.`,
    longDesc: `A painted staircase can hide years of accumulated coatings that dull the natural beauty of the original wood. Our staircase and banister stripping service uses soda blasting — a gentle, non-abrasive technique — to remove paint and varnish from even the most intricate spindles, newel posts, and carved details.

Soda blasting is the ideal method for staircases because it is kind to the wood surface, leaves no residue that could interfere with new finishes, and can reach into the tight angles and recesses that hand-sanding or chemical stripping simply cannot access. The sodium bicarbonate media we use is water-soluble, making cleanup straightforward and leaving the timber ready for your chosen finish.

We work around your schedule and take every precaution to protect the surrounding areas of your home. Our team brings full dust containment equipment and leaves your property spotless after every job.`,
    benefits: [
      'Soda blasting — gentle on intricate woodwork',
      'Reaches spindles, carvings and tight angles',
      'No chemical residue — timber ready for finishing',
      'Full dust containment — suitable for occupied homes',
      'Works on pine, oak, mahogany and all hardwoods',
    ],
    image: 'https://premierblasting.co.uk/media/yootheme/cache/88/Great%20Oak%20Beams%20Before%20And%20After-881771f9.png',
    icon: '🪜',
  },
  {
    slug: 'brick-stone-cleaning',
    title: 'Brick & Stone Cleaning',
    shortDesc: 'Remove decades of pollution, paint overspray and biological growth from exterior and interior masonry.',
    fullDesc: `Remove decades of pollution, paint overspray and biological growth from exterior and interior masonry. We restore original brickwork and stonework to its former glory without harsh chemicals.`,
    longDesc: `Brick and stonework can accumulate decades of pollution, biological growth, paint overspray, and general grime that gradually obscures the original character of a building. Our specialist masonry cleaning service uses precision blasting techniques to safely remove these deposits and restore the surface to its original appearance.

We select the appropriate blasting method and media for each project — whether that is a gentle soda blast for delicate limestone, a controlled wet blast for Victorian terracotta, or a more robust sand blast for heavily soiled industrial brickwork. Our approach is always to use the least aggressive technique that achieves the desired result, protecting the integrity of the masonry.

From residential period properties to commercial buildings, we have the expertise and equipment to handle projects of any scale. We can work at height using scaffolding or cherry pickers, and our team is experienced in working on listed buildings and conservation areas where sensitive techniques are essential.`,
    benefits: [
      'Removes pollution, paint, and biological growth',
      'Appropriate technique selected for each stone type',
      'Safe for listed buildings and conservation areas',
      'No harsh chemicals — no residue left behind',
      'Works on brick, limestone, sandstone, granite, terracotta',
    ],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/brick-restoration-m7nq3WTWMwMcxFmCAVNR6o.webp',
    icon: '🧱',
  },
  {
    slug: 'commercial-floor-preparation',
    title: 'Commercial Floor Preparation',
    shortDesc: 'Prepare concrete, screed and industrial floors for new coatings or overlays.',
    fullDesc: `Prepare concrete, screed and industrial floors for new coatings or overlays. Our shot blasting creates the perfect surface profile for epoxy, resin and specialist floor finishes.`,
    longDesc: `The performance and longevity of any floor coating or overlay depends entirely on the quality of the surface preparation. Our commercial floor preparation service uses shot blasting to create the precise surface profile required for epoxy, resin, polyurethane, and specialist industrial floor finishes to bond correctly and last for years.

Shot blasting is the most effective method for preparing large concrete and screed floors. It removes laitance, old coatings, contamination, and surface irregularities while simultaneously creating a mechanical key that maximises adhesion. Our self-propelled shot blasting machines can cover large areas quickly and efficiently, with integrated dust collection systems that keep the working environment clean.

We work with flooring contractors, facilities managers, and direct clients across the commercial, industrial, and retail sectors. Our team will assess your floor, recommend the appropriate surface profile, and provide a clear programme of works to fit around your operational requirements.`,
    benefits: [
      'Creates perfect surface profile for all floor coatings',
      'Removes laitance, old coatings and contamination',
      'Self-propelled machines for large areas',
      'Integrated dust collection — minimal disruption',
      'Works on concrete, screed and industrial floors',
    ],
    image: 'https://premierblasting.co.uk/media/yootheme/cache/dc/Sand%20Blasting%20Near%20Me%20After-dc8bddc2.png',
    icon: '🏭',
  },
  {
    slug: 'fire-smoke-damage-restoration',
    title: 'Fire & Smoke Damage Restoration',
    shortDesc: 'Salvage fire-damaged timber, brick and steel without costly replacement.',
    fullDesc: `Salvage fire-damaged timber, brick and steel without costly replacement. Our blasting removes smoke residue, char and odour-trapping deposits that cleaning alone cannot shift.`,
    longDesc: `After a fire, the visible damage is often only part of the problem. Smoke residue, char deposits, and soot penetrate deep into timber, brick, and steel surfaces — causing ongoing odour problems and structural degradation that surface cleaning alone cannot address. Our fire and smoke damage restoration service uses specialist blasting techniques to remove these deposits thoroughly and prepare surfaces for repair or refinishing.

We work closely with loss adjusters, restoration contractors, and property owners to assess the extent of the damage and determine the most appropriate treatment for each material. In many cases, blasting can salvage structural timber, brickwork, and steelwork that would otherwise require costly replacement — saving significant time and money on the overall restoration project.

Our team is experienced in working in post-fire environments and understands the sensitivities involved. We work efficiently to minimise the disruption to the restoration programme and provide thorough documentation of our work for insurance purposes.`,
    benefits: [
      'Removes smoke residue, char and soot deposits',
      'Salvages structural timber, brick and steel',
      'Eliminates odour-trapping deposits',
      'Works with loss adjusters and restoration contractors',
      'Documentation provided for insurance purposes',
    ],
    image: 'https://premierblasting.co.uk/media/yootheme/cache/63/Before%20After%20Shot%20Sandblasting-631ba879.jpeg',
    icon: '🔥',
  },
  {
    slug: 'steel-container-blasting',
    title: 'Steel & Container Blasting',
    shortDesc: 'Strip rust, old coatings and corrosion from shipping containers, structural steel, gates and railings.',
    fullDesc: `Strip rust, old coatings and corrosion from shipping containers, structural steel, gates and railings. We prepare metal surfaces for protective finishes that last for years.`,
    longDesc: `Steel surfaces are constantly under attack from rust, corrosion, and coating breakdown. Whether you have a shipping container that needs refurbishing, structural steelwork requiring maintenance, or decorative ironwork that needs restoring, our steel blasting service provides the thorough surface preparation needed for protective coatings to perform as intended.

We use abrasive blasting to achieve the surface cleanliness and profile specified by coating manufacturers — typically Sa 2.5 or Sa 3 to ISO 8501-1. This ensures that primers and topcoats bond correctly and provide the maximum protection against future corrosion. Our team can work on-site or at our facility, depending on the nature and scale of the project.

From agricultural equipment and industrial plant to ornamental gates and heritage railings, we have the experience and equipment to handle steel blasting projects of all sizes. We work efficiently to minimise the time between blasting and coating application, reducing the risk of flash rusting.`,
    benefits: [
      'Achieves Sa 2.5 / Sa 3 surface cleanliness',
      'Removes rust, old coatings and mill scale',
      'On-site or facility-based work available',
      'Prepares surface for maximum coating adhesion',
      'Works on containers, structural steel, gates, railings',
    ],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/steel-blasting-Yr5JYcHiAMDvCSqFgNdoqT.webp',
    icon: '⚙️',
  },
];

export const TESTIMONIALS = [
  {
    name: 'David & Claire H.',
    role: 'Period Property Owners, Cotswolds',
    text: '"Premier Blasting stripped 6 oak beams in our 1840s farmhouse in just one day. They removed 4 layers of old paint without a single gouge. The cleanup was immaculate — couldn\'t believe they\'d been blasting indoors."',
    rating: 5,
  },
  {
    name: 'Sarah M.',
    role: 'Facilities Manager, Birmingham',
    text: '"We needed fire damage restoration on our warehouse steel frames and Premier Blasting delivered exactly what they promised. Fast turnaround, thorough cleanup, and the price was fair. They saved us thousands versus replacement."',
    rating: 5,
  },
  {
    name: 'Mark L.',
    role: 'Commercial Property Owner, Manchester',
    text: '"Premier Blasting did an exceptional job on our commercial property\'s exterior brickwork. Years of grime and pollution were removed, making the building look brand new. Professional, efficient, and great value."',
    rating: 5,
  },
  {
    name: 'James T.',
    role: 'Renovation Contractor, Yorkshire',
    text: '"I\'ve used Premier Blasting on three projects now — staircase stripping, brick cleaning and floor prep. Consistent quality every time. They\'re my go-to recommendation for any blasting work."',
    rating: 5,
  },
];

export const FAQS = [
  {
    q: "What's the difference between soda blasting and sandblasting?",
    a: "Soda blasting uses sodium bicarbonate (baking soda) as the abrasive media and is gentler — ideal for delicate surfaces like timber, intricate woodwork, and softer stone. Sandblasting uses harder abrasive media and is more aggressive, making it better suited to heavy-duty applications like steel preparation, thick paint removal from masonry, and floor preparation. We assess each project individually and recommend the most appropriate method for your specific surface and desired outcome.",
  },
  {
    q: "Will blasting damage my oak beams or original timber?",
    a: "No — when carried out correctly by experienced technicians, blasting is one of the safest methods for stripping timber. We use precision micro-blasting with carefully controlled pressure and appropriate media to work with the grain of the wood, not against it. We have restored hundreds of period timber features without causing damage. We always carry out a test patch on an inconspicuous area before commencing full works.",
  },
  {
    q: "How much mess will there be?",
    a: "We take mess very seriously and use comprehensive dust containment systems on all indoor projects. This includes sealing off the work area with plastic sheeting, using negative pressure extraction equipment, and conducting a thorough cleanup after every job. For outdoor projects, we contain the blast media and debris using appropriate barriers. We leave your property spotless — this is a commitment we make on every single project.",
  },
  {
    q: "Do you work on commercial properties as well as homes?",
    a: "Yes — we work across both residential and commercial sectors. Our commercial services include floor preparation for industrial and retail premises, fire damage restoration for warehouses and offices, steel and container blasting for industrial clients, and exterior masonry cleaning for commercial buildings. We are fully insured for commercial work and experienced in working within operational environments.",
  },
  {
    q: "How long does a typical project take?",
    a: "Project duration varies significantly depending on the scope of work. A typical oak beam restoration in a domestic property takes one to two days. Staircase stripping usually takes one day. Larger commercial projects such as floor preparation or exterior masonry cleaning may take several days. We provide a clear timeline as part of our no-obligation quote so you know exactly what to expect before we start.",
  },
  {
    q: "Are you fully insured?",
    a: "Yes — Premier Blasting carries comprehensive public liability insurance and employer's liability insurance. We are happy to provide copies of our insurance certificates on request. All our technicians are trained and experienced, and we conduct thorough risk assessments before commencing any project.",
  },
  {
    q: "Do you cover my area?",
    a: "We cover all UK regions. While we are based in the Midlands, we regularly travel throughout England, Wales, and Scotland for the right project. Travel costs may apply for projects outside our immediate area, which will be clearly stated in your quote. Contact us with your location and we will confirm availability.",
  },
  {
    q: "How do I get a quote?",
    a: "Simply fill in our online quote form with details of your project — the surface type, its condition, and what you hope to achieve. We will respond within 24 hours with an initial estimate. For larger projects, we may arrange a free on-site assessment to provide a precise fixed-price quote. There is no obligation and no hard sell.",
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Get Your Free Quote',
    desc: 'Tell us about your project using our simple online form or give us a call. We\'ll discuss your requirements and provide a clear, no-obligation estimate within 24 hours.',
  },
  {
    number: '02',
    title: 'On-Site Assessment',
    desc: 'For larger projects, we\'ll visit your property to assess the surfaces, discuss the best blasting method (soda or sand), and confirm final pricing with no hidden costs.',
  },
  {
    number: '03',
    title: 'Precision Blasting',
    desc: 'Our fully insured team arrives with specialist equipment, protects surrounding areas, and carefully restores your surfaces using the technique best suited to the material.',
  },
  {
    number: '04',
    title: 'Final Inspection & Handover',
    desc: 'We don\'t just blast and leave. Every project ends with a comprehensive cleanup — we remove all debris and dust, leaving your space spotless and ready to enjoy.',
  },
];

export const STATS = [
  { value: '4.9★', label: 'Google Rating' },
  { value: '347', label: 'Projects Completed' },
  { value: '15+', label: 'Years Experience' },
  { value: '100%', label: 'Cleanup Guarantee' },
];

export const PORTFOLIO_ITEMS = [
  {
    title: 'Building Exterior Restoration',
    desc: 'Revealing the natural beauty of aged stonework on a historic property.',
    image: 'https://premierblasting.co.uk/media/yootheme/cache/ea/Very%20Large%20Building%20SB%20Whole%20After%201-eaf6c05e.jpeg',
  },
  {
    title: 'Brick & Stone Cleaning',
    desc: 'Restoring the facade of a commercial building to its original glory.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/brick-restoration-m7nq3WTWMwMcxFmCAVNR6o.webp',
  },
  {
    title: 'Staircase & Banister Stripping',
    desc: 'Gently stripping paint from an intricate wooden staircase.',
    image: 'https://premierblasting.co.uk/media/yootheme/cache/88/Great%20Oak%20Beams%20Before%20And%20After-881771f9.png',
  },
  {
    title: 'Barn Restoration',
    desc: 'Bringing new life to an old barn\'s timber and brickwork.',
    image: 'https://premierblasting.co.uk/media/yootheme/cache/fd/Sandblasting%20Barn%20Before%20And%20After-fdec7738.png',
  },
  {
    title: 'Industrial Steel Blasting',
    desc: 'Preparing metal structures for protective coatings.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/steel-blasting-Yr5JYcHiAMDvCSqFgNdoqT.webp',
  },
  {
    title: 'Historic Timber Restoration',
    desc: 'Careful restoration of ancient oak beams, preserving heritage.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663300283832/9Y6SqYbPqtWCvT59ANPCe9/oak-beams-hero-H3uAe9YKdEa2PC7k9MtJoe.webp',
  },
];
