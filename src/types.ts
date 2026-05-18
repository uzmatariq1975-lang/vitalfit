export type Category = "fitness" | "nutrition" | "wellness" | "anatomy" | "first_aid" | "mental_health" | "education" | "tech";
export type WorkoutType = "cardio" | "strength" | "flexibility" | "hiit" | "yoga" | "custom";
export type GoalCategory = "fitness" | "education" | "nutrition" | "wellness";
export type NoteCategory = "study" | "fitness" | "nutrition" | "general";

export interface UserProfile {
  display_name: string;
  avatar_url?: string;
  level: number;
  xp: number;
  xp_max: number;
  steps_today: number;
  steps_goal: number;
  calories_today: number;
  calories_goal: number;
  study_minutes_today: number;
  study_minutes_goal: number;
  motivation_quote?: string;
  is_authenticated?: boolean;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  duration_seconds: number;
}

export interface Workout {
  id?: string;
  title: string;
  description: string;
  type: WorkoutType;
  duration_minutes: number;
  calories_burned: number;
  exercises: Exercise[];
  completed: boolean;
  ai_recommendations?: string[];
}

export interface Lesson {
  title: string;
  content: string;
  completed: boolean;
}

export interface Course {
  id?: string;
  title: string;
  description: string;
  category: Category;
  image_url: string;
  lessons: Lesson[];
  progress: number;
  total_lessons: number;
}

export interface Goal {
  id?: string;
  title: string;
  description: string;
  target_value: number;
  current_value: number;
  unit: string;
  day_of_week: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  completed: boolean;
  category: GoalCategory;
}

export interface Note {
  id?: string;
  title: string;
  content: string;
  category: NoteCategory;
  pinned: boolean;
}
