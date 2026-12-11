// Single source of truth for fallback clinic details (used when API settings are empty)
export const CLINIC = {
  name: 'Neurocare Clinic',
  doctor: 'Dr Neeraj Kumar',
  doctorTitle: 'Senior Consultant Neurologist',
  tagline: 'Expert Neurology Care in Vasant Kunj, New Delhi',
  phone: '7042564433',
  whatsapp: '917042564433',
  email: 'neurocareclinic@gmail.com',
  address:
    'Shop - 2 LSC, B-1, near SBI ATM, Pocket 1, Sector B, Vasant Kunj, New Delhi, Delhi 110070',
  locality: 'Vasant Kunj, New Delhi',
  mapsUrl: 'https://maps.app.goo.gl/wYV7Tj8gUwUNJoAw5',
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.569502944606!2d77.1570111754079!3d28.52259718906486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1f32569727bd%3A0xaa0f6c340e5f2810!2sNeurocare%20Clinic%20%7C%20Dr%20Neeraj%20Kumar%20-%20Senior%20Consultant%20Neurologist%20in%20Vasant%20Kunj%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1796986824610!5m2!1sen!2sin",
  timing: 'Mon – Sat: 6:00 PM – 8:00 PM',
  timingNote: 'Sunday: Closed',
  facebook: 'https://www.facebook.com/people/Neurocare-clinic/61561380222927/',
  instagram: 'https://www.instagram.com/neurocare_clinic_/',
};

export const TREATMENT_LINKS = [
  { href: '/services/epilepsy-treatment', label: 'Epilepsy Treatment' },
  { href: '/services/headache-facial-pain-treatment', label: 'Headache & Facial Pain' },
  { href: '/services/parkinsons-disease-treatment', label: "Parkinson's Disease" },
  { href: '/services/neck-back-pain-treatment', label: 'Neck & Back Pain' },
  { href: '/services/giddiness-vertigo-neurology', label: 'Giddiness & Vertigo' },
  { href: '/services/cognitive-disorder-treatment', label: 'Cognitive Disorder' },
];
