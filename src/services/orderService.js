
const { Order, Item } = require("../models");

async function createOrder(data) {

  const mappedOrder = {
    orderId: data.numeroPedido,
    value: data.valorTotal,
    creationDate: data.dataCriacao
  };

  const order = await Order.create(mappedOrder);

  const items = data.items.map(i => ({
    orderId: order.orderId,
    productId: parseInt(i.idItem),
    quantity: i.quantidadeItem,
    price: i.valorItem
  }));

  await Item.bulkCreate(items);

  return order;
}

module.exports = { createOrder };
