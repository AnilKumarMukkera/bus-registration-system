const Bus = require("../models/Bus");

exports.addBus = async (req, res) => {
  await Bus.create(req.body);
  res.json("Bus Added");
};

exports.getBuses = async (req, res) => {
  const buses = await Bus.find();
  res.json(buses);
};