const ClientError = require('../exceptions/ClientError');

const ALLOWED_IMAGE_MIME_TYPES = [
  'image/apng',
  'image/avif',
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/svg+xml',
  'image/webp',
];

const UploadsValidator = {
  validateImageHeaders: (headers) => {
    const contentType = headers['content-type'];
    if (!ALLOWED_IMAGE_MIME_TYPES.includes(contentType)) {
      throw new ClientError('Tipe file tidak didukung. Hanya file gambar yang diperbolehkan.');
    }
  },
};

module.exports = UploadsValidator;
