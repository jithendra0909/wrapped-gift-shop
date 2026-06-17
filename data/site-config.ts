export const siteConfig = {
  brandName: "Wrapped",
  businessWhatsAppNumber: "9441756509", // NO leading +, no spaces — owner fills real number
  email: "hello@wrappedgifts.example",
  socials: {
    instagram: "https://instagram.com/wrappedgifts",
    facebook: "https://facebook.com/wrappedgifts",
  },
  businessHours: "Mon–Sat, 10am–8pm",
  audiences: [
    { id: "viit", label: "Vignan's Institute of Information Technology (VIIT)" },
    { id: "view", label: "Vignan's Institute of Management and Technology for Women (VIEW)" },
    { id: "general", label: "Outside College / General" },
  ],
} as const;
