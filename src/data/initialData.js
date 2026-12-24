export const initialData = {
  personal: {
    fullName: 'Priya Verma',
    title: 'MERN Stack Developer',
    email: 'priyaverma@gmail.com',
    phone: '+91 90000 00000',
    github: 'github.com/priyaverma',
    linkedin: 'linkedin.com/in/priyaverma',
    summary:
      'MERN Stack developer with 2 years of experience building MERN applications end to end. Comfortable owning a feature from database schema to deployed UI, with a focus on clean APIs and fast, maintainable frontends.',
  },
  experience: [
    {
      id: 'exp-1',
      company: 'Innosoft Technologies',
      role: 'MERN Stack Developer',
      startDate: '2026-06',
      endDate: 'Present',
      description:
        'Built and maintained REST APIs in Node.js / Express and React dashboards used by internal teams. Led migration of the client dashboard from class components to React hooks, cutting bundle size by 30%.',
    },
    {
      id: 'exp-2',
      company: 'Techify Solutions',
      role: 'Frontend Developer Intern',
      startDate: '2026-01',
      endDate: '2026-06',
      description:
        'Shipped responsive UI components in React and Tailwind CSS for an internal analytics tool. Wrote unit tests with Jest, raising coverage from 40% to 75%.',
    }
  ],
  education: [
    {
      id: 'edu-1',
      institute: 'New L.J. Institute of Engineering and Technology',
      degree: 'B.E. in Computer Science',
      startDate: '2023',
      endDate: '2027',
      details: 'CGPA: 8.89/10',
    }
  ],
  skills: ['HTML5','CSS3','JavaScript','MongoDB','Express','React.js','Node.js','Tailwind CSS','REST APIs']
};
