const AlbumsHandler = require('./handler');
const AlbumsService = require('./service');
const AlbumsValidator = require('./validator');
const routes = require('./routes');

const albums = {
  name: 'albums',
  version: '1.0.0',
  register: async (server) => {
    const albumsService = new AlbumsService();
    const handler = new AlbumsHandler(albumsService, AlbumsValidator);
    server.route(routes(handler));
  },
};

module.exports = albums;
