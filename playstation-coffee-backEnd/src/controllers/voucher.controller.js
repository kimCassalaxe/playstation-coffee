// ...existing code...
const { Voucher } = require('../models/index');
const crypto = require('crypto');

async function generate(req, res) {
  try {
    const { minutes, price } = req.body;
    const code = crypto.randomBytes(4).toString('hex').toUpperCase();
    const voucher = await Voucher.create({
      code,
      minutes: parseInt(minutes),
      price,
      status: 'UNUSED'
    });
    res.status(201).json(voucher);
  } catch (error) {
    console.error('generate voucher error:', error);
    res.status(500).json({ error: 'erro ao criar voucher!!!' });
  }
}

async function validate(req, res) {
  try {
    const { code } = req.params;
    const voucher = await Voucher.findOne({ where: { code } });

    if (!voucher) return res.status(404).json({ error: 'Voucher nao encontrado!!!' });
    if (voucher.status !== 'UNUSED') return res.status(400).json({ error: 'Voucher ja usado ou expirado!!!' });
    res.json(voucher);
  } catch (error) {
    console.error('validate voucher error:', error);
    res.status(500).json({ error: 'erro ao validar voucher!!!' });
  }
}
async function list(req, res) {
  try {
    const voucher = await Voucher.findAll();

    if (!voucher) return res.status(404).json({ error: 'Vouchers nao encontrados!!!' });
    console.error('sucesso');
    res.json(voucher);
  } catch (error) {
    console.error('validate voucher error:', error);
    res.status(500).json({ error: 'erro ao validar voucher!!!' });
  }
}

module.exports = { generate, validate, list};
// ...existing code...