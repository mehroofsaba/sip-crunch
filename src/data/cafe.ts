/**
 * Café details. Address, hours, contact and social links have NOT been decided yet, so they are
 * empty on purpose and nothing has been invented. Fill a field in and it appears in Find Us
 * and the footer automatically; empty fields show "Coming soon".
 */
export const CAFE = {
  name: 'SIP&CRUNCH',
  address: '', // e.g. '12 Example Street, Your City'
  hours: [] as { days: string; time: string }[], // e.g. [{ days: 'Mon – Fri', time: '8:00 – 18:00' }]
  phone: '',
  email: '',
  socials: {
    instagram: '',
    tiktok: '',
    pinterest: '',
  },
};
