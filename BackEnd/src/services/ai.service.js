/*const {GoogleGenAI} = require("@google/genai")
const {z} = require("zod")


const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY 
})





const interviewReportSchema = z.object({

    matchScore: z.number().min(0).max(100).describe("The match score between the candidate's resume and the job description, ranging from 0 to 100"),

    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer the technical question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc. ")
    })).describe("Techincal questions that can be asked in the interview along with intention and answer"),

    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer the behavioral question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc. ")
    })).describe("Behavioral questions that can be asked in the interview along with intention and answer"),

    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill that the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap"),
    })).describe("Skill gaps that the candidate has along with severity"),

    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number of the preparation plan"),
        focus: z.string().describe("The focus of the preparation plan for the day"),
        tasks: z.array(z.string()).describe("The tasks to be completed for the day in the preparation plan")
    })).describe("A day-wise preparation plan for the candidate to improve their skills and prepare for the interview")
})


async function generateInterviewReport({resume, selfDescription, jobDescription}){

    const prompt = `Generate an interview report for a candidate based on the following information:
    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription} `

    const response = await ai.models.generateContent({
        model:"gemini-3.6-flash",
        contents: prompt,
        config: {
            responseMimeType:"application/json",
            responseSchema: z.toJSONSchema(interviewReportSchema),
        }
    })

    return JSON.parse(response.text)
    
}



module.exports = generateInterviewReport

*/
/*async function invokeGeminiAi(){

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: "helloo gemini! Explain what is interview ?"
    })

    console.log(response.text)
}*/



const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");


const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});


const interviewReportSchema = z.object({
  matchScore: z.number().min(0).max(100).describe("The match score between the candidate's resume and the job description, ranging from 0 to 100"),

  technicalQuestions: z
    .array(
      z.object({
        questions: z.string().describe("The technical question that can be asked in the interview"),
        intention: z.string().describe("The intention of the interviewer asking the technical question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
      })
    )
    .describe("Technical questions that can be asked in the interview along with intention and answer"),

  behavioralQuestions: z
    .array(
      z.object({
        questions: z.string().describe("The behavioral question that can be asked in the interview"),
        intention: z.string().describe("The intention of the interviewer asking the behavioral question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
      })
    )
    .describe("Behavioral questions that can be asked in the interview along with intention and answer"),

  skillGaps: z
    .array(
      z.object({
        skill: z.string().describe("The skill that the candidate is lacking"),
        level: z.enum(["Beginner", "Intermediate", "Advanced"]).describe("The severity/level of the skill gap"),
      })
    )
    .describe("Skill gaps that the candidate has along with severity level"),

  preparationPlan: z
    .array(
      z.object({
        day: z.number().describe("The day number of the preparation plan"),
        focus: z.string().describe("The focus of the preparation plan for the day"),
        tasks: z.array(z.string()).describe("The tasks to be completed for the day in the preparation plan"),
      })
    )
    .describe("A day-wise preparation plan for the candidate to improve their skills and prepare for the interview"),
});

console.log("========== JSON SCHEMA SENT TO GEMINI ==========");
console.log(
  JSON.stringify(zodToJsonSchema(interviewReportSchema), null, 2)
);
console.log("================================================");

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  const prompt = `Generate an interview report for a candidate based on the following information:
    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}`

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(interviewReportSchema)
    },
  });

  console.log("========== GEMINI RAW RESPONSE ==========");
  console.log(response.text);
  console.log("==========================================");
  
  return JSON.parse(response.text)
}

module.exports = generateInterviewReport;