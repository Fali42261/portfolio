export const PORTFOLIO_CONFIG = {
  identity: {
    name: 'Your Name',
    initials: 'YN',
    role: 'Full Stack Engineer',
    headline: 'Building reliable products from idea to production.',
    experienceYears: '7.7+',
    location: 'India',
    availability: 'Open to opportunities'
  },
  contact: {
    email: 'your.email@example.com',
    apiBaseUrl: 'http://localhost:5000/api'
  },
  social: {
    github: 'https://github.com/your-github',
    linkedin: 'https://www.linkedin.com/in/your-linkedin/'
  },
  assets: {
    profileImage: 'assets/images/profile-placeholder.svg',
    resume: 'assets/files/resume.pdf'
  }
} as const;
