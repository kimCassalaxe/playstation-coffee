// ...existing code...
const { Console, Session } = require('../models/index');

async function create(req, res) {
  try {
    const { name, type, establishmentId } = req.body;
    const consoleObj = await Console.create({
      name,
      type,
      establishmentId: parseInt(establishmentId)
    });
    res.status(201).json(consoleObj);
  } catch (error) {
    console.error('create console error:', error);
    res.status(500).json({ error: 'Erro ao criar console' });
  }
}

async function list(req, res) {
  try {
    const { establishmentId } = req.params;
    const consoles = await Console.findAll({
      where: { establishmentId: parseInt(establishmentId) },
      include: [{
        model: Session,
        where: { status: 'ACTIVE' },
        required: false
      }]
    });
    res.json(consoles);
  } catch (error) {
    console.error('list consoles error:', error);
    res.status(500).json({ error: 'erro ao listar consoles!!!' });
  }
}

async function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await Console.update({ status }, { where: { id: parseInt(id) } });
    const updated = await Console.findByPk(parseInt(id));
    res.json(updated);
  } catch (error) {
    console.error('update console status error:', error);
    res.status(500).json({ error: 'erro ao atualizar o status do console!!!' });
  }
}

module.exports = { create, list, updateStatus };
// ...existing code...