import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeProfile(data: any) {
  // Truncate resume text more aggressively to prevent oversized outputs
  const resumeText = data.resumeText ? data.resumeText.slice(0, 2000) : "N/A";

  const prompt = `Perform a high-speed neural profile alignment for 2026 career streams.
  Input Vector:
  - Domain: ${data.degree}
  - Skills: ${data.skills}
  - Context: ${resumeText}
  
  Provide exactly these fields in STRICT JSON format. KEEP ALL DESCRIPTIONS BELOW 15 WORDS.
  The entire response must be very concise to avoid performance issues.
  - recommendedRoles: Exactly 3 roles.
  - interactiveJobCards: Exactly 3 objects { title: string, company: string, salary: string, skills: string[], experience: string, location: string, platform: 'LinkedIn' | 'Indeed', description: string, searchUrl: string }.
  - skillGapAnalysis: One concise sentence (max 12 words) on missing skills.
  - probabilityScore: Integer 0-100.
  - improvements: Exactly 3 actionable tips (max 12 words each).
  - learningHubs: Array of exactly 3 objects { title: string, platform: string, link: string, type: 'Course' | 'Certification' | 'Workshop' }. Provide valid high-quality URLs. DO NOT hallucinate links.
  - atsAnalysis: { score: 0-100, positives: string[], deltas: string[] } (max 3 items per list).`;

  try {
    const response = await ai.models.generateContent({ 
      model: "gemini-3.1-pro-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}

export async function generateExamRoadmap(exam: string, duration?: string) {
  const prompt = `Generate a streamlined study roadmap for ${exam} in 2026. 
  ${duration ? `The duration is exactly ${duration}. Adjust plan accordingly.` : ""}
  
  Provide exactly these fields in JSON (KEEP EVERYTHING EXTREMELY CONCISE):
  - keyStages: Exactly 3 major phases.
  - studyPlan: Exactly 5 key milestones.
  - dailySchedule: Object { morning: string, afternoon: string, evening: string, focus: string }.
  - weeklyTargets: Array of exactly 3 strings.
  - revisionSchedule: Concise string (max 20 words).
  - bestRecommendedVideo: Object { title: string, videoUrl: string, description: string }. Provide a real, high-quality, and direct embeddable YouTube URL (e.g., https://www.youtube.com/embed/VIDEO_ID). Ensure the video is specifically related to the exam.
  - confidenceTips: Exactly 3 short tips.
  - difficultyLevel: Easy/Medium/Hard.
  - modules: Array of exactly 3 objects { name: string, notes: string (max 60 words), tutorials: string[] }.
  - videoReferences: Array of exactly 3 real educational YouTube URLs.
  - simulatedMockTest: Object { questions: Array of exactly 3 objects { q: string, options: string[], correct: string } }.`;

  try {
    const response = await ai.models.generateContent({ 
      model: "gemini-3.1-pro-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Roadmap Error:", error);
    throw error;
  }
}

export async function chatWithAI(message: string, context: string) {
  const prompt = `You are Nexor AI, an elite career and education consultant. 
  Current Module Context: ${context}
  
  User Question: ${message}
  
  Provide professional, encouraging, and highly specific guidance. If the user is unsure about their path, help them evaluate their strengths. Keep responses concise and formatted for a chat UI.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }]
  });

  return response.text;
}

export async function passionTransitionPlan(from: string, to: string) {
  const prompt = `Create a step-by-step transition plan for someone moving from ${from} to ${to}.
  Include (be concise):
  - learningPath: 3-5 key skills to acquire.
  - monetizationIdeas: 3 specific ideas to earn.
  - platforms: 3-5 suggested websites for learning or freelancing.
  - transitionSteps: exactly 5 milestones.
  - learningCenters: 3-5 local or top online institutions.`;

  try {
    const response = await ai.models.generateContent({ 
      model: "gemini-3-flash-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Passion Plan Error:", error);
    throw error;
  }
}

export async function analyzeResume(resumeText: string) {
    const truncatedResume = resumeText.slice(0, 2000);
    const prompt = `Analyze this professional vector for neural alignment in 2026. Keep points extremely concise (max 15 words each).
    
    Source Vector:
    ${truncatedResume}
    
    Provide JSON response:
    - score: integer 0-100
    - strengths: Array of 3 strings
    - weaknesses: Array of 3 strings
    - formattingTips: Array of 3 suggestions
    - keywordOptimization: 5 specific keywords`;

    try {
      const response = await ai.models.generateContent({ 
        model: "gemini-3.1-pro-preview",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
        }
      });

      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini Resume Analysis Error:", error);
      throw error;
    }
}

export async function generateSmartMockTest(profile: any) {
  const truncatedResume = profile.resumeText ? profile.resumeText.slice(0, 2000) : "N/A";
  const prompt = `Generate a high-velocity 2026 recruitment assessment test.
  Profile:
  - Degree: ${profile.degree}
  - Skills: ${profile.skills}
  - Context: ${truncatedResume}
  
  Generate exactly 10 questions in JSON format (KEEP QUESTIONS AND OPTIONS CONCISE):
  - 4 MCQs, 2 coding problems (logic), 2 aptitude, 2 scenario-based.
 

  Include for each question:
  - id: Unique string
  - type: 'mcq' | 'coding' | 'aptitude' | 'scenario' | 'interview'
  - question: string
  - options: (For mcq/aptitude) Array of exactly 4 strings
  - correctAnswer: (For mcq/aptitude) string
  - hint: brief string
  - difficulty: 'Easy' | 'Medium' | 'Hard'`;

  try {
    const response = await ai.models.generateContent({ 
      model: "gemini-3.1-pro-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Mock Test Error:", error);
    throw error;
  }
}

export async function evaluateMockTest(submission: any) {
  const prompt = `Evaluate this mock test submission. Keep analytics and descriptions concise.
  Submission: ${JSON.stringify(submission.answers).slice(0, 3000)}
  
  Provide JSON response:
  - scorePercentage: Number
  - accuracyLevel: String
  - performanceAnalytics: String (max 80 words)
  - strengths: Array of strings
  - weakAreas: Array of strings
  - improvementSuggestions: Array of suggestions
  - jobReadiness: 'Highly Recommended' | 'Eligible' | 'Needs Improvement'
  - interviewReadinessScore: Number (0-100)`;

  try {
    const response = await ai.models.generateContent({ 
      model: "gemini-3.1-pro-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Evaluation Error:", error);
    throw error;
  }
}
