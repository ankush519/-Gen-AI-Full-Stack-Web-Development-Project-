const {GoogleGenAI} = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY 
})


async function name(params) {
    
}

async function invokeGeminiAi(){
    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: "helloo gemini! Explain what is interview ?"
    })

    console.log(response.text)
}

module.exports = invokeGeminiAi