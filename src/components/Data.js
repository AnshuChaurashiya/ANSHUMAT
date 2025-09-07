import { FiMapPin, FiUsers, FiTarget, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';


export const Cards = [
  {
    icon: (
      <svg
        aria-hidden="true"
        class="e-font-icon-svg e-fas-chalkboard-teacher"
        viewBox="0 0 640 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M208 352c-2.39 0-4.78.35-7.06 1.09C187.98 357.3 174.35 360 160 360c-14.35 0-27.98-2.7-40.95-6.91-2.28-.74-4.66-1.09-7.05-1.09C49.94 352-.33 402.48 0 464.62.14 490.88 21.73 512 48 512h224c26.27 0 47.86-21.12 48-47.38.33-62.14-49.94-112.62-112-112.62zm-48-32c53.02 0 96-42.98 96-96s-42.98-96-96-96-96 42.98-96 96 42.98 96 96 96zM592 0H208c-26.47 0-48 22.25-48 49.59V96c23.42 0 45.1 6.78 64 17.8V64h352v288h-64v-64H384v64h-76.24c19.1 16.69 33.12 38.73 39.69 64H592c26.47 0 48-22.25 48-49.59V49.59C640 22.25 618.47 0 592 0z"></path>
      </svg>
    ),
    title: "Educate",
    description:
      "Bringing practical learning and digital skills for everyone — making knowledge truly accessible.",
    action: "SUPPORT A PROJECT →",
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        class="e-font-icon-svg e-fas-business-time"
        viewBox="0 0 640 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M496 224c-79.59 0-144 64.41-144 144s64.41 144 144 144 144-64.41 144-144-64.41-144-144-144zm64 150.29c0 5.34-4.37 9.71-9.71 9.71h-60.57c-5.34 0-9.71-4.37-9.71-9.71v-76.57c0-5.34 4.37-9.71 9.71-9.71h12.57c5.34 0 9.71 4.37 9.71 9.71V352h38.29c5.34 0 9.71 4.37 9.71 9.71v12.58zM496 192c5.4 0 10.72.33 16 .81V144c0-25.6-22.4-48-48-48h-80V48c0-25.6-22.4-48-48-48H176c-25.6 0-48 22.4-48 48v48H48c-25.6 0-48 22.4-48 48v80h395.12c28.6-20.09 63.35-32 100.88-32zM320 96H192V64h128v32zm6.82 224H208c-8.84 0-16-7.16-16-16v-48H0v144c0 25.6 22.4 48 48 48h291.43C327.1 423.96 320 396.82 320 368c0-16.66 2.48-32.72 6.82-48z"></path>
      </svg>
    ),
    title: "Employ",
    description:
      "Training people in real tools, guiding them to real jobs — faster, smarter, and with purpose.",
    action: "SPONSOR A TRAINING →",
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        class="e-font-icon-svg e-fas-star"
        viewBox="0 0 576 512"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"></path>
      </svg>
    ),
    title: "Empower",
    description:
      "Giving people the platform, support, confidence, and community to grow, lead, and build better futures.",
    action: "EMPOWER A LIFE →",
  },
];

export const programs = [
    {
      hashtag: '#DIGITALFORALL',
      title: 'Digital Learning Circles',
      description: 'Bringing basic digital skills and tool access to first-generation learners in underserved communities.',
      metrics: [
        { icon: <FiMapPin className="text-red-500" />, text: 'Pilots: 3 villages' },
        { icon: <FiUsers className="text-blue-500" />, text: 'Learners: 120+' },
        { icon: <FiTarget className="text-green-500" />, text: 'Target: 500 by Q1 2026' }
      ],
      progress: 30,
      cta: 'Unlock Digital Learning →',
      color: 'from-blue-500 to-blue-600'
    },
    {
      hashtag: '#SKILLTOEARN',
      title: 'Skill Dossier (Pilot Program)',
      description: 'Micro-training on communication, spreadsheets, and job readiness for first-job seekers.',
      metrics: [
        { icon: <FiUsers className="text-blue-500" />, text: 'Sessions: 8' },
        { icon: <FiCheckCircle className="text-green-500" />, text: 'Completion Rate: 92%' },
        { icon: <FiTarget className="text-green-500" />, text: 'Target: 100 youth trained by Q4 2025' }
      ],
      progress: 20,
      cta: 'Build Job-Ready Skills →',
      color: 'from-green-500 to-green-600'
    },
    {
      hashtag: '#REALTALKCAREERS',
      title: 'Mentor Circle: Career Talks',
      description: 'Real professionals guiding students through career decisions and opportunities role exploration.',
      metrics: [
        { icon: <FiUsers className="text-blue-500" />, text: 'Mentors: 15' },
        { icon: <FiUsers className="text-blue-500" />, text: 'Sessions: 25' },
        { icon: <FiTarget className="text-green-500" />, text: 'Target: 50 mentors by end of year' }
      ],
      progress: 30,
      cta: 'Explore Career Journeys →',
      color: 'from-purple-500 to-purple-600'
    },
    {
      hashtag: '#HERWORKHERWAY',
      title: 'Women@Work Sessions',
      description: 'Safe, skill-building spaces for women to the grow confidence, income, and opportunities and employment.',
      metrics: [
        { icon: <FiUsers className="text-blue-500" />, text: 'Trained: 15' },
        { icon: <FiTrendingUp className="text-yellow-500" />, text: 'Score: 4.7/5' }
      ],
      progress: 30,
      cta: "Empower Her Future  →",
      color: 'from-pink-500 to-pink-600'
    },
    {
      hashtag: '#TECHFOREQUITY',
      title: 'Anshumat OpenLab',
      description: 'Creating AI-powered, open platforms to solve real problems in education and employment.',
      metrics: [
        { icon: <FiTarget className="text-green-500" />, text: 'Projects: 3' },
        { icon: <FiUsers className="text-blue-500" />, text: 'Contributors: 10' }
      ],
      progress: 23,
      cta: "Co-Create with Open Tech  →",
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      hashtag: '#LEADWHEREYOULIVE',
      title: 'Youth Action Camp',
      description: 'Empowering youth to solve local problems through action, leadership, and collaboration.',
      metrics: [
        { icon: <FiUsers className="text-blue-500" />, text: 'Youth Engaged: 40' },
        { icon: <FiTrendingUp className="text-yellow-500" />, text: 'Ideas Pitched: 12' }
      ],
      progress: 30,
      cta: "Lead Local Change   →",
      color: 'from-orange-500 to-orange-600'
    }
  ];