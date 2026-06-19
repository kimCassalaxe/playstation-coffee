// ...existing code...
const { Session, Console } = require('../models/index');

async function start(req, res) {
  try {
    const { consoleId, customerName, durationMin, amountPaid } = req.body;

    await Console.update(
      { status: 'IN_USE' },
      { where: { id: parseInt(consoleId) } }
    );

    const endTime = new Date(Date.now() + parseInt(durationMin) * 60000);

    const session = await Session.create({
      consoleId: parseInt(consoleId),
      customerName,
      durationMin: parseInt(durationMin),
      amountPaid,
      endTime
    });

    res.status(201).json(session);
  } catch (error) {
    console.error('start session error:', error);
    res.status(500).json({ error: 'erro ao iniciar sessao!!!' });
  }
}

async function finish(req, res) {
  try {
    const { id } = req.params;
    const session = await Session.findByPk(parseInt(id));
    if (!session) return res.status(404).json({ error: 'Sessão não encontrada' });

    await session.update({ status: 'FINISHED', endTime: new Date() });

    await Console.update(
      { status: 'AVAILABLE' },
      { where: { id: session.consoleId } }
    );

    res.json(session);
  } catch (error) {
    console.error('finish session error:', error);
    res.status(500).json({ error: 'erro ao finalizar sessao!!!' });
  }
}

async function listActive(req, res) {
  try {
    const { establishmentId } = req.params;
    const sessions = await Session.findAll({
      where: { status: 'ACTIVE' },
      include: [{
        model: Console,
        where: { establishmentId: parseInt(establishmentId) },
        required: true
      }]
    });
    res.json(sessions);
  } catch (error) {
    console.error('list active sessions error:', error);
    res.status(500).json({ error: 'erro ao listar sessao activas!!!' });
  }
}
async function listAll(req, res) {
  try {
    const { establishmentId } = req.params;
    const sessions = await Session.findAll();
    if(!sessions) {
      res.json("nenhuma sessao foi encontrada!!!");
      console.error('nenhuma sessao encontrada');
    }
    res.json(sessions);
    
  } catch (error) {
    console.error('list active sessions error:', error);
    res.status(500).json({ error: 'erro ao listar sessao activas!!!' });
  }
}

module.exports = { start, finish, listActive, listAll};
// ...existing code...