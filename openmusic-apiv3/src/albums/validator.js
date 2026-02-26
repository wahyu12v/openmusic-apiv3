const Joi = require('joi');
const ClientError = require('../exceptions/ClientError');

const AlbumPayloadSchema = Joi.object({
  name: Joi.string().required(),
  year: Joi.number().integer().min(1900).max(2100).required(),
});

const AlbumsValidator = {
  validateAlbumPayload: (payload) => {
    const { error } = AlbumPayloadSchema.validate(payload);
    if (error) throw new ClientError(error.message);
  },
};

module.exports = AlbumsValidator;
