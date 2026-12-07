export const PORTFOLIO_CONFIG = {
  // Update your personal details here. The UI reads from this single file.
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
    // Replace with the email address you want visitors to contact.
    email: 'your.email@example.com'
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
