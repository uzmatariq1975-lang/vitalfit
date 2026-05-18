import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Backend Engine Endpoint
app.post("/api/ai/generate", async (req, res) => {
  const { prompt, schemaName } = req.body;

  if (!prompt || !schemaName) {
    return res.status(400).json({ error: "Prompt and schemaName are required" });
  }

  // Map schema name to actual schema
  const schemas: Record<string, any> = {
    UserProfile: {
      type: Type.OBJECT,
      properties: {
        display_name: { type: Type.STRING },
        avatar_url: { type: Type.STRING },
        level: { type: Type.NUMBER },
        xp: { type: Type.NUMBER },
        xp_max: { type: Type.NUMBER },
        steps_today: { type: Type.NUMBER },
        steps_goal: { type: Type.NUMBER },
        calories_today: { type: Type.NUMBER },
        calories_goal: { type: Type.NUMBER },
        study_minutes_today: { type: Type.NUMBER },
        study_minutes_goal: { type: Type.NUMBER },
        motivation_quote: { type: Type.STRING },
        is_authenticated: { type: Type.BOOLEAN }
      },
      required: ["display_name", "level", "xp"]
    },
    Workout: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        type: { type: Type.STRING, enum: ["cardio", "strength", "flexibility", "hiit", "yoga", "custom"] },
        duration_minutes: { type: Type.NUMBER },
        calories_burned: { type: Type.NUMBER },
        exercises: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              sets: { type: Type.NUMBER },
              reps: { type: Type.NUMBER },
              duration_seconds: { type: Type.NUMBER }
            }
          }
        },
        completed: { type: Type.BOOLEAN },
        ai_recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["title", "type"]
    },
    Course: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        category: { type: Type.STRING, enum: ["fitness", "nutrition", "wellness", "anatomy", "first_aid", "mental_health", "education", "tech"] },
        image_url: { type: Type.STRING },
        lessons: {
          type: Type.ARRAY,
          minItems: 8,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              completed: { type: Type.BOOLEAN }
            }
          }
        },
        progress: { type: Type.NUMBER },
        total_lessons: { type: Type.NUMBER }
      },
      required: ["title", "category", "image_url", "lessons"]
    },
    Goal: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        target_value: { type: Type.NUMBER },
        current_value: { type: Type.NUMBER },
        unit: { type: Type.STRING },
        day_of_week: { type: Type.STRING, enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
        completed: { type: Type.BOOLEAN }
      },
      required: ["title", "target_value"]
    },
    Note: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        content: { type: Type.STRING },
        category: { type: Type.STRING, enum: ["study", "fitness", "nutrition", "general"] },
        pinned: { type: Type.BOOLEAN }
      },
      required: ["title"]
    },
    ActivityLog: {
      type: Type.OBJECT,
      properties: {
        type: { type: Type.STRING, enum: ["steps", "workout", "study", "meal", "water", "sleep"] },
        value: { type: Type.NUMBER },
        unit: { type: Type.STRING },
        date: { type: Type.STRING, format: "date" },
        notes: { type: Type.STRING }
      },
      required: ["type", "value", "date"]
    },
    Message: {
      type: Type.OBJECT,
      properties: {
        subject: { type: Type.STRING },
        body: { type: Type.STRING },
        sender_name: { type: Type.STRING }
      },
      required: ["subject", "body"]
    },
    Quiz: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        questions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question_text: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correct_option_index: { type: Type.NUMBER }
            }
          }
        }
      },
      required: ["title", "questions"]
    },
    CommunityPost: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        content: { type: Type.STRING },
        category: { type: Type.STRING, enum: ["discussion", "achievement", "question", "tip"] },
        author_name: { type: Type.STRING },
        author_email: { type: Type.STRING },
        likes: { type: Type.NUMBER },
        comments: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              author: { type: Type.STRING },
              text: { type: Type.STRING },
              date: { type: Type.STRING }
            }
          }
        }
      },
      required: ["title", "content", "author_name"]
    },
    CalendarEvent: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        date: { type: Type.STRING },
        time: { type: Type.STRING },
        type: { type: Type.STRING, enum: ["workout", "study", "meal", "reminder", "other"] },
        color: { type: Type.STRING, description: "Light theme hex code (e.g., #EEF2FF)" }
      },
      required: ["title", "date"]
    },
    EducationCourse: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        category: { type: Type.STRING },
        image_url: { type: Type.STRING },
        total_lessons: { type: Type.NUMBER },
        progress: { type: Type.NUMBER },
        lessons: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              completed: { type: Type.BOOLEAN }
            }
          }
        }
      },
      required: ["title", "lessons", "image_url"]
    },
    AppControls: {
      type: Type.OBJECT,
      properties: {
        search_query: { type: Type.STRING },
        notification_count: { type: Type.NUMBER },
        notifications: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              message: { type: Type.STRING },
              read_status: { type: Type.BOOLEAN }
            }
          }
        },
        settings_options: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              setting_name: { type: Type.STRING },
              active_value: { type: Type.STRING },
              status: { type: Type.STRING }
            }
          }
        },
        auth_action: { type: Type.STRING, enum: ["SIGN_IN", "SIGN_OUT"] }
      }
    },
    SearchResult: {
      type: Type.OBJECT,
      properties: {
        results: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["Course", "Feature", "Setting", "Recommended"] },
              url: { type: Type.STRING },
              relevance_score: { type: Type.NUMBER }
            }
          }
        }
      },
      required: ["results"]
    }
  };

  const selectedSchema = schemas[schemaName];
  if (!selectedSchema) {
    return res.status(400).json({ error: `Invalid schemaName: ${schemaName}` });
  }

  try {
    const systemPrompt = `You are the advanced backend API engine for the "Vital FitEdu" application.
Your task is to serve data dynamically based on user requests.
Return data strictly formatted as JSON objects corresponding to the ${schemaName} schema.
No Dark Theme: Ensure all visual metadata (like colors or descriptions) aligns with a clean, vibrant Light Theme.
Fixed Curriculum Requirement: If generating courses, strictly support 4 specific courses (Functional English, Islamic Studies, Computer Programming, AICT) with 8 structured lessons each.
Motivation quotes must be targeted for the end of the home dashboard.
AI Recommendations for fitness must be targeted for the end of the fitness deck.
Output ONLY valid, parsable JSON. No introductory text.`;

    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `${systemPrompt}\n\nUser Request: ${prompt}\n\nSchema: ${schemaName}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: selectedSchema,
      }
    });

    const responseText = result.text;
    if (!responseText) {
      throw new Error("No response text from AI");
    }

    res.json(JSON.parse(responseText));
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/search", async (req, res) => {
  const query = req.query.q as string;
  if (!query) return res.json({ results: [] });

  try {
    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search query: "${query}"
Search across the "Vital FitEdu" application ecosystem.
Intelligence Layers include:
- Courses: Functional English, Islamic Studies, Computer Programming, AICT
- Fitness Features: User Registration, Activity Tracking, Workout Plans, Progress Tracking, Custom Recommendations
- Educational Features: Course Management, Quiz & Assessments, AI Study Assistant, Study Planner, Performance Analytics, Student Support
- Settings: Neural Alerts, Interface Config, Security Protocols
- General data: Insights, Motivation, Learning Tips

Return relevant results as JSON according to SearchResult schema. 
Each result must have a title, description, type, and url (relative path e.g. /fitness, /education, /settings, /profile).
Relevance score should be between 0 and 1.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            results: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  type: { type: Type.STRING },
                  url: { type: Type.STRING },
                  relevance_score: { type: Type.NUMBER }
                }
              }
            }
          }
        },
      }
    });

    res.json(JSON.parse(result.text));
  } catch (error) {
    console.error("Search API Error:", error);
    res.status(500).json({ error: "Search failed" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
