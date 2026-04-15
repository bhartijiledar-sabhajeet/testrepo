// ClaudeProject - Main application file

const users = require('../data/users.json');
const products = require('../data/products.json');

function getUsers() {
  return users;
}

function getProducts() {
  return products;
}

function getUserById(id) {
  return users.find(u => u.id === id) || null;
}

function getProductById(id) {
  return products.find(p => p.id === id) || null;
}

module.exports = { getUsers, getProducts, getUserById, getProductById };
