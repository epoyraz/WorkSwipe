export interface Job {
  id: string;
  title: string;
  company: string;
  companyVerified: boolean;
  salaryRange: string;
  location: string;
  type: string;
  schedule: string;
  matchPercentage: number;
  description: string;
  responsibilities: string[];
  requirements: { label: string; value: string }[];
  skills: string[];
  companyLogo: string;
  coverImage: string;
  cultureImages: string[];
  cultureQuote: string;
}

export const JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior UX Designer',
    company: 'TechFlow',
    companyVerified: true,
    salaryRange: '$140k - $185k',
    location: 'Remote (USA)',
    type: 'Hybrid',
    schedule: 'Full-time',
    matchPercentage: 98,
    description:
      'Join our award-winning design team to shape the future of collaborative productivity. We\'re looking for a visionary designer to lead our core mobile experiences and design system evolution.',
    responsibilities: [
      'Lead the end-to-end design process for new mobile features.',
      'Collaborate with engineering and product to define roadmaps.',
      'Maintain and evolve our scalable Design System.',
    ],
    requirements: [
      { label: 'Experience', value: '5+ Years in Product Design' },
      { label: 'Tools', value: 'Figma, Protopie, Framer' },
    ],
    skills: ['Figma', 'React Native', 'UX Research'],
    companyLogo: 'https://i.pravatar.cc/100?img=11',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    cultureImages: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    ],
    cultureQuote:
      'We believe in high autonomy and rapid iteration. We value people who take ownership of the entire user journey.',
  },
  {
    id: '2',
    title: 'Frontend Engineer',
    company: 'Stripe',
    companyVerified: true,
    salaryRange: '$160k - $220k',
    location: 'San Francisco, CA',
    type: 'On-site',
    schedule: 'Full-time',
    matchPercentage: 95,
    description:
      'Build the future of internet payments. We need exceptional frontend engineers to create seamless, beautiful payment experiences used by millions of businesses worldwide.',
    responsibilities: [
      'Build and maintain high-performance React applications.',
      'Create accessible, responsive UI components.',
      'Optimize bundle size and rendering performance.',
    ],
    requirements: [
      { label: 'Experience', value: '4+ Years in Frontend' },
      { label: 'Tools', value: 'React, TypeScript, GraphQL' },
    ],
    skills: ['React', 'TypeScript', 'GraphQL'],
    companyLogo: 'https://i.pravatar.cc/100?img=12',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    cultureImages: [
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
    ],
    cultureQuote:
      'We\'re optimistic about the future of the internet economy and the role technology plays in making it more accessible.',
  },
  {
    id: '3',
    title: 'Product Manager',
    company: 'Notion',
    companyVerified: true,
    salaryRange: '$150k - $200k',
    location: 'Remote',
    type: 'Remote',
    schedule: 'Full-time',
    matchPercentage: 91,
    description:
      'Shape the future of how teams collaborate. We\'re looking for a PM who is passionate about productivity tools and has a keen eye for elegant user experiences.',
    responsibilities: [
      'Define product strategy and roadmap for core features.',
      'Work closely with design and engineering to ship weekly.',
      'Analyze user feedback and metrics to drive decisions.',
    ],
    requirements: [
      { label: 'Experience', value: '5+ Years in Product Management' },
      { label: 'Skills', value: 'SQL, Analytics, User Research' },
    ],
    skills: ['Strategy', 'SQL', 'User Research'],
    companyLogo: 'https://i.pravatar.cc/100?img=13',
    coverImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    cultureImages: [
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
    ],
    cultureQuote:
      'We make tools that are as powerful as they are beautiful. Simplicity is our north star.',
  },
  {
    id: '4',
    title: 'iOS Developer',
    company: 'Airbnb',
    companyVerified: true,
    salaryRange: '$155k - $210k',
    location: 'New York, NY',
    type: 'Hybrid',
    schedule: 'Full-time',
    matchPercentage: 88,
    description:
      'Help us build world-class mobile experiences for travelers and hosts. We need an iOS developer who cares deeply about craft and performance.',
    responsibilities: [
      'Develop and maintain the Airbnb iOS application.',
      'Implement complex UI animations and transitions.',
      'Collaborate on our mobile design system.',
    ],
    requirements: [
      { label: 'Experience', value: '4+ Years in iOS Development' },
      { label: 'Tools', value: 'Swift, SwiftUI, UIKit' },
    ],
    skills: ['Swift', 'SwiftUI', 'UIKit'],
    companyLogo: 'https://i.pravatar.cc/100?img=14',
    coverImage: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800',
    cultureImages: [
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400',
    ],
    cultureQuote:
      'Belong anywhere. We believe in creating a world where everyone can feel at home.',
  },
  {
    id: '5',
    title: 'Data Scientist',
    company: 'Spotify',
    companyVerified: true,
    salaryRange: '$145k - $195k',
    location: 'Remote (EU)',
    type: 'Remote',
    schedule: 'Full-time',
    matchPercentage: 85,
    description:
      'Use data to personalize music discovery for 500M+ users. We\'re looking for a data scientist who can turn insights into algorithmic magic.',
    responsibilities: [
      'Build and improve recommendation algorithms.',
      'Analyze listening patterns and user engagement.',
      'Collaborate with product teams on A/B experiments.',
    ],
    requirements: [
      { label: 'Experience', value: '3+ Years in Data Science' },
      { label: 'Tools', value: 'Python, TensorFlow, SQL' },
    ],
    skills: ['Python', 'ML', 'SQL'],
    companyLogo: 'https://i.pravatar.cc/100?img=15',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
    cultureImages: [
      'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400',
    ],
    cultureQuote:
      'Audio is our canvas. We believe in the power of sound to move people and connect cultures.',
  },
];

