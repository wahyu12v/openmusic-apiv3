const CollaborationsHandler = require('./handler');
const CollaborationsService = require('./service');
const CollaborationsValidator = require('./validator');
const UsersService = require('../users/service');
const routes = require('./routes');

const collaborations = {
  name: 'collaborations',
  version: '1.0.0',
  register: async (server, { playlistsService }) => {
    const usersService = new UsersService();
    const collaborationsService = new CollaborationsService(usersService);
    const handler = new CollaborationsHandler(
      collaborationsService,
      playlistsService,
      usersService,
      CollaborationsValidator,
    );
    server.route(routes(handler));
  },
};

module.exports = collaborations;
