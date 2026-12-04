export const site = {
  name: 'Bhavishya High School',
  tagline: 'Learn Today. Lead Tomorrow.',
  established: 2015,
  chairman: 'Teegala Sridhar',
  medium: 'English Medium',
  classes: 'Nursery / Play School to Class 10',
  address: 'No. 2-7-1254, Kanakadurga Colony, Vijayapal Colony, Wadepally, Hanamkonda, Telangana – 506001',
  phones: [
    { label: '+91 90636 63360', tel: '+919063663360' },
    { label: '+91 90636 63364', tel: '+919063663364' },
    { label: '+91 90145 63360', tel: '+919014563360' },
  ],
  // TODO(school): confirm this number is WhatsApp-enabled
  whatsapp: '919063663360',
  email: 'bhavishyaschoolhnk@gmail.com',
  instagram: '@bhavishyahighschool_hnk',
  instagramUrl: 'https://www.instagram.com/bhavishyahighschool_hnk/',
  mapQuery: 'Bhavishya High School, Vijayapal Colony, Wadepally, Hanamkonda, Telangana 506001',
  announcement: 'ADMISSIONS OPEN 2026–27 | Give Your Child the Foundation for a Bright Future',
  // Set to true only after real, permitted parent reviews are added in programmes.js
  showTestimonials: false,
  intro: 'Established in 2015, Bhavishya High School is committed to creating an environment where students learn, explore, discover and grow. We believe education goes beyond textbooks. Our approach combines strong academic foundations, practical exposure, technology-enabled learning and character development.',
  chairmanMessage: 'At Bhavishya High School, we believe every child has the potential to achieve great things. Our commitment is to provide an encouraging learning environment that develops knowledge, confidence, discipline and strong values.',
}
export const waLink = (text = 'Hello, I would like to enquire about admissions at Bhavishya High School.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`
