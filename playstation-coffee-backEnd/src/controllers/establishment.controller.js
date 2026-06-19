// ...existing code...
const { Establishment, Console } = require('../models/index');

async function create(req, res) {
  try {
    const { name, address, phone } = req.body;
    const establishment = await Establishment.create({
      name,
      address,
      phone,
      ownerId: req.user.id
    });
    res.status(201).json(establishment);
  } catch (error) {
    console.error('create establishment error:', error);
    res.status(500).json({ error: 'erro ao criar estabelecimento!!!' });
  }
}

async function list(req, res) {
  try {
    const establishments = await Establishment.findAll({
      where: { ownerId: req.user.id },
      include: [{ model: Console, required: false }]
    });
    res.json(establishments);
  } catch (error) {
    console.error('list establishments error:', error);
    res.status(500).json({ error: 'erro ao listar estabelecimentos!!!' });
  }
}

module.exports = { create, list };
// ...existing code...