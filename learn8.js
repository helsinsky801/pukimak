export const learn8Content = `
<div class="page-content">
    <h2>Lesson 8: Trading Komoditas</h2>
    <p>Pelajari trading komoditas seperti emas, minyak, dan produk pertanian untuk diversifikasi portofolio.</p>

    <div class="lesson-content">
        <h3>Jenis Komoditas</h3>
        <ul>
            <li><strong>Energy</strong> - Minyak mentah, gas alam, batu bara</li>
            <li><strong>Metals</strong> - Emas, perak, tembaga, platinum</li>
            <li><strong>Agriculture</strong> - Jagung, gandum, kedelai, kopi, gula</li>
            <li><strong>Livestock</strong> - Sapi, babi (feeder cattle, lean hogs)</li>
        </ul>

        <h3>Faktor yang Mempengaruhi Harga Komoditas</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Supply & Demand</h4>
                <p>Keseimbangan antara penawaran dan permintaan global</p>
            </div>
            <div class="term-card">
                <h4>Weather Conditions</h4>
                <p>Cuaca mempengaruhi hasil panen dan produksi pertanian</p>
            </div>
            <div class="term-card">
                <h4>Geopolitical Events</h4>
                <p>Konflik politik dan kebijakan pemerintah</p>
            </div>
        </div>

        <h3>Trading Emas sebagai Safe Haven</h3>
        <p>Emas sering dijadikan aset safe haven saat ketidakpastian ekonomi:</p>
        <ul>
            <li><strong>Inflation Hedge</strong> - Melindungi nilai aset dari inflasi</li>
            <li><strong>Crisis Protection</strong> - Naik saat pasar saham turun</li>
            <li><strong>Liquidity</strong> - Mudah diperdagangkan dan disimpan</li>
        </ul>

        <h3>Trading Minyak Mentah</h3>
        <p>Minyak mentah adalah komoditas paling aktif diperdagangkan:</p>
        <ul>
            <li><strong>WTI (West Texas Intermediate)</strong> - Patokan harga AS</li>
            <li><strong>Brent Crude</strong> - Patokan harga internasional</li>
            <li><strong>OPEC Decisions</strong> - Kebijakan produksi negara OPEC</li>
        </ul>

        <h3>Strategi Trading Komoditas</h3>
        <p>Tips sukses trading komoditas:</p>
        <ul>
            <li><strong>Seasonal Patterns</strong> - Pola musiman pada komoditas pertanian</li>
            <li><strong>Correlation Analysis</strong> - Hubungan dengan mata uang dan indeks</li>
            <li><strong>Position Limits</strong> - Batas posisi untuk mengelola risiko</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 8</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Apa yang dimaksud dengan WTI dalam trading minyak?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) World Trade Index</label>
                    <label><input type="radio" name="q1" value="b"> b) West Texas Intermediate</label>
                    <label><input type="radio" name="q1" value="c"> c) World Trading Indicator</label>
                    <label><input type="radio" name="q1" value="d"> d) Western Trading Index</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Mengapa emas disebut sebagai safe haven asset?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Karena harganya selalu naik</label>
                    <label><input type="radio" name="q2" value="b"> b) Karena melindungi nilai aset saat krisis</label>
                    <label><input type="radio" name="q2" value="c"> c) Karena mudah diperdagangkan</label>
                    <label><input type="radio" name="q2" value="d"> d) Karena produksinya terbatas</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Faktor apa yang paling mempengaruhi harga komoditas pertanian?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Harga minyak</label>
                    <label><input type="radio" name="q3" value="b"> b) Kondisi cuaca</label>
                    <label><input type="radio" name="q3" value="c"> c) Suku bunga</label>
                    <label><input type="radio" name="q3" value="d"> d) Inflasi</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz8()">Periksa Jawaban</button>
            <div id="quiz-result-8" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz8() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-8');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
