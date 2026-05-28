// server/index.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json());

// 1. Image Upload Setup (RAM me store karega, disk par nahi)
const upload = multer({ storage: multer.memoryStorage() });

// 2. Gemini Configuration
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 3. Main Route - Photo Aayegi, Jawab Jayega
app.post('/analyze', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image uploaded" });
        }

        // Image data ko Gemini ke format me badalna
        const imagePart = {
            inlineData: {
                data: req.file.buffer.toString("base64"),
                mimeType: req.file.mimetype,
            },
        };

        // 4. The Prompt (Yaha hum AI ko instruction denge)
        const prompt = `
        You are an expert agricultural scientist helping Indian farmers. 
        Analyze the uploaded plant image carefully.
        
        Provide the output in pure HINDI language in the following format:
        1. **Rog ka Naam (Disease Name)**: [Name in Hindi/English]
        2. **Lakshan (Symptoms)**: [Explain what you see briefly]
        3. **Ilaj (Treatment)**: [Suggest low-cost organic and chemical medicines available in India]
        4. **Savdhani (Prevention)**: [One tip to prevent this in future]

        Keep the tone helpful and simple for a farmer. If the image is not a plant, strictly say "Yeh paudha nahi lag raha hai."
        `;

        // 5. Model Call
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        res.json({ result: text });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: "Analysis failed" });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));