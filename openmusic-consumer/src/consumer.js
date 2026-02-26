require('dotenv').config();

const amqplib = require('amqplib');
const PlaylistsService = require('./PlaylistsService');
const MailSender = require('./MailSender');

const playlistsService = new PlaylistsService();
const mailSender = new MailSender();

const init = async () => {
  const connection = await amqplib.connect(process.env.RABBITMQ_SERVER);
  const channel = await connection.createChannel();

  const queue = 'export:playlists';
  await channel.assertQueue(queue, { durable: true });

  console.log(`Consumer berjalan. Menunggu pesan di queue: ${queue}`);

  channel.consume(queue, async (message) => {
    try {
      const { playlistId, targetEmail } = JSON.parse(message.content.toString());

      console.log(`Memproses ekspor playlist ${playlistId} ke ${targetEmail}`);

      const playlist = await playlistsService.getPlaylistById(playlistId);
      await mailSender.sendEmail(targetEmail, playlist);

      console.log(`Email berhasil dikirim ke ${targetEmail}`);
      channel.ack(message);
    } catch (error) {
      console.error('Gagal memproses pesan:', error.message);
      channel.nack(message, false, false);
    }
  });
};

process.on('unhandledRejection', (err) => {
  console.error(err);
  process.exit(1);
});

init();
