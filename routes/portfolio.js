import express from 'express';
import Portfolio from '../models/Portfolio.js';

const router = express.Router();

// --- Seeding the Database (Run this once to populate) ---
// This function will create the initial data in your database.
// You can remove this endpoint after the first run.
router.post('/seed', async (req, res) => {
    try {
        await Portfolio.deleteMany({}); // Clear existing data
        const newPortfolio = new Portfolio({
            name: "Prince Patel",
            bio: "Passionate and detail-oriented B.Tech computer science student with strong programming skills and a solid foundation in software development. Interested in contributing to innovative projects and working with dynamic teams to deliver impactful tech solutions. Committed to continuous learning and professional growth in the software engineering field.",
            contact: {
                email: "princepatel.com.22@gmail.com",
                phone: "(+91) 8953861806",
                linkedin: "linkedin.com/in/prince-patel-5633a3210",
                github: "github.com/itz-Prince2022"
            },
            skills: [
                { name: "Programming Languages", list: ["C++", "C", "Python", "SQL", "JavaScript"] },
                { name: "Technologies", list: ["Node.js", "MongoDB", "React.js", "Express.js", "CSS", "HTML", "PostgreSQL", "Postman"] }
            ],
            projects: [
                {
                    title: "AI Text-to-Image Generator",
                    description: "A powerful AI-powered image synthesis tool that converts text prompts into high-quality images using deep learning models like Stable Diffusion and Transformers. Perfect for artists, developers, and AI enthusiasts!",
                    tools: ["Python", "Transformers", "Stable Diffusion", "Gradio"],
                    github: "https://github.com/itz-Prince2022/AI-Text-to-Image-Generator"
                },
                {
                    title: "Text Summarization",
                    description: "Built an ML-based app that condenses long passages into concise summaries using the T5 model and a Flask-based backend.",
                    tools: ["Python", "Transformers (T5 model)", "React.js", "Flask"],
                    github: "https://github.com/itz-Prince2022/Text-Summarization-App"
                },
                {
                    title: "Notepad Application using MERN",
                    description: "Developed a Notepad web app using the MERN stack with full CRUD support and real-time access, helping users store and retrieve notes from MongoDB instantly.",
                    tools: ["Javascript", "React.js", "Express.js", "MongoDB", "EJS", "Node.js"],
                    github: "https://github.com/itz-Prince2022/Notepad-MERN-App"
                }
            ],
            education: [
                {
                    institution: "United College of Engineering and Research",
                    degree: "B.tech. in Computer Science",
                    duration: "Nov 2022-June 2026",
                    gpa: "7.8/10.0",
                    details: ["Computer Architecture", "Data Structures and Algorithms", "DBMS", "OS"],
                },
                {
                    institution: "Sindhu Vidya Mandir Inter College",
                    degree: "Intermediate",
                    duration: "April 2021-March 2022",
                    percentages: "72%",
                },
                {
                    institution: "Sindhu Vidya Mandir Inter College",
                    degree: "High school",
                    duration: "April 2019-March 2020",
                    percentages: "79%",
                },
            ],
            certifications: [
                {
                    title: "Generative AI",
                    from: "IBM (project-based learning)",
                    toolsLearned: ["NLP", "CNN", "RNN", "LSTM", "encoder-decoders", "transformers"],
                },
                {
                    title: "MERN Full Stack Web Development",
                    from: "Udemy (Instructor: Dr. Angela Yu, Developer and Lead Instructor)",
                    toolsLearned: ["React.js", "Node.js", "MongoDB", "Express.js", "javascript"],
                },
                {
                    title: "Problem Solving (Basic)",
                    from: "HackerRank skill certification test",
                    toolsLearned: ["C++"],
                },
            ],
        });

        await newPortfolio.save();
        res.status(201).json({ message: 'Database seeded successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error seeding database', error: err.message });
    }
});

// --- API Endpoint (Updated) ---
router.get('/', async (req, res) => {
    try {
        const portfolio = await Portfolio.findOne({});
        if (!portfolio) {
            return res.status(404).json({ message: 'Portfolio not found' });
        }
        res.json(portfolio);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

export default router;