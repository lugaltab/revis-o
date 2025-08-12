const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { client_id, order_date, total_amount, status } = req.body;

  if (!client_id || !order_date || !total_amount || !status) {
    return res.status(400).json({ error: 'Campos obrigatórios faltando' });
  }

  // Aqui você faria a lógica para salvar no banco de dados
  // Por enquanto, só retorna o pedido recebido com um ID fictício
  const newOrder = {
    id: Math.floor(Math.random() * 10000),
    client_id,
    order_date,
    total_amount,
    status
  };

  res.status(201).json(newOrder);
});

module.exports = router;
