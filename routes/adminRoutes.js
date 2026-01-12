const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  approveRecruiter,
  approveJob
} = require("../controllers/adminController");

router.patch(
  "/approve-recruiter/:id",
  authMiddleware,
  roleMiddleware("admin"),
  approveRecruiter
);

router.patch(
  "/approve-job/:id",
  authMiddleware,
  roleMiddleware("admin"),
  approveJob
);

module.exports = router;
