import mongoose from 'mongoose';

// --- Mongoose Schemas ---
const ProjectSchema = new mongoose.Schema({
    title: String,
    description: String,
    tools: [String],
    github: String,
});

const SkillGroupSchema = new mongoose.Schema({
    name: String,
    list: [String],
});

const PortfolioSchema = new mongoose.Schema({
    name: String,
    bio: String,
    contact: {
        email: String,
        phone: String,
        linkedin: String,
        github: String,
    },
    skills: [SkillGroupSchema],
    projects: [ProjectSchema],
    education: [
        {
            institution: String,
            degree: String,
            duration: String,
            gpa: String,
            percentages: String,
            details: [String],
        },
    ],
    certifications: [
        {
            title: String,
            from: String,
            toolsLearned: [String],
        },
    ],
});

// --- Mongoose Models ---
const Portfolio = mongoose.model('Portfolio', PortfolioSchema);

export default Portfolio;