export interface Match {
  id: string;
  company: string;
  logo: string;
  isNew: boolean;
}

export const MATCHES: Match[] = [
  { id: '1', company: 'Stark Tech', logo: 'https://i.pravatar.cc/80?img=60', isNew: true },
  { id: '2', company: 'Creative Co', logo: 'https://i.pravatar.cc/80?img=61', isNew: true },
  { id: '3', company: 'Nexus Inc', logo: 'https://i.pravatar.cc/80?img=62', isNew: true },
  { id: '4', company: 'Velocity', logo: 'https://i.pravatar.cc/80?img=63', isNew: true },
  { id: '5', company: 'Global Ltd', logo: 'https://i.pravatar.cc/80?img=64', isNew: false },
];

export interface ChatMessage {
  id: string;
  company: string;
  logo: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  online: boolean;
}

export const CHATS: ChatMessage[] = [
  {
    id: '1',
    company: 'Meta-Design Lab',
    logo: 'https://i.pravatar.cc/80?img=50',
    lastMessage: 'Hey! We saw your portfolio and would love to chat about the Senior Product Designer role...',
    time: '2m ago',
    unread: true,
    online: true,
  },
  {
    id: '2',
    company: 'DataViz Systems',
    logo: 'https://i.pravatar.cc/80?img=51',
    lastMessage: "Thanks for the update. Let's touch base next Tuesday.",
    time: '1h ago',
    unread: false,
    online: false,
  },
  {
    id: '3',
    company: 'NeoBank',
    logo: 'https://i.pravatar.cc/80?img=52',
    lastMessage: 'The interview invite has been sent to your email.',
    time: '3h ago',
    unread: false,
    online: false,
  },
  {
    id: '4',
    company: 'CloudStream',
    logo: 'https://i.pravatar.cc/80?img=53',
    lastMessage: "We've received your application. We'll get back to you soon.",
    time: 'Yesterday',
    unread: false,
    online: false,
  },
  {
    id: '5',
    company: 'Pulse Marketing',
    logo: 'https://i.pravatar.cc/80?img=54',
    lastMessage: 'Are you available for a quick 15-minute call tomorrow?',
    time: 'Tuesday',
    unread: false,
    online: false,
  },
  {
    id: '6',
    company: 'GreenScape Tech',
    logo: 'https://i.pravatar.cc/80?img=55',
    lastMessage: 'Matching successful! Introduce yourself to the team.',
    time: 'Monday',
    unread: false,
    online: false,
  },
];

export const ROLES = [
  { id: '1', name: 'Software Engineer', icon: 'code' as const },
  { id: '2', name: 'Product Designer', icon: 'palette' as const },
  { id: '3', name: 'Marketing', icon: 'campaign' as const },
  { id: '4', name: 'Sales', icon: 'trending-up' as const },
  { id: '5', name: 'Data Science', icon: 'insights' as const },
  { id: '6', name: 'Content Creator', icon: 'movie-filter' as const },
];

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  period: string;
  isCurrent: boolean;
  description: string;
  logo: string;
}

export const USER_PROFILE = {
  name: 'Alex Rivera',
  title: 'Senior Product Designer',
  location: 'San Francisco',
  avatar: 'https://i.pravatar.cc/200?img=33',
  openToWork: true,
  resume: {
    name: 'ALEX_RIVERA_CV_2024.PDF',
    uploadedDate: 'Jan 15',
    size: '2.4 MB',
  },
  skills: [
    'Product Strategy',
    'Figma',
    'UI/UX Design',
    'Prototyping',
    'User Research',
    'SwiftUI',
  ],
  moreSkillsCount: 8,
  experience: [
    {
      id: '1',
      title: 'Senior Designer',
      company: 'Meta',
      period: 'Jan 2022 - Present',
      isCurrent: true,
      description:
        'Leading the design systems team for the Reality Labs division, focusing on spatial interface paradigms.',
      logo: 'https://i.pravatar.cc/60?img=40',
    },
    {
      id: '2',
      title: 'Product Designer',
      company: 'Spotify',
      period: '2019 - 2021',
      isCurrent: false,
      description:
        'Redesigned the creator dashboard experience, resulting in a 15% increase in weekly active creators.',
      logo: 'https://i.pravatar.cc/60?img=41',
    },
  ] as WorkExperience[],
};
