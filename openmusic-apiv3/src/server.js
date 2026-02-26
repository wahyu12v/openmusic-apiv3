require('dotenv').config();

const Hapi = require('@hapi/hapi');
const Jwt = require('@hapi/jwt');
const path = require('path');

const albums = require('./albums');
const songs = require('./songs');
const users = require('./users');
const authentications = require('./authentications');
const playlists = require('./playlists');
const collaborations = require('./collaborations');
const exports_ = require('./exports');
const uploads = require('./uploads');
const likes = require('./likes');

const CollaborationsService = require('./collaborations/service');
const CacheService = require('./utils/CacheService');

const ClientError = require('./exceptions/ClientError');

const init = async () => {
  const cacheService = new CacheService();
  const collaborationsService = new CollaborationsService();

  const server = Hapi.server({
    port: process.env.PORT || 5000,
    host: process.env.HOST || 'localhost',
    routes: {
      cors: { origin: ['*'] },
    },
  });

  await server.register([Jwt]);

  server.auth.strategy('openmusic_jwt', 'jwt', {
    keys: process.env.ACCESS_TOKEN_KEY,
    verify: {
      aud: false,
      iss: false,
      sub: false,
      maxAgeSec: process.env.ACCESS_TOKEN_AGE,
    },
    validate: (artifacts) => ({
      isValid: true,
      credentials: { id: artifacts.decoded.payload.id },
    }),
  });

  // Serve static files untuk cover album
  await server.register(require('@hapi/inert'));

  server.route({
    method: 'GET',
    path: '/uploads/covers/{filename}',
    handler: {
      directory: {
        path: path.resolve(__dirname, 'uploads/covers'),
      },
    },
  });

  await server.register([
    { plugin: albums },
    { plugin: songs },
    { plugin: users },
    { plugin: authentications },
    {
      plugin: playlists,
      options: { collaborationsService },
    },
    {
      plugin: uploads,
    },
    {
      plugin: likes,
      options: { cacheService },
    },
  ]);

  // Register setelah playlists agar server.app.playlistsService sudah tersedia
  await server.register([
    {
      plugin: collaborations,
      options: { playlistsService: server.app.playlistsService },
    },
    {
      plugin: exports_,
    },
  ]);

  server.ext('onPreResponse', (request, h) => {
    const { response } = request;

    if (response instanceof Error) {
      const error = response;

      if (error instanceof ClientError) {
        const newResponse = h.response({
          status: 'fail',
          message: error.message,
        });
        newResponse.code(error.statusCode);
        return newResponse;
      }

      if (!error.isServer) {
        return h.continue;
      }

      console.error(error);
      const newResponse = h.response({
        status: 'error',
        message: 'Maaf, terjadi kegagalan pada server kami.',
      });
      newResponse.code(500);
      return newResponse;
    }

    return h.continue;
  });

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

process.on('unhandledRejection', (err) => {
  console.log(err);
  process.exit(1);
});

init();
