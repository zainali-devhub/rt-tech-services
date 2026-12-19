export const siteConfig = {
  name: "RT TECH SERVICES AND SUPPLIES LTD",
  shortName: "RT Tech",
  tagline: "London IT Consultancy, Software Services & Hardware Supply",
  description:
    "Information technology consultancy, commercial software services, and enterprise computer hardware & peripheral supply operating from London across the UK.",
  companyNumber: "17419229",
  primarySic: "62020",
  sicCodes: [
    {
      code: "62020",
      label: "Information technology consultancy activities",
    },
    {
      code: "62090",
      label: "Other information technology service activities",
    },
    {
      code: "46510",
      label: "Wholesale of computers, computer peripheral equipment and software",
    },
    {
      code: "47410",
      label: "Retail sale of computers, peripheral units and software in specialised stores",
    },
  ],
  address: {
    street: "27 Old Gloucester Street",
    city: "London",
    region: "Greater London",
    country: "United Kingdom",
    postcode: "WC1N 3AX",
    full: "27 Old Gloucester Street, London, United Kingdom, WC1N 3AX",
  },
  contact: {
    phone: "",
    email: "",
    hours: "UK B2B IT Consultancy & Tech Supply",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "IT & Software", href: "/services" },
    { label: "Company & Stack", href: "/company" },
    { label: "Book Consultation", href: "/consultation" },
  ],
} as const

export type SiteConfig = typeof siteConfig
