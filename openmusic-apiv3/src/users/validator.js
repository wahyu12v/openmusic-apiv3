const Joi = require('joi');
const ClientError = require('../exceptions/ClientError');

const UserPayloadSchema = Joi.object({
  username: Joi.string().max(50).required(),
  password: Joi.string().required(),
  fullname: Joi.string().required(),
});

const UsersValidator = {
  validateUserPayload: (payload) => {
    const { error } = UserPayloadSchema.validate(payload);
    if (error) throw new ClientError(error.message);
  },
};

module.exports = UsersValidator;
