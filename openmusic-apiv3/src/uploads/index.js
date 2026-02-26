const UploadsHandler = require('./handler');
const UploadsValidator = require('./validator');
const AlbumsService = require('../albums/service');
const routes = require('./routes');

const uploads = {
  name: 'uploads',
  version: '1.0.0',
  register: async (server) => {
    const albumsService = new AlbumsService();
    const handler = new UploadsHandler(albumsService, UploadsValidator);
    server.route(routes(handler));
  },
};

module.exports = uploads;
