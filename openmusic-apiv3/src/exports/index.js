const ExportsHandler = require('./handler');
const ExportsValidator = require('./validator');
const routes = require('./routes');

const exports_ = {
  name: 'exports',
  version: '1.0.0',
  register: async (server) => {
    const handler = new ExportsHandler(server.app.playlistsService, ExportsValidator);
    server.route(routes(handler));
  },
};

module.exports = exports_;
