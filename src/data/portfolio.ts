export const profile = {
  name: 'Abishek Prasad Subramanian',
  role: 'Software Engineer',
  tagline: 'Building ideas into reality.',
  location: 'India',
  phone: '+91 8610901231',
  email: 'abishekarru@gmail.com',
  linkedin: 'https://linkedin.com/in/abishek-prasad-subramanian',
  github: '',
  summary:
    "B.Tech Information Technology graduate (2026) with hands-on full-stack development experience using the MERN stack, strong fundamentals in Data Structures & Algorithms and OOP, and exposure to Agile/Scrum, RESTful API design, unit testing, and machine learning. Built and shipped a production-style crypto payment gateway and a satellite-imagery change-detection model during a 4-month software development internship and academic projects. Seeking an entry-level Software Developer role to apply strong problem-solving skills to scalable application development.",
}

export const education = {
  degree: 'B.Tech, Information Technology',
  school: 'Saranathan College of Engineering',
  location: 'Tiruchirappalli, Tamil Nadu',
  year: '2026',
  cgpa: '7.8 / 10',
}

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'SQL'],
  },
  {
    title: 'Core CS',
    skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems'],
  },
  {
    title: 'Web & App Development',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'RESTful APIs', 'FastAPI'],
  },
  {
    title: 'Data Science & ML',
    skills: ['NumPy', 'Pandas', 'Scikit-Learn', 'Matplotlib', 'PyTorch', 'LangChain', 'LLM', 'RAG'],
  },
  {
    title: 'Cloud (AWS)',
    skills: ['EC2', 'EBS', 'EFS', 'S3', 'RDS', 'Route 53'],
  },
  {
    title: 'DevOps & Methodology',
    skills: ['Agile/Scrum', 'CI/CD', 'GitHub Actions', 'Docker', 'Vagrant', 'Unit Testing'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux'],
  },
]

export const experience = [
  {
    role: 'Project Intern',
    company: 'nStore Retech Pvt. Ltd.',
    location: 'Chennai, Tamil Nadu (Hybrid)',
    period: 'Jun 2025 – Sep 2025',
    points: [
      'Developed and deployed full-stack features using the MERN stack within an Agile/Scrum team, participating in sprint planning and daily standups to deliver production-ready functionality.',
      'Engineered JWT-based authentication and role-based access control (RBAC), securing user sessions across multiple permission levels and reducing unauthorized access risk.',
      'Integrated crypto payment flows (MetaMask, WalletConnect, Coinbase Wallet) using ethers.js and Web3Modal, enabling secure on-chain transactions.',
      'Designed and documented 10+ RESTful API endpoints and managed MongoDB schemas supporting real-time application data.',
      'Wrote unit tests to validate API functionality and catch regressions before deployment, improving code reliability.',
    ],
  },
]

export const projects = [
  {
    title: 'Crypto Payment Gateway',
    subtitle: 'Solo Project',
    description:
      'A full-stack crypto payment gateway supporting MetaMask and Coinbase Wallet, with secure transaction handling and automated refund logic.',
    points: [
      'Built full-stack crypto payment gateway integrating MetaMask & Coinbase Wallet',
      'Used Web3Modal and ethers.js for wallet connection and on-chain transactions',
      'Implemented secure transaction handling with automated refunds',
    ],
    tags: ['React', 'Node.js', 'ethers.js', 'Web3Modal', 'MongoDB'],
    accent: 'violet',
  },
  {
    title: 'Multi-Class Change Detection in SAR Images',
    subtitle: 'Machine Learning',
    description:
      'A Siamese U-Net deep learning model detecting land-cover changes in multi-temporal satellite imagery, classifying man-made vs. natural changes.',
    points: [
      'Designed a Siamese U-Net model to detect land-cover changes across time',
      'Built a custom hybrid loss function and automated Google Earth Engine data pipeline',
      'Classified changes into man-made vs. natural categories using NDVI & brightness analysis',
    ],
    tags: ['PyTorch', 'Siamese U-Net', 'Google Earth Engine', 'NDVI'],
    accent: 'cyan',
  },
  {
    title: 'Smart Solar Load Management System',
    subtitle: 'ML + IoT',
    description:
      'An ML-driven system optimizing solar energy allocation using real-time IoT sensor data, improving load-balancing between critical and non-critical loads.',
    points: [
      'Built an ML-driven system to optimize solar energy allocation',
      'Consumed real-time IoT sensor data for decision-making',
      'Improved load-balancing between critical and non-critical loads',
    ],
    tags: ['Python', 'Scikit-Learn', 'IoT', 'Real-time Data'],
    accent: 'pink',
  },
]

export const certifications = [
  { name: 'Python for Data Science, AI & Development', issuer: 'IBM', year: '2023' },
  { name: 'Data Science Orientation', issuer: 'IBM', year: '2023' },
]
