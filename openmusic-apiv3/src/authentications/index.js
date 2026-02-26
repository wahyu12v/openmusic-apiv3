const AuthenticationsHandler = require('./handler');
const AuthenticationsService = require('./service');
const AuthenticationsValidator = require('./validator');
const UsersService = require('../users/service');
const TokenManager = require('../tokenize/TokenManager');
const routes = require('./routes');

const authentications = {
  name: 'authentications',
  version: '1.0.0',
  register: async (server) => {
    const authenticationsService = new AuthenticationsService();
    const usersService = new UsersService();
    const handler = new AuthenticationsHandler(
      authenticationsService, usersService, TokenManager, AuthenticationsValidator,
    );
    server.route(routes(handler));
  },
};

module.exports = authentications;
