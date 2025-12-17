const tankData = [
    {
        nama: "Tiger I",
        negara: "jerman",
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Tiger_I_Bovington.jpg/640px-Tiger_I_Bovington.jpg",
        spek: ["Berat: 54 ton", "Meriam: 88mm KwK 36", "Zirah: 120mm (Depan)"],
        deskripsi: "Tank berat legendaris Jerman yang dikenal karena kekuatan tembak dan perisainya yang tebal."
    },
    {
        nama: "T-34/85",
        negara: "uni-soviet",
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/T-34-85_at_the_Liberation_War_Museum%2C_Siauliai.jpg/640px-T-34-85_at_the_Liberation_War_Museum%2C_Siauliai.jpg",
        spek: ["Berat: 32 ton", "Meriam: 85mm ZiS-S-53", "Kecepatan: 55 km/jam"],
        deskripsi: "Sering dianggap sebagai desain tank terbaik perang dunia II karena keseimbangan mobilitas dan produksi massal."
    },
    {
        nama: "M4 Sherman",
        negara: "sekutu",
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/M4_Sherman_side_view.jpg/640px-M4_Sherman_side_view.jpg",
        spek: ["Berat: 30 ton", "Meriam: 75mm / 76mm", "Kru: 5 Orang"],
        deskripsi: "Tulang punggung kavaleri Amerika Serikat. Sangat handal, mudah diperbaiki, dan memiliki banyak varian."
    },
    {
        nama: "Panther",
        negara: "jerman",
        gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Panther_G_at_Bovington.jpg/640px-Panther_G_at_Bovington.jpg",
        spek: ["Berat: 44 ton", "Meriam: 75mm KwK 42 L/70", "Zirah Miring: Revolusioner"],
        deskripsi: "Jawaban Jerman terhadap T-34. Menggabungkan zirah miring dengan meriam penetrasi tinggi."
    }
];

function tampilkanTank(filter = 'all') {
    const container = document.getElementById('tank-container');
    container.innerHTML = '';

    const filteredData = filter === 'all' 
        ? tankData 
        : tankData.filter(t => t.negara === filter);

    filteredData.forEach(tank => {
        const card = `
            <div class="tank-card">
                <img src="${tank.gambar}" alt="${tank.nama}">
                <div class="tank-info">
                    <h3>${tank.nama}</h3>
                    <p>${tank.deskripsi}</p>
                    <ul class="spec-list">
                        ${tank.spek.map(s => `<li>${s}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

function filterTank(negara) {
    // Update active button
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    tampilkanTank(negara);
}

// Jalankan fungsi saat pertama kali load
tampilkanTank();
