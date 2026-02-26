const path = require('path');
const fs = require('fs');
const { nanoid } = require('nanoid');
const ClientError = require('../exceptions/ClientError');
const AlbumsService = require('../albums/service');

class UploadsHandler {
  constructor(albumsService, validator) {
    this._albumsService = albumsService;
    this._validator = validator;

    this.postUploadCoverHandler = this.postUploadCoverHandler.bind(this);
  }

  async postUploadCoverHandler(request, h) {
    const { cover } = request.payload;
    const { id } = request.params;

    this._validator.validateImageHeaders(cover.hapi.headers);

    const filename = `${nanoid(16)}_${cover.hapi.filename}`;
    const uploadDir = path.resolve(__dirname, '../uploads/covers');

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, filename);
    const fileStream = fs.createWriteStream(filePath);

    await new Promise((resolve, reject) => {
      fileStream.on('error', reject);
      cover.pipe(fileStream);
      cover.on('end', resolve);
    });

    const coverUrl = `http://${request.info.host}/uploads/covers/${filename}`;
    await this._albumsService.editAlbumCoverById(id, coverUrl);

    const response = h.response({
      status: 'success',
      message: 'Sampul berhasil diunggah',
    });
    response.code(201);
    return response;
  }
}

module.exports = UploadsHandler;
