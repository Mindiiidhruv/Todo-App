const express = require("express");

const {
  createList,
  deleteList,
  getList,
  updateList,
} = require("../controller/todoController");

const router = express.Router();

router.post("/", createList);
router.delete("/:id", deleteList);
router.patch("/:id", updateList);
router.get("/", getList);

module.exports = router;
