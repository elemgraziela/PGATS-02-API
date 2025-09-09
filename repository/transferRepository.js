// ...repositório de transferências em memória...
const transfers = [];

exports.addTransfer = (transfer) => {
  transfers.push(transfer);
};

exports.getAll = () => transfers;
