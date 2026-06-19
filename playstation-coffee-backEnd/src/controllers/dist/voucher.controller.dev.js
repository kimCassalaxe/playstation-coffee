"use strict";

// ...existing code...
var _require = require('../models/index'),
    Voucher = _require.Voucher;

var crypto = require('crypto');

function generate(req, res) {
  var _req$body, minutes, price, code, voucher;

  return regeneratorRuntime.async(function generate$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _req$body = req.body, minutes = _req$body.minutes, price = _req$body.price;
          code = crypto.randomBytes(4).toString('hex').toUpperCase();
          _context.next = 5;
          return regeneratorRuntime.awrap(Voucher.create({
            code: code,
            minutes: parseInt(minutes),
            price: price,
            status: 'UNUSED'
          }));

        case 5:
          voucher = _context.sent;
          res.status(201).json(voucher);
          _context.next = 13;
          break;

        case 9:
          _context.prev = 9;
          _context.t0 = _context["catch"](0);
          console.error('generate voucher error:', _context.t0);
          res.status(500).json({
            error: 'erro ao criar voucher!!!'
          });

        case 13:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 9]]);
}

function validate(req, res) {
  var code, voucher;
  return regeneratorRuntime.async(function validate$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          code = req.params.code;
          _context2.next = 4;
          return regeneratorRuntime.awrap(Voucher.findOne({
            where: {
              code: code
            }
          }));

        case 4:
          voucher = _context2.sent;

          if (voucher) {
            _context2.next = 7;
            break;
          }

          return _context2.abrupt("return", res.status(404).json({
            error: 'Voucher nao encontrado!!!'
          }));

        case 7:
          if (!(voucher.status !== 'UNUSED')) {
            _context2.next = 9;
            break;
          }

          return _context2.abrupt("return", res.status(400).json({
            error: 'Voucher ja usado ou expirado!!!'
          }));

        case 9:
          res.json(voucher);
          _context2.next = 16;
          break;

        case 12:
          _context2.prev = 12;
          _context2.t0 = _context2["catch"](0);
          console.error('validate voucher error:', _context2.t0);
          res.status(500).json({
            error: 'erro ao validar voucher!!!'
          });

        case 16:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 12]]);
}

function list(req, res) {
  var voucher;
  return regeneratorRuntime.async(function list$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 3;
          return regeneratorRuntime.awrap(Voucher.findAll());

        case 3:
          voucher = _context3.sent;

          if (voucher) {
            _context3.next = 6;
            break;
          }

          return _context3.abrupt("return", res.status(404).json({
            error: 'Vouchers nao encontrados!!!'
          }));

        case 6:
          console.error('sucesso');
          res.json(voucher);
          _context3.next = 14;
          break;

        case 10:
          _context3.prev = 10;
          _context3.t0 = _context3["catch"](0);
          console.error('validate voucher error:', _context3.t0);
          res.status(500).json({
            error: 'erro ao validar voucher!!!'
          });

        case 14:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 10]]);
}

module.exports = {
  generate: generate,
  validate: validate,
  list: list
}; // ...existing code...