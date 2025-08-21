const { footballplayers } = require("../models");

exports.createPlayer = async (req, res) => {
  try {
    const { playerName, playerAge, playerCountry, playerClub, playerWage } =
      req.body;
    const newPlayer = await footballplayers.create({
      playerName,
      playerAge,
      playerCountry,
      playerClub,
      playerWage,
    });
    res.status(200).json({
      message: "New player created successfully",
      data: newPlayer,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const allPlayer = await footballplayers.findAll();
    res.status(200).json({
      message: "Kindly find all players below",
      data: allPlayer,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

exports.getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const onePlayer = await footballplayers.findByPk(id);
    res.status(200).json({
      message: "Kindly find the particular player below",
      data: onePlayer,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

exports.updatePlayer = async (req, res) => {
  try {
    const findPlayer = await footballplayers.findByPk(req.params.id);
    if (!findPlayer)
      return res.status(404).json({
        message: "Player with the id does not exist",
      });
    const { playerName, playerAge, playerCountry, playerClub, playerWage } =
      req.body;
    const updateInfo = await findPlayer.update({
      playerName,
      playerAge,
      playerCountry,
      playerClub,
      playerWage,
    });
    res.status(200).json({
      message: "Player updated successfully",
      data: updateInfo,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

exports.deletePlayer = async (req, res) => {
  const { id } = req.params;
  try {
    const playerId = await footballplayers.findByPk(id);
    if (!playerId)
      return res.status(404).json({
        message: "Player not found",
      });
    const deleted = await playerId.destroy();
    return res.status(200).json({
      message: "Player deleted successfully",
      data: deleted,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};
