
import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    resumeName: {
      type: String,
      required: true
    },

    jobDescription: {
      type: String,
      required: true
    },

    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },

    summary: {
      type: String,
      required: true
    },

    matchedSkills: {
      type: [String],
      default: []
    },

    missingKeywords: {
      type: [String],
      default: []
    },

    improvements: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const Analysis = mongoose.model("Analysis", analysisSchema);

export default Analysis;
