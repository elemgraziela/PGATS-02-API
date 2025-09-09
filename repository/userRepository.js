// ...repositório de usuários em memória...
const users = [];

exports.addUser = (user) => {
  users.push(user);
};

exports.findByUsername = (username) => {
  return users.find(u => u.username === username);
};

exports.getAll = () => users;

exports.addFavorite = (username, favorite) => {
  const user = users.find(u => u.username === username);
  if (user) {
    user.favorites = user.favorites || [];
    user.favorites.push(favorite);
  }
};

exports.isFavorite = (username, favorite) => {
  const user = users.find(u => u.username === username);
  return user && user.favorites && user.favorites.includes(favorite);
};
