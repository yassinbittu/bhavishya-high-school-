import { Award, Atom, MonitorSmartphone, Compass, Sprout, UserRound, Cpu, Bot, Brain, Landmark, Trophy, Flower2, Music, Drama, BookOpen, FlaskConical, Library, Laptop, Presentation, PartyPopper, Dumbbell, Eye, Target, Heart, Calculator, Stethoscope, Medal, SpellCheck } from 'lucide-react'

export const whyChoose = [
  { icon: Award, title: 'Academic Excellence', text: 'Strong conceptual foundations with regular assessment and personal attention.' },
  { icon: Atom, title: 'IIT & Medical Foundation', text: 'Early, structured preparation in mathematics and science for competitive exams.' },
  { icon: MonitorSmartphone, title: 'Smart Learning', text: 'Technology-enabled teaching that makes ideas visual and easier to grasp.' },
  { icon: Compass, title: 'Experiential Education', text: 'Exhibitions, projects and hands-on activities that connect learning to life.' },
  { icon: Sprout, title: 'Holistic Development', text: 'Sports, yoga, music and culture alongside academics for balanced growth.' },
  { icon: UserRound, title: 'Individual Growth', text: 'Every child is encouraged to discover strengths and progress at their own pace.' },
]

export const programmes = [
  { id: 'early', title: 'Early Years', sub: 'Nursery · Play School · LKG · UKG', img: 'classActivities', icon: Sprout, to: '/academics#early-years',
    text: 'A warm, play-based start where little learners build language, curiosity and confidence.' },
  { id: 'primary', title: 'Primary Education', sub: 'Classes 1 – 5', img: 'classroom', icon: BookOpen, to: '/academics#primary',
    text: 'Strong basics in language, mathematics and environment through engaging, activity-rich lessons.' },
  { id: 'secondary', title: 'Secondary Education', sub: 'Classes 6 – 10', img: 'science', icon: FlaskConical, to: '/academics#secondary',
    text: 'Deeper subject understanding, analytical thinking and exam readiness, with foundation support.' },
]

export const foundation = [
  { icon: Atom, title: 'IIT Foundation', text: 'Concept-driven mathematics and science to prepare for engineering aspirations.' },
  { icon: Calculator, title: 'JEE Foundation', text: 'Early problem-solving practice aligned with future JEE preparation.' },
  { icon: Stethoscope, title: 'NEET Foundation', text: 'Building strong biology, chemistry and physics fundamentals.' },
  { icon: Heart, title: 'Medical Foundation', text: 'A solid base for students aiming at careers in medicine and health sciences.' },
  { icon: Medal, title: 'Olympiad Preparation', text: 'Guidance for subject Olympiads that sharpen reasoning and speed.' },
  { icon: SpellCheck, title: 'Spell Bee', text: 'Vocabulary and spelling skills that strengthen English communication.' },
]

export const activities = [
  { icon: Cpu, title: 'STEM Learning', img: 'stem', text: 'Hands-on science, technology, engineering and maths projects.' },
  { icon: Bot, title: 'Robotics', img: 'robotics', text: 'Building and programming to learn logic and creativity.' },
  { icon: Brain, title: 'AI-Based Learning', img: 'classActivities', text: 'Introducing students to smart tools and how technology thinks.' },
  { icon: Landmark, title: 'Financial Literacy', img: 'studentActivities', text: 'Early understanding of money, saving and responsible choices.' },
  { icon: Trophy, title: 'Sports', img: 'sports', text: 'Team games and fitness that build discipline and spirit.' },
  { icon: Flower2, title: 'Yoga', img: 'celebrations', text: 'Focus, flexibility and calm for growing minds.' },
  { icon: Music, title: 'Music', img: 'annual', text: 'Singing and instruments that nurture expression.' },
  { icon: Drama, title: 'Cultural Activities', img: 'cultural', text: 'Dance, drama and festivals that celebrate our heritage.' },
]

// TODO(school): publish only facilities confirmed by the school
export const facilities = [
  { icon: Presentation, title: 'Smart Classrooms', img: 'classroom', text: 'Classrooms designed for focused, interactive learning.' },
  { icon: FlaskConical, title: 'Science Learning', img: 'science', text: 'Experiments and exhibitions that bring concepts alive.' },
  { icon: Laptop, title: 'Computer Education', img: 'stem', text: 'Digital skills introduced step by step.' },
  { icon: Compass, title: 'Activity-Based Learning', img: 'classActivities', text: 'Learning by doing, exploring and presenting.' },
  { icon: Dumbbell, title: 'Sports & Physical Education', img: 'sports', text: 'Regular physical activity for health and teamwork.' },
  { icon: Library, title: 'Library', img: 'campus', text: 'A reading space to build curiosity and habit.' },
  { icon: PartyPopper, title: 'School Events', img: 'annual', text: 'Annual Day, celebrations and competitions through the year.' },
]

export const vmv = [
  { icon: Eye, title: 'Vision', text: 'To nurture confident, capable and compassionate learners who are ready to lead tomorrow.' },
  { icon: Target, title: 'Mission', text: 'To provide strong academics, innovative learning and holistic development in a caring environment.' },
  { icon: Heart, title: 'Values', text: 'Discipline, integrity, curiosity, respect and a commitment to lifelong learning.' },
]

export const faqs = [
  { q: 'Which classes are available?', a: 'Bhavishya High School offers Nursery / Play School, LKG, UKG and Classes 1 to 10.' },
  { q: 'Is the school English medium?', a: 'Yes, Bhavishya High School is an English medium school.' },
  { q: 'Does Bhavishya offer IIT Foundation?', a: 'Yes. IIT Foundation and JEE Foundation programmes are part of our academic offering.' },
  { q: 'Is Medical Foundation available?', a: 'Yes. We offer Medical Foundation and NEET Foundation programmes.' },
  { q: 'Does the school provide Olympiad preparation?', a: 'Yes, Olympiad preparation and Spell Bee are offered to interested students.' },
  { q: 'How can parents enquire about admissions?', a: 'Fill in the admission enquiry form on this website, message us on WhatsApp, call the school office or visit the campus.' },
  { q: 'Where is the school located?', a: 'Kanakadurga Colony, Vijayapal Colony, Wadepally, Hanamkonda, Telangana – 506001.' },
  { q: 'How can parents contact the school?', a: 'Call +91 90636 63360, +91 90636 63364 or +91 90145 63360, or email bhavishyaschoolhnk@gmail.com.' },
]

// SAMPLE entries only. Replace with genuine reviews (with permission), then set site.showTestimonials = true
export const testimonials = [
  { name: 'Parent Name', cls: 'Class X', rating: 5, text: 'Replace this with a genuine parent review provided by the school.' },
  { name: 'Parent Name', cls: 'Class V', rating: 5, text: 'Replace this with a genuine parent review provided by the school.' },
]
