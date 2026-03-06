const express = require("express");
const router = express.Router();
const subjectController = require("../controllers/subjectController");
const upload = require("../middleware/upload")

router.get("/", subjectController.get);
router.get("/:id", subjectController.getOne);
router.post("/", upload, subjectController.post);

router.post("/update/:id", upload, subjectController.put);
router.post("/delete/:id", subjectController.delete);

module.exports = router;
