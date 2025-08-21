const router = require("express").Router();

const {
  createPlayer,
  getAll,
  getOne,
  updatePlayer,
  deletePlayer,
} = require("../controllers/playerController");

router.post("/player", createPlayer);
router.get("/player", getAll);
router.get("/player/:id", getOne);
router.put("/player/:id", updatePlayer);
router.delete("/player/:id", deletePlayer);

module.exports = router;
