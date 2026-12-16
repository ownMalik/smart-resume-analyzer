
import express from "express";
import multer from "multer";
import { PDFParse } from "pdf-parse";

import Analysis from "../models/Analysis.js";
import { analyzeWithAI } from "../controllers/aiController.js";

const router = express.Router();

// Store uploaded PDF temporarily in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // Maximum 5 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed"));
    }

    cb(null, true);
  }
});

// POST: Upload resume and analyze it
router.post("/analyze", upload.single("resume"), async (req, res) => {
  let parser;

  try {
    const { jobDescription } = req.body;

    // Check uploaded file
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF resume"
      });
    }

    // Check job description
    if (
      !jobDescription ||
      typeof jobDescription !== "string" ||
      jobDescription.trim().length < 50
    ) {
      return res.status(400).json({
        message: "Job description must contain at least 50 characters"
      });
    }

    // Verify PDF signature
    if (req.file.buffer.subarray(0, 5).toString() !== "%PDF-") {
      return res.status(400).json({
        message: "Invalid PDF file"
      });
    }

    // Extract text using pdf-parse v2
    parser = new PDFParse({
      data: req.file.buffer
    });

    const pdfData = await parser.getText();
    const resumeText = pdfData.text.trim();

    // Check extracted text
    if (resumeText.length < 50) {
      return res.status(400).json({
        message: "No readable text found. Scanned PDFs need OCR."
      });
    }

    if (resumeText.length > 30000) {
      return res.status(400).json({
        message: "Resume text is too long. Please use a shorter resume."
      });
    }

    // Analyze resume with Gemini AI
    const aiResult = await analyzeWithAI(
      resumeText,
      jobDescription.trim()
    );

    // Save analysis in MongoDB Atlas
    const analysis = await Analysis.create({
      resumeName: req.file.originalname,
      jobDescription: jobDescription.trim(),
      matchScore: aiResult.matchScore,
      summary: aiResult.summary,
      matchedSkills: aiResult.matchedSkills,
      missingKeywords: aiResult.missingKeywords,
      improvements: aiResult.improvements
    });

    return res.status(201).json({
      message: "Resume analyzed successfully",
      analysis
    });

  } catch (error) {
    console.error("Analysis Error:", error);

    return res.status(500).json({
      message: "Unable to analyze resume",
      error: error.message
    });

  } finally {
    // Release PDF parser resources
    if (parser) {
      await parser.destroy();
    }
  }
});

// GET: Fetch all analysis history
router.get("/", async (req, res) => {
  try {
    const analyses = await Analysis.find()
      .select("-jobDescription")
      .sort({ createdAt: -1 });

    return res.json(analyses);

  } catch (error) {
    console.error("History Error:", error);

    return res.status(500).json({
      message: "Unable to fetch history"
    });
  }
});

// GET: Fetch one analysis by ID
router.get("/:id", async (req, res) => {
  try {
    const analysis = await Analysis.findById(req.params.id);

    if (!analysis) {
      return res.status(404).json({
        message: "Analysis not found"
      });
    }

    return res.json(analysis);

  } catch (error) {
    console.error("Fetch Analysis Error:", error);

    return res.status(400).json({
      message: "Invalid analysis ID"
    });
  }
});

// DELETE: Delete one analysis by ID
router.delete("/:id", async (req, res) => {
  try {
    const analysis = await Analysis.findByIdAndDelete(
      req.params.id
    );

    if (!analysis) {
      return res.status(404).json({
        message: "Analysis not found"
      });
    }

    return res.json({
      message: "Analysis deleted successfully"
    });

  } catch (error) {
    console.error("Delete Analysis Error:", error);

    return res.status(400).json({
      message: "Unable to delete analysis"
    });
  }
});

export default router;
