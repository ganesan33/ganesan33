// Every word on the profile lives here. Change it, then run: node scripts/build-static.mjs
export const person = {
  name: 'Ganesan G',
  line: 'Software engineer. AI agents, backends and cloud.',
  now: 'SDE intern at Firstsource. Works with Python, Django, Node.js, React, Azure and Docker.',
  site: 'https://ganesan.works',
  blog: 'https://blogs.ganesan.works',
  linkedin: 'https://www.linkedin.com/in/ganesan-g-14b1852a2',
  email: 'ganesanz3tg@gmail.com',
};

// The words inside each picture are drawn by scripts/wall/compose.py
export const projects = [
  { id: 'agents', alt: 'Agentic AI: Claude, Lyzr and Copilot agents that share work.', link: 'https://blogs.ganesan.works/a2a-wrapper-copilot-studio-lyzr' },
  { id: 'attendance', alt: 'Smart Attendance: marks a class present by face, and refuses a photo.', link: 'https://blogs.ganesan.works/face-attendance-anti-spoofing' },
  { id: 'eduflow', alt: 'EduFlow: video courses that continue where you stopped.', link: 'https://github.com/ganesan33/eduflow' },
];

export const work = [
  { id: 'writing', alt: 'Tech blog: linking Copilot and Lyzr agents, and face attendance that a photo cannot fool.', link: 'https://blogs.ganesan.works' },
  { id: 'opensource', alt: 'Open source: CSRF work for cookie sign-in, merged into django-modern-rest.', link: 'https://github.com/wemake-services/django-modern-rest/pull/1718' },
];

export const skills = [
  ['Python', 'python'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Java', 'openjdk'], ['React', 'react'], ['Next.js', 'nextdotjs'], ['Node.js', 'nodedotjs'], ['Django', 'django'],
  ['Flask', 'flask'], ['PostgreSQL', 'postgresql'], ['MongoDB', 'mongodb'], ['Firebase', 'firebase'], ['Azure', 'microsoftazure'], ['Azure DevOps', 'azuredevops'], ['Docker', 'docker'], ['Git', 'git'],
];
