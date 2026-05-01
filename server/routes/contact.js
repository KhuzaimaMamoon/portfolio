/**
 * Contact Route – validates incoming form data and delegates to controller.
 * POST /api/contact
 */

const express = require("express");
const { body } = require("express-validator");
const { sendContactEmail } = require("../controllers/contactController");

const router = express.Router();

// ---------------------------------------------------------------------------
// Validation rules (express-validator)
// ---------------------------------------------------------------------------
const validateContact = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 2, max: 100 })
        .withMessage("Name must be between 2 and 100 characters"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email address"),

    body("subject")
        .trim()
        .notEmpty()
        .withMessage("Subject is required")
        .isLength({ min: 2, max: 200 })
        .withMessage("Subject must be between 2 and 200 characters"),

    body("message")
        .trim()
        .notEmpty()
        .withMessage("Message is required")
        .isLength({ min: 1, max: 2000 })
        .withMessage("Message must be between 1 and 2000 characters"),
];

// ---------------------------------------------------------------------------
// Route
// ---------------------------------------------------------------------------
router.post("/", validateContact, sendContactEmail);

module.exports = router;
