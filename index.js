const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

console.log('🚀 Memulai WhatsApp Bot... Silakan tunggu.');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        // Arahkan langsung ke file executable Google Chrome di Windows
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
        ]
    }
});

client.on('qr', (qr) => {
    console.log('\n📲 SCAN QR CODE DI BAWAH INI PAKAI WHATSAPP HP KAMU:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', async () => {
    console.log('\n✅ WhatsApp Bot BERHASIL TERHUBUNG!\n');

    const daftarPenerima = [
        { nomor: '628971812270', nama: 'Member' }
    ];

    console.log(`Mengirim ke ${daftarPenerima.length} kontak...\n`);

    for (let i = 0; i < daftarPenerima.length; i++) {
        const item = daftarPenerima[i];
        const chatId = `${item.nomor}@c.us`;
        const pesan = `Halo ${item.nama}, Hallo Konnichihai, Izin Save Karena Nomor Keriset , Ditambah Mau menanyakan apakah mau lanjut jeceh atau turun dari stasiun...Terimakasihh Salam Dari Binjai`;

        let terkirim = false;

        // PERCOBAAN PERTAMA
        try {
            await client.sendMessage(chatId, pesan);
            terkirim = true;
            console.log(`[${i + 1}/${daftarPenerima.length}] ✅ Berhasil dikirim ke ${item.nama}`);
        } catch (error) {
            console.error(`[${i + 1}/${daftarPenerima.length}] ❌ Percobaan 1 Gagal ke ${item.nama}:`, error.message);
        }

        // PERCOBAAN KEDUA (IF - ELSE RETRY)
        if (terkirim) {
            console.log(`Selesai memproses ${item.nama}.\n`);
        } else {
            console.log(`⏳ Mencoba mengirim ulang ke ${item.nama} dalam 3 detik...`);
            await new Promise(resolve => setTimeout(resolve, 3000));

            try {
                await client.sendMessage(chatId, pesan);
                terkirim = true;
                console.log(`[${i + 1}/${daftarPenerima.length}] ✅ Kirim Ulang BERHASIL ke ${item.nama}`);
            } catch (error2) {
                console.error(`[${i + 1}/${daftarPenerima.length}] 🚨 Kirim Ulang GAGAL LAGI ke ${item.nama}:`, error2.message);
            }
        }

        if (i < daftarPenerima.length - 1) {
            const delayInMs = Math.floor(Math.random() * 5000) + 5000;
            console.log(`⏳ Menunggu ${delayInMs / 1000} detik sebelum kontak berikutnya...`);
            await new Promise(resolve => setTimeout(resolve, delayInMs));
        }
    }

    console.log('\n🎉 Pengiriman selesai!');
});

client.initialize();