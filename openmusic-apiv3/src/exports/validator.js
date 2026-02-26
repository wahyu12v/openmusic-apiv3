const Joi = require('joi');
const ClientError = require('../exceptions/ClientError');

const ExportPlaylistPayloadSchema = Joi.object({
  targetEmail: Joi.string().email({ tlds: true }).required(),
});

const ExportsValidator = {
  validateExportPlaylistPayload: (payload) => {
    const { error } = ExportPlaylistPayloadSchema.validate(payload);
    if (error) throw new ClientError(error.message);
  },
};

module.exports = ExportsValidator;
