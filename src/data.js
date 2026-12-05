export const profile = {
  name: 'Aarohi Ruchita',
  handle: 'staaarohi',
  email: 'ruchita44aa@gmail.com',
  resume: '/Aarohi_Ruchita_Resume.pdf',
  links: [
    { label: 'GitHub', href: 'https://github.com/Ruc-hi21' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aarohi-ruchita-a50b71386/' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Ruc_hi21/' },
    { label: 'CodeChef', href: 'https://www.codechef.com/users/aarohi_p25' },
  ],
}

export const projects = [
  {
    name: 'AeroSentinel',
    tagline: 'Predictive maintenance for aircraft components',
    description:
      'Upload a CSV of sensor readings and AeroSentinel works out which of five aircraft components the data came from, then forecasts each unit’s remaining useful life with an 80% range, a four-band risk level and the sensors driving every call. Files it is unsure about are held back instead of guessed.',
    facts: [
      { value: '960', label: 'unseen test files routed, none to the wrong model' },
      { value: '9.6–10.7', label: 'cycles RMSE on NASA C-MAPSS' },
      { value: '90–93%', label: 'risk-band accuracy' },
    ],
    stack: ['Python', 'XGBoost', 'scikit-learn', 'SHAP', 'Optuna', 'Streamlit', 'Three.js', 'Next.js', 'PostgreSQL (Neon)'],
    credit: 'Built with Prem Singh',
    links: [
      { label: 'Open live demo', href: 'https://aaerosentinel.vercel.app/' },
      { label: 'View code', href: 'https://github.com/Ruc-hi21/AeroSentineL' },
    ],
  },
  {
    name: 'Scroll Performance Analyser',
    tagline: 'How smooth is your scroll, really?',
    description:
      'A browser tool that measures frame rate, layout shifts and long JavaScript tasks while you scroll, then exports a JSON report. It also runs small experiments: catching forced reflows, estimating paint cost, and comparing throttled and debounced scroll handlers side by side.',
    stack: ['JavaScript', 'PerformanceObserver', 'requestAnimationFrame', 'Chart.js'],
    links: [{ label: 'Open live demo', href: 'https://scrollperfanalyser.netlify.app/' }],
  },
  {
    name: 'TrustIssues – Food Edition',
    tagline: 'Can you trust what people say about food?',
    description:
      'A mobile app that scores how trustworthy user-generated food information is. I built the backend: a schema designed for fast search across large datasets, plus filtering and validation logic that feeds the trust score.',
    stack: ['MongoDB', 'Express', 'Node.js', 'React Native'],
    note: 'Link coming soon',
    links: [],
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript'] },
  { group: 'Frontend', items: ['React', 'React Native', 'Three.js'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { group: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL'] },
  { group: 'ML and data', items: ['XGBoost', 'scikit-learn', 'SHAP', 'Pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Seaborn'] },
  { group: 'Tools', items: ['Git and GitHub', 'Google Cloud', 'Vercel'] },
]

export const education = [
  { title: 'B.Tech, Computer Science (AI/ML)', place: 'Polaris School of Technology', now: true },
  { title: 'Class XII', place: 'Shivam School' },
  { title: 'Class X', place: 'The Tribhuvan School' },
]
