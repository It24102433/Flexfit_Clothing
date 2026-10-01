const { GoogleGenerativeAI } = require('@google/generative-ai');

async function run() {
    try {
        const apiKey = "AQ.Ab8RN6LwaNoG8o5cik6C8jgtLoN2BmiBjWzVwnNjJDsQVGv-uA";
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent("Hello");
        console.log(result.response.text());
    } catch (err) {
        console.error("ERROR:", err.message);
    }
}
run();
