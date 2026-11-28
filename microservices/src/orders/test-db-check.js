const { updateOrderStatus, getOrder } = require('./db_client');
(async () => {
  await updateOrderStatus(1, 'shipped');
  const order = await getOrder(1);
  console.log(order);
})();
