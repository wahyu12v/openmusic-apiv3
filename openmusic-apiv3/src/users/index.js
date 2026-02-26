const UsersHandler = require('./handler');
const UsersService = require('./service');
const UsersValidator = require('./validator');
const routes = require('./routes');

const users = {
  name: 'users',
  version: '1.0.0',
  register: async (server) => {
    const usersService = new UsersService();
    const handler = new UsersHandler(usersService, UsersValidator);
    server.route(routes(handler));
  },
};

module.exports = users;
