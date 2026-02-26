const LikesHandler = require('./handler');
const LikesService = require('./service');
const routes = require('./routes');

const likes = {
  name: 'likes',
  version: '1.0.0',
  register: async (server, { cacheService }) => {
    const likesService = new LikesService(cacheService);
    const handler = new LikesHandler(likesService);
    server.route(routes(handler));
  },
};

module.exports = likes;
