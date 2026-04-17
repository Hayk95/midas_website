const DEFAULT_INCLUDED = [
  {
    icon: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10",
    label: "Door-to-Door Service",
    desc: "Pickup and delivery at your specified addresses where accessible by carrier trucks.",
  },
  {
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    label: "Full Insurance Coverage",
    desc: "Every carrier is verified and insured through FMCSA for complete peace of mind.",
  },
  {
    icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
    label: "24/7 Customer Support",
    desc: "Our dedicated team is available around the clock to answer questions and provide updates.",
  },
  {
    icon: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3",
    label: "No Hidden Fees",
    desc: "Transparent pricing with no surprise charges. The price you see is the price you pay.",
  },
];

const DEFAULT_CTA = {
  title: "Ready to Ship?",
  desc: "Get an instant, free quote today. No credit card required.",
  buttonLabel: "Get Your Free Quote Now",
};

export const serviceQuoteConfigs = {
  "car-shipping": {
    hero: {
      badge: "Transparent Pricing",
      titleBefore: "Professional",
      titleAccent: "Car Shipping",
      titleAfter: "",
      sub: "Nationwide open and enclosed auto transport for sedans, SUVs, and trucks. Most vehicles move on open carriers; enclosed is there when your car needs maximum protection. Get a quote matched to your route, vehicle, and timeline.",
    },
    infoSection: {
      badge: "What people look up",
      title: "How car shipping usually works",
      sub: "Common questions answered in plain language—aligned with what major auto-transport guides explain online.",
      paragraphs: [
        "Open auto transport is the standard for everyday vehicles: carriers haul multiple cars on two-level trailers, which keeps cost down and availability high. Enclosed trailers shield fewer vehicles from weather, road spray, and debris—typical picks include luxury, classic, show, or very low vehicles where cosmetic risk matters more.",
        "Price is driven first by mileage and lane demand, then by vehicle size (sedan vs. SUV vs. truck), transport type (open vs. enclosed), and season. Summer moves and snowbird routes often book faster and can cost more than quieter periods.",
        "Reputable interstate carriers operate under FMCSA authority (USDOT and MC numbers) and carry cargo insurance. Before you book anyone—us included—it is reasonable to verify their operating status and ask how coverage applies to your shipment.",
      ],
      bullets: [
        "Open transport fits most daily drivers and dealer-style moves; enclosed is worth comparing when value or finish is a top priority.",
        "Serious damage on professional open moves is uncommon; dust and minor road film are the usual cosmetic notes—wash-and-document at pickup and delivery.",
        "Flexible pickup windows often cost less than locked, rush dates that require a specific truck to hit one lane on one day.",
      ],
    },
    servicesSection: {
      badge: "Our Services",
      title: "Transport Options",
      sub: "Choose the shipping method that best fits your vehicle and budget",
    },
    serviceCards: [
      {
        tone: 1,
        iconKey: "open",
        iconClass: "",
        title: "Open Auto Transport",
        desc: "The default for most cars: multi-car trailers keep rates lower. Best when minor dust or road film is acceptable and speed or budget matters.",
        tag: "From $500",
        tagClass: "",
      },
      {
        tone: 2,
        iconKey: "enclosed",
        iconClass: "svc__icon--purple",
        title: "Enclosed Auto Transport",
        desc: "Hard- or soft-sided trailers for fewer cars—strong choice for classics, exotics, or any vehicle where weather and debris exposure should be minimized.",
        tag: "From $800",
        tagClass: "svc__tag--purple",
      },
      {
        tone: 3,
        iconKey: "expedited",
        iconClass: "svc__icon--amber",
        title: "Expedited Shipping",
        desc: "Fast-track service for urgent shipments. Guaranteed faster pickup and delivery times for time-sensitive moves.",
        tag: "From $1,200",
        tagClass: "svc__tag--amber",
      },
      {
        tone: 4,
        iconKey: "motorcycle",
        iconClass: "svc__icon--red",
        title: "Motorcycle & Powersports",
        desc: "Specialized transport for motorcycles, ATVs, UTVs, and other powersports with proper tie-down equipment.",
        tag: "From $300",
        tagClass: "svc__tag--red",
      },
    ],
    factors: [
      {
        title: "Distance & lane",
        desc: "Mileage sets the baseline; popular corridors and tight timelines can tighten capacity and move the number more than quiet lanes.",
      },
      {
        title: "Vehicle size & height",
        desc: "SUVs, lifted trucks, and modified vehicles use more deck space and may need top-load consideration versus compact sedans.",
      },
      {
        title: "Open vs. enclosed",
        desc: "Open is almost always cheaper per mile; enclosed adds a meaningful premium but cuts exposure to weather and debris.",
      },
      {
        title: "Season & demand",
        desc: "Relocation season, holidays, and snowbird months shift truck availability—booking ahead usually beats last-minute premiums.",
      },
    ],
    includedItems: DEFAULT_INCLUDED,
    cta: DEFAULT_CTA,
  },

  "motorcycle-transport": {
    hero: {
      badge: "Powersports",
      titleBefore: "Expert",
      titleAccent: "Motorcycle Transport",
      titleAfter: "",
      sub: "Secure loading, wheel chocks or pallets, and carriers who know tie-down angles—not the same as strapping a bike in a pickup. Built for motorcycles, ATVs, and UTVs with clear, insured handling.",
    },
    infoSection: {
      badge: "What people look up",
      title: "Motorcycle shipping: preparation & peace of mind",
      sub: "Typical guidance from transport checklists and industry blogs—summarized for your planning.",
      paragraphs: [
        "Interstate motorcycle moves should use carriers that hold valid operating authority and insurance appropriate for motor vehicles. You can cross-check USDOT and MC numbers through public FMCSA tools the same way you would for a car hauler.",
        "Before pickup, most shippers recommend a clean bike so existing scratches are obvious, photos from several angles, correct tire pressure, and only a small amount of fuel in the tank (many carriers cap fuel to reduce weight and leak risk). Remove loose accessories—saddlebags, GPS, alarms that could drain the battery—and fix fluid leaks so the bike is stable to load.",
        "Carriers secure bikes with soft ties, chocks, or skids depending on equipment. Communicate aftermarket bars, fairings, or width so the right trailer and tie pattern is reserved.",
      ],
      bullets: [
        "Document condition at pickup and delivery; it is the baseline if anything shifts in transit.",
        "Crate or pallet options exist for high-value or oddly shaped machines when the lane allows.",
        "Ask how coverage works for your specific bike—not all accessories count the same in cargo policies.",
      ],
    },
    servicesSection: {
      badge: "Our Services",
      title: "Transport Options",
      sub: "Specialized options for bikes and powersports—plus full auto services when you need them",
    },
    serviceCards: [
      {
        tone: 1,
        iconKey: "motorcycle",
        iconClass: "svc__icon--red",
        title: "Motorcycle & Powersports",
        desc: "Soft ties, chocks, and experienced loaders—built for two wheels and small powersports, not generic pallet stacks.",
        tag: "From $300",
        tagClass: "svc__tag--red",
      },
      {
        tone: 2,
        iconKey: "open",
        iconClass: "",
        title: "Open Auto Transport",
        desc: "Economical four-wheel shipping when you are moving a car or truck on the same relocation as your bike.",
        tag: "From $500",
        tagClass: "",
      },
      {
        tone: 3,
        iconKey: "enclosed",
        iconClass: "svc__icon--purple",
        title: "Enclosed Auto Transport",
        desc: "Protect high-value cars and trucks in a fully enclosed trailer on the same coordinated move.",
        tag: "From $800",
        tagClass: "svc__tag--purple",
      },
      {
        tone: 4,
        iconKey: "expedited",
        iconClass: "svc__icon--amber",
        title: "Expedited Shipping",
        desc: "Tighter pickup windows when you are on a deadline for shows, relocation, or dealership delivery.",
        tag: "From $1,200",
        tagClass: "svc__tag--amber",
      },
    ],
    factors: [
      {
        title: "Bike type & dimensions",
        desc: "Touring bikes, baggers, and trikes need different deck space than sport bikes; width and height set loading options.",
      },
      {
        title: "Pickup & delivery access",
        desc: "Narrow streets, steep driveways, or gated lots may move the handoff to a nearby safe meet point.",
      },
      {
        title: "Protection level",
        desc: "Open motorcycle decks vs. enclosed or crated moves—trade cost against exposure and handling steps.",
      },
      {
        title: "Season & rallies",
        desc: "Event weekends and summer riding season can tighten capacity on popular routes—earlier booking helps.",
      },
    ],
    includedItems: DEFAULT_INCLUDED,
    cta: DEFAULT_CTA,
  },

  "freight-shipping": {
    hero: {
      badge: "Logistics",
      titleBefore: "Reliable",
      titleAccent: "Freight Shipping",
      titleAfter: "",
      sub: "Pallets, partial loads, and coordinated moves—when your shipment shares concepts with standard freight (weight, class, dimensions) even if it rides next to vehicles on our network. Share accurate sizes; we quote transparently.",
    },
    infoSection: {
      badge: "What people look up",
      title: "Freight basics: LTL, truckload, and your quote",
      sub: "Language you will see on freight guides—so you know what to ask for.",
      paragraphs: [
        "Less-than-truckload (LTL) means your freight shares trailer space with other shippers; you pay for the footprint you use. Full truckload (FTL) dedicates an entire trailer to one load—faster, fewer touches, and often better for large or time-sensitive freight when the volume justifies it.",
        "Carriers price freight using weight, dimensions, density, freight class (where applicable), distance, and access—liftgates, residential delivery, inside delivery, and appointment windows can all be line items. Accurate length, width, height, and weight prevent re-bills after pickup.",
        "We coordinate freight-style moves alongside our auto transport work when your project needs both vehicles and palletized or crated goods on aligned schedules.",
      ],
      bullets: [
        "Stackable, well-strapped pallets usually cost less to handle than loose odd-shaped pieces.",
        "Tight delivery appointments or limited access sites may need special equipment or a meet point.",
        "Ask what is included in the quote versus billed as an accessorial so you can compare options fairly.",
      ],
    },
    servicesSection: {
      badge: "Our Services",
      title: "Transport Options",
      sub: "Freight and vehicle solutions—pick what matches your load",
    },
    serviceCards: [
      {
        tone: 1,
        iconKey: "freight",
        iconClass: "svc__icon--amber",
        title: "Freight & Pallet Moves",
        desc: "LTL-style sharing of trailer space or dedicated capacity for palletized goods—priced from accurate dims and weight.",
        tag: "Custom quote",
        tagClass: "svc__tag--amber",
      },
      {
        tone: 2,
        iconKey: "open",
        iconClass: "",
        title: "Open Auto Transport",
        desc: "Cost-effective vehicle shipping on open carriers for cars and light trucks.",
        tag: "From $500",
        tagClass: "",
      },
      {
        tone: 3,
        iconKey: "enclosed",
        iconClass: "svc__icon--purple",
        title: "Enclosed Auto Transport",
        desc: "Protected transport for vehicles, displays, or sensitive cargo that shares your route.",
        tag: "From $800",
        tagClass: "svc__tag--purple",
      },
      {
        tone: 4,
        iconKey: "expedited",
        iconClass: "svc__icon--amber",
        title: "Expedited Shipping",
        desc: "Accelerated scheduling when your freight and vehicles need to arrive on a tight timeline.",
        tag: "From $1,200",
        tagClass: "svc__tag--amber",
      },
    ],
    factors: [
      {
        title: "Weight & dimensions",
        desc: "Class, density, and stackability drive how much trailer space you need and how the load is handled.",
      },
      {
        title: "Origin & destination",
        desc: "Dense metro lanes vs. rural or limited-access stops change routing and sometimes require meet points.",
      },
      {
        title: "Load type",
        desc: "Vehicles-only, pallets-only, or mixed projects need different equipment and loading sequences.",
      },
      {
        title: "Timing & service level",
        desc: "Flexible windows cost less than guaranteed appointment slots or expedited, minimal-touch routing.",
      },
    ],
    includedItems: DEFAULT_INCLUDED,
    cta: DEFAULT_CTA,
  },

  "enclosed-transport": {
    hero: {
      badge: "Premium Protection",
      titleBefore: "Secure",
      titleAccent: "Enclosed Transport",
      titleAfter: "",
      sub: "Fully enclosed trailers keep a small number of vehicles inside hard or soft walls—away from rain, road salt, dust, and most stone chips. Favored for classics, exotics, race cars, and anything where arrival condition is the point.",
    },
    infoSection: {
      badge: "What people look up",
      title: "When enclosed auto transport is worth it",
      sub: "How industry articles usually compare open and enclosed—without the sales hype.",
      paragraphs: [
        "Open carriers move the majority of consumer vehicles because they are cost-effective and widely available. Enclosed trailers carry fewer cars per trip and cost more per mile, but they reduce exposure to weather, winter road treatments, and flying debris—reasons owners of high-value or irreplaceable cars often upgrade.",
        "Low-ground-clearance vehicles, wide-body builds, or show finishes can also benefit from enclosed loading with lift gates or longer ramps that reduce scrape risk versus steep open-carrier angles.",
        "Lead times can be longer on enclosed because fewer trucks exist on each lane—booking ahead matters, especially before auctions, concours, or seasonal moves.",
      ],
      bullets: [
        "Expect a higher quote than open transport; you are paying for capacity, handling, and protection—not just miles.",
        "Ask about soft tie-downs, lift gates, and how many vehicles share the trailer—fewer stops can mean gentler handling.",
        "Insurance and declared value should match the vehicle; confirm coverage with your coordinator before pickup.",
      ],
    },
    servicesSection: {
      badge: "Our Services",
      title: "Transport Options",
      sub: "Enclosed-first choices and supporting services for every scenario",
    },
    serviceCards: [
      {
        tone: 1,
        iconKey: "enclosed",
        iconClass: "svc__icon--purple",
        title: "Enclosed Auto Transport",
        desc: "Hard- or soft-sided shells, lift gates, and gentler loading angles—built for finish-sensitive and low cars.",
        tag: "From $800",
        tagClass: "svc__tag--purple",
      },
      {
        tone: 2,
        iconKey: "open",
        iconClass: "",
        title: "Open Auto Transport",
        desc: "When budget matters more than enclosure, open carriers remain the most economical choice.",
        tag: "From $500",
        tagClass: "",
      },
      {
        tone: 3,
        iconKey: "expedited",
        iconClass: "svc__icon--amber",
        title: "Expedited Shipping",
        desc: "Priority scheduling for auctions, events, or dealer deliveries that cannot wait.",
        tag: "From $1,200",
        tagClass: "svc__tag--amber",
      },
      {
        tone: 4,
        iconKey: "motorcycle",
        iconClass: "svc__icon--red",
        title: "Motorcycle & Powersports",
        desc: "Enclosed or padded transport for high-value bikes when you need the same level of care as your car.",
        tag: "From $300",
        tagClass: "svc__tag--red",
      },
    ],
    factors: [
      {
        title: "Vehicle value & finish",
        desc: "Higher value or show-quality paint often pushes the math toward enclosed vs. accepting open-air exposure.",
      },
      {
        title: "Route & season",
        desc: "Long highway miles, winter salt, or dusty regions increase the benefit of walls and a roof around the car.",
      },
      {
        title: "Clearance & loading",
        desc: "Air suspension, splitters, and wide tracks may need lift gates or longer ramps—reserved with the right trailer.",
      },
      {
        title: "Capacity & timing",
        desc: "Fewer enclosed trucks per lane means planning ahead beats last-minute shopping in peak season.",
      },
    ],
    includedItems: DEFAULT_INCLUDED,
    cta: DEFAULT_CTA,
    /** Show “The states in which we operate” block (list + abbr links) */
    statesWeOperate: true,
  },

  "door-to-door": {
    hero: {
      badge: "Convenience",
      titleBefore: "True",
      titleAccent: "Door-to-Door",
      titleAfter: "Delivery",
      sub: "Pickup and delivery at the addresses you choose whenever a full-size carrier can legally and safely get in and out. If a street or lot cannot fit a truck, you will meet at a nearby safe spot—same service level, realistic access.",
    },
    infoSection: {
      badge: "What people look up",
      title: "What “door-to-door” really means",
      sub: "How transport sites explain residential service—set expectations before moving day.",
      paragraphs: [
        "True door-to-door service aims to load and unload as close to your home or business as possible, but it is not always the literal front door. Low bridges, dead-end alleys, HOA rules, and weight limits on residential roads can force a short meet at a nearby parking lot or truck stop—that is normal industry practice, not a downgrade.",
        "Carriers work in pickup and delivery windows rather than single clock times because trucks are routed across multiple stops. Narrowing your window or requesting a hard appointment can require expedited or dedicated pricing.",
        "Terminal-to-terminal moves sometimes save money if you can drop and collect at a yard; door-to-door trades that flexibility for convenience. We quote both styles when they fit your lane.",
      ],
      bullets: [
        "Have a flat, paved area with clearance for ramps when possible; steep hills and tight turns block heavy haulers.",
        "Someone should be available—or a trusted contact—for inspection and keys at both ends.",
        "If you need inside storage or white-glove handling, say so upfront—it is not the same as standard curbside auto transport.",
      ],
    },
    servicesSection: {
      badge: "Our Services",
      title: "Transport Options",
      sub: "Door-to-door service pairs with every major shipping style we offer",
    },
    serviceCards: [
      {
        tone: 1,
        iconKey: "open",
        iconClass: "",
        title: "Open Auto Transport",
        desc: "Curbside-style pickup and delivery on open carriers—the most common door-to-door choice for everyday vehicles.",
        tag: "From $500",
        tagClass: "",
      },
      {
        tone: 2,
        iconKey: "enclosed",
        iconClass: "svc__icon--purple",
        title: "Enclosed Auto Transport",
        desc: "Enclosed pickup and delivery for vehicles that need maximum protection from pickup to drop-off.",
        tag: "From $800",
        tagClass: "svc__tag--purple",
      },
      {
        tone: 3,
        iconKey: "expedited",
        iconClass: "svc__icon--amber",
        title: "Expedited Shipping",
        desc: "Faster door-to-door windows when your move date is fixed and non-negotiable.",
        tag: "From $1,200",
        tagClass: "svc__tag--amber",
      },
      {
        tone: 4,
        iconKey: "motorcycle",
        iconClass: "svc__icon--red",
        title: "Motorcycle & Powersports",
        desc: "Home or dealership pickup with delivery to your next address or event location.",
        tag: "From $300",
        tagClass: "svc__tag--red",
      },
    ],
    factors: [
      {
        title: "Street & lot access",
        desc: "Bridges, trees, turns, and HOA rules decide whether the truck stops at your curb or a short meet nearby.",
      },
      {
        title: "Windows vs. appointments",
        desc: "Standard service uses flexible windows; exact-time appointments usually cost more or need expedited options.",
      },
      {
        title: "Distance",
        desc: "Long-haul moves build in more routing flexibility; local runs may still hit tight urban access limits.",
      },
      {
        title: "Season & traffic",
        desc: "Holidays and rush-hour metros can shift timing inside the same promised window—communication keeps surprises down.",
      },
    ],
    includedItems: DEFAULT_INCLUDED,
    cta: DEFAULT_CTA,
  },
};

export function getServiceQuoteConfig(slug) {
  return serviceQuoteConfigs[slug] ?? null;
}
