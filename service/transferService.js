// ...service de transferências será implementado...
const userRepository = require('../repository/userRepository');
const transferRepository = require('../repository/transferRepository');

exports.transfer = (req, res) => {
  const { from, to, value } = req.body;
  if (!from || !to || typeof value !== 'number') {
    return res.status(400).json({ message: 'Remetente, destinatário e valor são obrigatórios.' });
  }
  const remetente = userRepository.findByUsername(from);
  const destinatario = userRepository.findByUsername(to);
  if (!remetente || !destinatario) {
    return res.status(404).json({ message: 'Remetente ou destinatário não encontrado.' });
  }
  const isFav = userRepository.isFavorite(from, to);
  if (!isFav && value >= 5000) {
    return res.status(403).json({ message: 'Transferências para não favorecidos só podem ser menores que R$ 5.000,00.' });
  }
  transferRepository.addTransfer({ from, to, value, date: new Date() });
  res.json({ message: 'Transferência realizada com sucesso.' });
};
