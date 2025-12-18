const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");
const auth = require("../middleware/auth");

router.get("/", auth, controller.index);
router.get("/new", auth, controller.newForm);
router.post("/", auth, controller.create);
router.get("/:id/edit", auth, controller.editForm);
router.post("/:id", auth, controller.update);
router.post("/:id/delete", auth, controller.delete);

module.exports = router;
