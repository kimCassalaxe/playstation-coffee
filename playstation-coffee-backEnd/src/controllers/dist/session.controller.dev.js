"use strict";

// ...existing code...
var _require = require('../models/index'),
    Session = _require.Session,
    Console = _require.Console;

function start(req, res) {
  var _req$body, consoleId, customerName, durationMin, amountPaid, endTime, session;

  return regeneratorRuntime.async(function start$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _req$body = req.body, consoleId = _req$body.consoleId, customerName = _req$body.customerName, durationMin = _req$body.durationMin, amountPaid = _req$body.amountPaid;
          _context.next = 4;
          return regeneratorRuntime.awrap(Console.update({
            status: 'IN_USE'
          }, {
            where: {
              id: parseInt(consoleId)
            }
          }));

        case 4:
          endTime = new Date(Date.now() + parseInt(durationMin) * 60000);
          _context.next = 7;
          return regeneratorRuntime.awrap(Session.create({
            consoleId: parseInt(consoleId),
            customerName: customerName,
            durationMin: parseInt(durationMin),
            amountPaid: amountPaid,
            endTime: endTime
          }));

        case 7:
          session = _context.sent;
          res.status(201).json(session);
          _context.next = 15;
          break;

        case 11:
          _context.prev = 11;
          _context.t0 = _context["catch"](0);
          console.error('start session error:', _context.t0);
          res.status(500).json({
            error: 'erro ao iniciar sessao!!!'
          });

        case 15:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 11]]);
}

function finish(req, res) {
  var id, session;
  return regeneratorRuntime.async(function finish$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          id = req.params.id;
          _context2.next = 4;
          return regeneratorRuntime.awrap(Session.findByPk(parseInt(id)));

        case 4:
          session = _context2.sent;

          if (session) {
            _context2.next = 7;
            break;
          }

          return _context2.abrupt("return", res.status(404).json({
            error: 'Sessão não encontrada'
          }));

        case 7:
          _context2.next = 9;
          return regeneratorRuntime.awrap(session.update({
            status: 'FINISHED',
            endTime: new Date()
          }));

        case 9:
          _context2.next = 11;
          return regeneratorRuntime.awrap(Console.update({
            status: 'AVAILABLE'
          }, {
            where: {
              id: session.consoleId
            }
          }));

        case 11:
          res.json(session);
          _context2.next = 18;
          break;

        case 14:
          _context2.prev = 14;
          _context2.t0 = _context2["catch"](0);
          console.error('finish session error:', _context2.t0);
          res.status(500).json({
            error: 'erro ao finalizar sessao!!!'
          });

        case 18:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 14]]);
}

function listActive(req, res) {
  var establishmentId, sessions;
  return regeneratorRuntime.async(function listActive$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          establishmentId = req.params.establishmentId;
          _context3.next = 4;
          return regeneratorRuntime.awrap(Session.findAll({
            where: {
              status: 'ACTIVE'
            },
            include: [{
              model: Console,
              where: {
                establishmentId: parseInt(establishmentId)
              },
              required: true
            }]
          }));

        case 4:
          sessions = _context3.sent;
          res.json(sessions);
          _context3.next = 12;
          break;

        case 8:
          _context3.prev = 8;
          _context3.t0 = _context3["catch"](0);
          console.error('list active sessions error:', _context3.t0);
          res.status(500).json({
            error: 'erro ao listar sessao activas!!!'
          });

        case 12:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 8]]);
}

function listAll(req, res) {
  var establishmentId, sessions;
  return regeneratorRuntime.async(function listAll$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          establishmentId = req.params.establishmentId;
          _context4.next = 4;
          return regeneratorRuntime.awrap(Session.findAll());

        case 4:
          sessions = _context4.sent;

          if (!sessions) {
            res.json("nenhuma sessao foi encontrada!!!");
            console.error('nenhuma sessao encontrada');
          }

          res.json(sessions);
          _context4.next = 13;
          break;

        case 9:
          _context4.prev = 9;
          _context4.t0 = _context4["catch"](0);
          console.error('list active sessions error:', _context4.t0);
          res.status(500).json({
            error: 'erro ao listar sessao activas!!!'
          });

        case 13:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 9]]);
}

module.exports = {
  start: start,
  finish: finish,
  listActive: listActive,
  listAll: listAll
}; // ...existing code...