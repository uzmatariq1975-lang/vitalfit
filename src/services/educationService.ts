import { Course } from "../types";

export async function fetchCourseContent(courseTitle: string): Promise<Course> {
  const response = await fetch("/api/ai/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      schemaName: "EducationCourse",
      prompt: `Generate a comprehensive course structure and content for "${courseTitle}". 
      Include at least 8 detailed lessons with high-quality reading material in the "content" field.
      
      Requirements for specific courses if applicable:
      - Functional English: Cover Parts of Speech, Tenses, Sentence Structure, Business Writing, Active/Passive Voice, Common Errors, Presentation Skills, Technical Vocab.
      - Islamic Studies: Cover Quranic Sciences, Hadith, Pillars of Islam, Seerah, Ethics, Human Rights, Economics, Science.
      - Computer Programming: Cover Logic/Pseudocode, Variables/Types, Conditionals, Loops, Functions, Arrays, Debugging, OOP Basics.
      - AICT: Cover Hardware/OS, Office/Workspace, Networking, Cloud, Cybersecurity, Databases, Web Tech, Emerging Tech (AI, IoT).`
    })
  });

  if (!response.ok) {
    throw new Error("Failed to generate course content");
  }

  return response.json();
}
