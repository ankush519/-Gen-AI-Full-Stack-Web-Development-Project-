const mongoose = require("mongoose")


/**
 * job description schema : String
 * resume text : String
 * self description : String
 * 
 * matchScore : NUMBER
 * 
 * Techincal Questions :
 *      [{
 *          question : "",
 *          intention : "",
 *          answer : "",
 *      }]
 * Behavioural Questions :
 *  *      [{
 *          question : "",
 *          intention : "",
 *          answer : "",
 *      }]
 * Skill gaps :
 *       [{
 *         skill : "",
 *         level : "",
 *          type: "",
 *          enum: ["Beginner", "Intermediate", "Advanced"]
 *        }]
 * prepration plans  :
 *          [{
 *              day: number,
 *             focus : String,
 *              tasks : [String]
 *          }]
 */


const technicalQuestionsSchema = new mongoose.Schema({
    questions:{
        type: String,
        required: [true, "Question is required"]
    },
    intention:{
        type: String,
        required: [true, "Intention is required"]
    },
    answer:{
        type: String,
        required: [true, "Answer is required"]
    }
},{
    _id: false
})


const behavioralQuestionsSchema = new mongoose.Schema({
    questions:{
        type: String,
        required: [true, "Question is required"]
    },
    intention:{
        type: String,
        required: [true, "Intention is required"]
    },
    answer:{
        type: String,
        required: [true, "Answer is required"]
    }
},{
    _id: false
})


const skillGapSchema = new mongoose.Schema({
    skill:{
        type: String,
        required: [true, "Skill is required"]
    },
    level:{
        type: String,
        required: [true, "Level is required"],
        enum: ["Beginner", "Intermediate", "Advanced"]
    },

},{
    _id: false
})


const preparationPlanSchema = new mongoose.Schema({
    day:{
        type: Number,
        required: [true, "Day is required"]
    },
    focus:{
        type: String,
        required: [true, "Focus is required"]
    },
    tasks:[{
        type: String,
        required: [true, "Task is required"]
    }]
},{
    _id: false
})


const interviewReportSchema = new mongoose.Schema({
    
    jobDescription:{
        type: String,
        required: [true, "Job description is required"]
    },
    resume: {
        type: String,
    },
    selfDescription: {
        type: String,
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
    technicalQuestions: [technicalQuestionsSchema],
    behavioralQuestions: [behavioralQuestionsSchema],
    skillGaps: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }

},{
    timestamps: true
})


const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema);

module.exports = interviewReportModel;