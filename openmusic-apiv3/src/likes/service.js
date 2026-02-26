const { Pool } = require('pg');
const { nanoid } = require('nanoid');
const NotFoundError = require('../exceptions/NotFoundError');
const ClientError = require('../exceptions/ClientError');

class LikesService {
  constructor(cacheService) {
    this._pool = new Pool();
    this._cacheService = cacheService;
  }

  async likeAlbum(userId, albumId) {
    // Cek album exist
    const albumCheck = { text: 'SELECT id FROM albums WHERE id = $1', values: [albumId] };
    const albumResult = await this._pool.query(albumCheck);
    if (!albumResult.rows.length) throw new NotFoundError('Album tidak ditemukan');

    // Cek sudah like atau belum
    const likeCheck = {
      text: 'SELECT id FROM user_album_likes WHERE user_id = $1 AND album_id = $2',
      values: [userId, albumId],
    };
    const likeResult = await this._pool.query(likeCheck);
    if (likeResult.rows.length > 0) throw new ClientError('Anda sudah menyukai album ini');

    const id = `like-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO user_album_likes VALUES($1, $2, $3)',
      values: [id, userId, albumId],
    };
    await this._pool.query(query);

    await this._cacheService.delete(`album-likes:${albumId}`);
  }

  async unlikeAlbum(userId, albumId) {
    const query = {
      text: 'DELETE FROM user_album_likes WHERE user_id = $1 AND album_id = $2 RETURNING id',
      values: [userId, albumId],
    };
    const result = await this._pool.query(query);
    if (!result.rows.length) throw new NotFoundError('Like tidak ditemukan');

    await this._cacheService.delete(`album-likes:${albumId}`);
  }

  async getAlbumLikes(albumId) {
    // Cek album exist
    const albumCheck = { text: 'SELECT id FROM albums WHERE id = $1', values: [albumId] };
    const albumResult = await this._pool.query(albumCheck);
    if (!albumResult.rows.length) throw new NotFoundError('Album tidak ditemukan');

    try {
      const cached = await this._cacheService.get(`album-likes:${albumId}`);
      return { likes: parseInt(cached, 10), fromCache: true };
    } catch {
      const query = {
        text: 'SELECT COUNT(*) FROM user_album_likes WHERE album_id = $1',
        values: [albumId],
      };
      const result = await this._pool.query(query);
      const likes = parseInt(result.rows[0].count, 10);

      await this._cacheService.set(`album-likes:${albumId}`, likes);
      return { likes, fromCache: false };
    }
  }
}

module.exports = LikesService;
