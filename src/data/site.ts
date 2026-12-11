export const site = {
  name: 'Georgia Demolition & Removal',
  tagline: 'Safe, Fast & Reliable Demolition Across Georgia',
  legalName: 'Georgia Demolition & Removal LLC',
  url: 'https://georgiademolitionandremoval.com',
  serviceArea: 'Serving all 159 Georgia counties statewide',
  phone: '(888) 643-4199',
  phoneRaw: '8886434199',
  email: 'contact@georgiademolitionandremoval.com',
  openingHoursSpecification: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '18:00' },
    { dayOfWeek: ['Saturday'], opens: '08:00', closes: '16:00' }
  ],
  priceRange: '$$',
  description:
    'Residential, commercial, land clearing, and excavation services across all 159 Georgia counties. Licensed crews, owned equipment, and written on-site estimates.',

  // -- Verification, Forms & Analytics --
  ghlFormId: 'XoJVeWMaNl1Ss98RouWi',
  ghlShortFormId: '',
  gtmId: 'GTM-M27HJLC5',
  ga4Id: 'G-EV30N2T3BG',
  googleVerification: '',
  bingVerification: '',

  googleMapsEmbedKey: import.meta.env.PUBLIC_GOOGLE_MAPS_EMBED_KEY ?? '',
  resendApiKey: import.meta.env.RESEND_API_KEY ?? '',
};
