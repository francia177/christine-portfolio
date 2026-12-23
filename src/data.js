// Edit everything about you here. Empty strings are safe placeholders.
const images = import.meta.glob('./assets/images/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })
const pdfs = import.meta.glob('./assets/resume/*.pdf', { eager: true, query: '?url', import: 'default' })
export const image = (file) => images[`./assets/images/${file}`]
export const resumeUrl = Object.values(pdfs)[0]

export const profile = {
  name: 'Christine Francia',
  title: 'Aspiring Web Developer',
  intro: "I'm an aspiring web developer passionate about creating modern, responsive, and user-friendly websites. I enjoy learning new technologies and solving problems through web development.",
  photo: '1.jpg',
  email: 'tinfrancia71@gmail.com',
  github: 'https://github.com/francia177',
  linkedin: 'https://www.linkedin.com/in/christine-francia-a5b291447/',
  facebook: 'https://www.facebook.com/profile.php?id=100076084985898',
  formEndpoint: '', // e.g. your Formspree URL
}

export const about = [
  ['Background', "I'm from Tanza, Cavite. I have been interested in technology since I was 17."],
  ['Education', 'BS in Information Technology, Cavite State University - Tanza Campus.'],
  ['Interests', 'Web development, responsive design, and learning new tools.'],
  ['Strengths', 'Responsive design and prototyping: I build wireframes first, so layouts look clean and work smoothly on mobile, tablet, and desktop. Attention to detail and troubleshooting: I enjoy fixing layout bugs and refining interactive elements. Continuous learning: I pick up new front-end frameworks, libraries, and design tools quickly.'],
  ['Career goal', 'I am working toward a role as a Front-End Developer, where I can build accessible, responsive, and user-friendly websites while continuing to grow my technical and design skills.'],
]

// Remove anything you don't know or aren't learning.
export const technical = [
  ['HTML', 'Semantic, accessible page structure.'],
  ['CSS', 'Layouts with Flexbox and Grid.'],
  ['JavaScript', 'Interactivity and application logic.'],
  ['ReactJS', 'Reusable components and state.'],
  ['Tailwind CSS', 'Fast, responsive utility styling.'],
  ['PHP', 'Server-side scripting.'],
  ['MySQL', 'Relational databases and queries.'],
  ['Git', 'Version control for projects.'],
]
export const personal = ['Communication', 'Teamwork', 'Problem-Solving', 'Time Management', 'Adaptability', 'Creativity']
export const tools = ['VS Code', 'Git', 'GitHub']

export const projects = [
  { title: "Christine's To-Do List", category: 'Web Application', description: 'A simple task management application that allows users to add tasks, mark them as completed, undo completed tasks, and delete tasks.', tech: ['ReactJS', 'JavaScript', 'CSS'], image: '2.png', url: 'https://todolistfranciachristine.vercel.app/', github: 'https://github.com/francia177/Todo-List' },
  { title: "Christine's Calculator", category: 'Web Application', description: 'A simple and interactive calculator that performs basic arithmetic operations, including addition, subtraction, multiplication, and division.', tech: ['ReactJS', 'JavaScript', 'CSS'], image: '3.png', url: 'https://francia-christine-calculator.vercel.app/', github: 'https://github.com/francia177/Francia-Christine-calculator' },
]

export const education = [
  { title: 'BS in Information Technology', place: 'Cavite State University - Tanza Campus', date: '2024-2028', text: 'Developing knowledge and skills in programming, web development, database management, and software development.' },
  { title: 'Senior High School', place: 'Tanza National Trade School', date: '2022-2024', text: '' },
  { title: 'Junior High School', place: 'Tanza National Comprehensive High School', date: '2017-2022', text: '' },
  { title: 'Elementary', place: 'Tambo Munti Kulit Elementary School', date: '2011-2017', text: '' },
]

export const experience = [
  { title: "Christine's To-Do List", place: 'Personal Web Development Project', date: '2026', text: 'Developed an interactive task management application that allows users to add tasks, mark tasks as completed, undo completion, and delete tasks.' },
  { title: "Christine's Calculator", place: 'Personal Web Development Project', date: '2026', text: 'Developed a functional calculator application with an interactive interface that performs basic arithmetic operations.' },
]
