
export const BASE = '/images/hero-images/'

const i = (file, alt, category, title, available = false) => ({
  file,
  alt,
  category,
  title,
  available,
})

export const IMG = {
  logo: i('logo.jpg', 'Bhavishya High School Logo', 'Brand', 'Logo', true),

  campus: i('campus.jpg', 'Bhavishya School Campus', 'Campus', 'Our Campus', true),

  poster: i('achievements-poster.jpg', 'Student Achievements', 'Student Activities', 'Student Recognition', true),

  hero: i('hero.jpg', 'Bhavishya School Students', 'Campus', 'Students'),

  classroom: i('classroom.jpg', 'School Classroom', 'Classroom', 'Classroom Learning'),

  chairman: i(
  'chairman.png',
  'Teegala Sridhar, Chairman of Bhavishya High School',
  'Brand',
  'Chairman',
  true
),

  science: i('science-exhibition.jpg', 'Science Exhibition', 'Science Exhibition', 'Science Exhibition'),

  annual: i('annual-day.jpg', 'Annual Day Celebration', 'Annual Day', 'Annual Day'),

  sports: i('sports-day.jpg', 'Sports Day', 'Sports', 'Sports Activities'),

  cultural: i('cultural-events.jpg', 'Cultural Activities', 'Cultural Activities', 'Cultural Events'),

  robotics: i('robotics.jpg', 'Robotics Activities', 'Student Activities', 'Robotics'),

  stem: i('stem-activities.jpg', 'STEM Activities', 'Student Activities', 'STEM Learning'),

  classActivities: i('classroom-activities.jpg', 'Classroom Activities', 'Classroom', 'Classroom Activities'),

  celebrations: i('celebrations.jpg', 'School Celebrations', 'Cultural Activities', 'Celebrations'),

  studentActivities: i('student-activities.jpg', 'Student Activities', 'Student Activities', 'Student Activities',true),

  competitions: i('competitions.jpg', 'Student Competitions', 'Student Activities', 'Competitions', true),
}

// IMAGE HELPERS
export const imgSrc = (key) => `${BASE}${IMG[key].file}`

export const isAvail = (key) => !!IMG[key]?.available

export const availableOf = (keys) => keys.filter(isAvail)

// HERO SLIDER - RETURNS ACTUAL IMAGE PATHS
export const heroKeys = availableOf([
  'campus',
  'poster',
  'hero',
  'science',
  'annual',
  'sports',
  'cultural',
  'studentActivities',
  'competitions',
]).map(imgSrc)

// EVENT GALLERY
export const eventKeys = availableOf([
  'science',
  'annual',
  'sports',
  'cultural',
  'robotics',
  'stem',
  'classActivities',
  'celebrations',
  'studentActivities',
  'competitions',
  'poster',
])

// GALLERY
export const galleryCategories = [
  'Campus',
  'Classroom',
  'Science Exhibition',
  'Sports',
  'Annual Day',
  'Cultural Activities',
  'Student Activities',
]

export const galleryKeys = Object.keys(IMG).filter(
  (key) => !['logo', 'chairman'].includes(key) && isAvail(key)
)
