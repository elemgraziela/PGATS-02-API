// ...service de usuários será implementado...
const userRepository = require('../repository/userRepository');

exports.register = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Usuário e senha são obrigatórios.' });
  }
  if (userRepository.findByUsername(username)) {
    return res.status(409).json({ message: 'Usuário já existe.' });
  }
  const user = { username, password, favorites: [] };
  userRepository.addUser(user);
  res.status(201).json({ message: 'Usuário registrado com sucesso.' });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Usuário e senha são obrigatórios.' });
  }
  const user = userRepository.findByUsername(username);
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Usuário ou senha inválidos.' });
  }
  res.json({ message: 'Login realizado com sucesso.' });
};

exports.getAll = (req, res) => {
  const users = userRepository.getAll().map(u => ({
    username: u.username,
    favorites: u.favorites || []
  }));
  res.json(users);
};
