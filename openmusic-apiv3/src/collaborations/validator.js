const Joi = require('joi');
const ClientError = require('../exceptions/ClientError');

const CollaborationPayloadSchema = Joi.object({
  playlistId: Joi.string().required(),
  userId: Joi.string().required(),
});

const CollaborationsValidator = {
  validateCollaborationPayload: (payload) => {
    const { error } = CollaborationPayloadSchema.validate(payload);
    if (error) throw new ClientError(error.message);
  },
};

module.exports = CollaborationsValidator;
