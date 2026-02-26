const PlaylistsHandler = require('./handler');
const PlaylistsService = require('./service');
const PlaylistsValidator = require('./validator');
const routes = require('./routes');

const playlists = {
  name: 'playlists',
  version: '1.0.0',
  register: async (server, { collaborationsService }) => {
    const playlistsService = new PlaylistsService(collaborationsService);
    const handler = new PlaylistsHandler(playlistsService, PlaylistsValidator);

    server.app.playlistsService = playlistsService;
    server.route(routes(handler));
  },
};

module.exports = playlists;
