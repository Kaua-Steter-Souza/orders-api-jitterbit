
const { Order, Item } = require("../models");
const { createOrder } = require("../services/orderService");

exports.create = async (req, res) => {
  try {
    const order = await createOrder(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrder = async (req, res) => {

  const order = await Order.findByPk(req.params.id, {
    include: Item
  });

  if (!order)
    return res.status(404).json({ message: "Pedido não encontrado" });

  res.json(order);
};

exports.listOrders = async (req, res) => {

  const orders = await Order.findAll({
    include: Item
  });

  res.json(orders);
};

exports.updateOrder = async (req, res) => {

  const order = await Order.findByPk(req.params.id);

  if (!order)
    return res.status(404).json({ message: "Pedido não encontrado" });

  await order.update(req.body);

  res.json(order);
};

exports.deleteOrder = async (req, res) => {

  const order = await Order.findByPk(req.params.id);

  if (!order)
    return res.status(404).json({ message: "Pedido não encontrado" });

  await order.destroy();

  res.json({ message: "Pedido deletado" });
};
