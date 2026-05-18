import { Course } from "../types";

export const COURSES: Course[] = [
  {
    id: "english-001",
    title: "Functional English",
    description: "Enhancing professional communication, grammar, writing, and speaking skills for daily and technical usage.",
    category: "education",
    image_url: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800", // professional communication tools vibe
    total_lessons: 8,
    progress: 0,
    lessons: [
      { title: "Parts of Speech", content: "Detailed content about Nouns, Pronouns, Verbs, Adjectives, Adverbs, Prepositions, Conjunctions, and Interjections.", completed: false },
      { title: "Tenses", content: "Mastering Present, Past, and Future tenses with their respective continuous, perfect, and perfect continuous forms.", completed: false },
      { title: "Sentence Structure", content: "Understanding Subject-Verb agreement, clause types, and simple, compound, and complex sentences.", completed: false },
      { title: "Business Writing", content: "Guidelines for writing professional emails, reports, and formal letters with appropriate tone and structure.", completed: false },
      { title: "Active & Passive Voice", content: "When and how to use active vs. passive voice for clarity and emphasis in writing.", completed: false },
      { title: "Common Grammatical Errors", content: "Identifying and fixing frequent mistakes in English usage and common pitfalls for non-native speakers.", completed: false },
      { title: "Presentation Skills", content: "Techniques for delivering effective oral presentations, managing stage fright, and creating engaging slides.", completed: false },
      { title: "Technical Vocabulary", content: "Building a bank of words and phrases specifically used in technical and professional environments.", completed: false },
    ]
  },
  {
    id: "islamic-001",
    title: "Islamic Studies",
    description: "Comprehensive study of Islamic history, ethics, belief systems, and contemporary social values.",
    category: "wellness",
    image_url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800", // Geometry and script vibe
    total_lessons: 8,
    progress: 0,
    lessons: [
      { title: "Introduction to Quranic Sciences", content: "History of revelation, compilation, and preservation of the Quran. Understanding Wahy and key themes.", completed: false },
      { title: "Hadith & Sunnah", content: "The significance of Prophetic traditions in Islamic law and daily life. Types of Hadith and their authenticity.", completed: false },
      { title: "Pillars of Islam", content: "In-depth study of Shahadah, Salah, Zakat, Sawm, and Hajj. Their spiritual and social impacts.", completed: false },
      { title: "Seerah of Prophet Muhammad (PBUH)", content: "Life journey of the final Prophet from before prophethood to the migration (Hijrah) and establishment of Medina.", completed: false },
      { title: "Islamic Ethics & Morality", content: "The concept of Akhlaq, personal character development, and responsibilities towards family and society.", completed: false },
      { title: "Human Rights in Islam", content: "Understanding justice, equality, and the rights of individuals, minorities, and women in an Islamic framework.", completed: false },
      { title: "Economic System in Islam", content: "Core principles of Islamic finance, Riba prohibition, Zakat distribution, and social welfare concepts.", completed: false },
      { title: "Islam & Modern Science", content: "Exploring the relationship between Islamic teachings and scientific discovery throughout history and in the modern age.", completed: false },
    ]
  },
  {
    id: "aict-001",
    title: "AICT Course",
    description: "Practical application of information technology, computer networks, cloud tools, and modern digital ecosystems.",
    category: "anatomy",
    image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800", // Tech vibe
    total_lessons: 8,
    progress: 0,
    lessons: [
      { title: "Computer Hardware & OS", content: "Understanding the components of a computer and how Operating Systems manage resources.", completed: false },
      { title: "MS Office / Google Workspace", content: "Mastering productivity tools for creating documents, analysis spreadsheets, and presentations.", completed: false },
      { title: "Networking & Internet Basics", content: "How data travels across the web. Understanding IP addresses, routers, and the structure of the internet.", completed: false },
      { title: "Cloud Computing", content: "Introduction to SaaS, PaaS, and IaaS. Benefits of storing data and running applications in the cloud.", completed: false },
      { title: "Cybersecurity Fundamentals", content: "Protecting digital assets. Understanding firewalls, encryption, and safe browsing habits.", completed: false },
      { title: "Database Management Basics", content: "How information is organized and retrieved. Introduction to tables, rows, and basic search queries.", completed: false },
      { title: "Introduction to Web Technologies", content: "How websites work. Overview of HTML, CSS, and how browsers render content.", completed: false },
      { title: "Emerging Tech (AI, IoT)", content: "The future of technology. Exploring Artificial Intelligence, the Internet of Things, and their impacts.", completed: false },
    ]
  },
  {
    id: "prog-001",
    title: "Computer Programming",
    description: "Fundamental concepts of programming, algorithms, logic building, and problem-solving.",
    category: "anatomy",
    image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800", // Motherboard vibe
    total_lessons: 8,
    progress: 0,
    lessons: [
      { title: "Introduction to Logic & Pseudocode", content: "Learning how to think like a programmer. Designing logic steps before writing actual code.", completed: false },
      { title: "Variables & Data Types", content: "Understanding how computers store information. Integers, strings, booleans, and floats explained.", completed: false },
      { title: "Conditional Statements (If-Else)", content: "Making decisions in programs. How to control flow based on conditions and logical operators.", completed: false },
      { title: "Loops (For, While)", content: "Mastering repetition. Iterating over data and executing code blocks multiple times efficiently.", completed: false },
      { title: "Functions & Scope", content: "Building reusable code blocks. Understanding local vs. global scope and passing arguments.", completed: false },
      { title: "Arrays & Data Structures", content: "Storing collections of data. Introduction to lists, arrays, and basic data organization.", completed: false },
      { title: "Basic Debugging", content: "Techniques for finding and fixing errors. Reading error messages and using console logs effectively.", completed: false },
      { title: "Object-Oriented Programming (OOP) Basics", content: "Introduction to classes, objects, and the principles of encapsulation and modularity.", completed: false },
    ]
  }
];
