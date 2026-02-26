const SongsHandler = require('./handler');
const SongsService = require('./service');
const SongsValidator = require('./validator');
const routes = require('./routes');

const songs = {
  name: 'songs',
  version: '1.0.0',
  register: async (server) => {
    const songsService = new SongsService();
    const handler = new SongsHandler(songsService, SongsValidator);
    server.route(routes(handler));
  },
};

module.exports = songs;
