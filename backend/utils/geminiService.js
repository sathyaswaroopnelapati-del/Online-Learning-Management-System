import dotenv from 'dotenv';
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Initialize the API with your key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * FIXED MODEL IDENTIFIER
 * Using gemini-2.5-flash for speed and reliability.
 * You can also use "gemini-3-flash" if you have access.
 */
const MODEL_NAME = "gemini-2.5-flash";

if (!process.env.GEMINI_API_KEY) {
    console.error('FATAL ERROR: GEMINI_API_KEY is not set in the environment variables.');
    process.exit(1);
}

/**
 * Generate flashcards from text
 */
export const generateFlashcards = async (text, count = 10) => {
    const prompt = `Generate exactly ${count} educational flashcards from the following text.
Format each flashcard exactly as:
Q: [Question]
A: [Answer]
D: [Difficulty: easy, medium, or hard]

Separate each flashcard with "---"

Text:
${text.substring(0, 15000)}`;

    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const generatedText = response.text();

        const flashcards = [];
        const cards = generatedText.split('---').filter(c => c.trim());

        for (const card of cards) {
            const lines = card.trim().split('\n');
            let question = '', answer = '', difficulty = 'medium';

            for (const line of lines) {
                const cleanLine = line.trim();
                if (cleanLine.startsWith('Q:')) question = cleanLine.substring(2).trim();
                else if (cleanLine.startsWith('A:')) answer = cleanLine.substring(2).trim();
                else if (cleanLine.startsWith('D:')) {
                    const diff = cleanLine.substring(2).trim().toLowerCase();
                    if (['easy', 'medium', 'hard'].includes(diff)) difficulty = diff;
                }
            }

            if (question && answer) {
                flashcards.push({ question, answer, difficulty });
            }
        }
        return flashcards.slice(0, count);
    } catch (error) {
        console.error("Gemini Flashcard Error:", error.message);
        throw error;
    }
};

/**
 * Generate quiz questions
 */
export const generateQuiz = async (text, numQuestions = 5) => {
    const prompt = `Generate exactly ${numQuestions} multiple choice questions from the following text.
Format:
Q: [Question]
O1: [Option 1]
O2: [Option 2]
O3: [Option 3]
O4: [Option 4]
C: [Correct option text]
E: [Explanation]
D: [Difficulty]

Separate questions with "---"

Text:
${text.substring(0, 15000)}`;

    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const generatedText = response.text();

        const questions = [];
        const questionBlocks = generatedText.split('---').filter(q => q.trim());

        for (const block of questionBlocks) {
            const lines = block.trim().split('\n');
            let question = '', options = [], correctAnswer = '', explanation = '', difficulty = 'medium';

            for (const line of lines) {
                const t = line.trim();
                if (t.startsWith('Q:')) question = t.substring(2).trim();
                else if (t.match(/^O\d:/)) options.push(t.substring(3).trim());
                else if (t.startsWith('C:')) correctAnswer = t.substring(2).trim();
                else if (t.startsWith('E:')) explanation = t.substring(2).trim();
                else if (t.startsWith('D:')) difficulty = t.substring(2).trim().toLowerCase();
            }

            if (question && options.length === 4) {
                questions.push({ question, options, correctAnswer, explanation, difficulty });
            }
        }
        return questions.slice(0, numQuestions);
    } catch (error) {
        console.error("Quiz Generation Error:", error.message);
        throw new Error('Failed to generate quiz');
    }
};

/**
 * Generate document summary
 */
export const generateSummary = async (text) => {
    const prompt = `Summarize this text in a clear, structured way, highlighting key takeaways:
    
    ${text.substring(0, 25000)}`;

    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Summary Error:', error.message);
        throw new Error('Failed to generate summary');
    }
};

/**
 * Chat with context
 */
export const chatWithContext = async (question, chunks) => {
    const context = chunks.map((c, i) => `[Context ${i + 1}]\n${c.content}`).join('\n\n');
    const prompt = `Answer based ONLY on context. If not found, say so.
    
    Context:
    ${context}
    
    Question: ${question}`;

    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Chat Error:', error.message);
        throw new Error('Failed to process chat');
    }
};

/**
 * Explain a concept
 */
export const explainConcept = async (concept, context) => {
    const prompt = `Explain "${concept}" clearly using this context:
    ${context.substring(0, 10000)}`;

    try {
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Concept Error:', error.message);
        throw new Error('Failed to explain concept');
    }
};