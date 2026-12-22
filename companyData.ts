export const company = {
  name: "Econo Steel Melbourne",
  phoneDisplay: "(03) 9587 2100",
  phoneIntl: "+61 3 9587 2100",
  phoneHref: "tel:+61395872100",
  email: "info@econosteel.com",
  street: "9–13 Lamana Road",
  locality: "Mordialloc, Melbourne VIC 3195",
  addressFull: "9–13 Lamana Road, Mordialloc, Melbourne VIC 3195, Australia",
  hours: "9:00 am – 5:00 pm",
  founded: "1999",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=9-13+Lamana+Road%2C+Mordialloc%2C+VIC+3195%2C+Australia",
  mapEmbedUrl:
    "https://www.google.com/maps?q=9-13+Lamana+Road%2C+Mordialloc%2C+VIC+3195%2C+Australia&z=15&output=embed",
  website: "https://www.econosteel.com/",
  productsUrl: "https://www.econosteel.com/Products.html",
  servicesUrl: "https://www.econosteel.com/Services.html",
  specialsUrl: "https://www.econosteel.com/Specials.html",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/econosteelau/" },
    { label: "Facebook", href: "https://www.facebook.com/econo.steel" },
    {
      label: "YouTube",
      href: "https://www.youtube.com/watch?v=ZG1e_2nKKDk&list=PLZqY-g3WTZ4Z5WwatMNmIUgopjnXUQYDL",
    },
    {
      label: "eBay store",
      href: "https://stores.ebay.com.au/Cheap-Steel-atEcono-Steel-Melbourne",
    },
  ],
} as const;

export const rangeItems = [
  {
    title: "RHS, SHS & pipe",
    detail: "Square, rectangular & circular tube",
    note: "New and second-grade stock",
  },
  {
    title: "Angles, flats & bar",
    detail: "Angles, T-bar, flat & solid bar",
    note: "Round and square bar",
  },
  {
    title: "Mesh & reinforcing",
    detail: "Mesh, reo bars & Condeck",
    note: "Concrete & building products",
  },
  {
    title: "Roofing & purlins",
    detail: "C & Z purlins, roofing & gutters",
    note: "Flashings & components",
  },
  {
    title: "Fencing & galvanised",
    detail: "Posts, wire & fencing products",
    note: "Galvanised steel options",
  },
  {
    title: "Fittings & clamps",
    detail: "Pipe clamps & weld-on fittings",
    note: "Elbows, reducers & connectors",
  },
] as const;
