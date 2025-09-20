export const learn11Content = `
<div class="page-content">
    <h2>Lesson 11: Regulasi dan Legalitas</h2>
    <p>Pelajari aspek legal dan regulasi dalam trading untuk melindungi diri dari penipuan dan praktik ilegal.</p>

    <div class="lesson-content">
        <h3>Regulator Trading Internasional</h3>
        <ul>
            <li><strong>FCA (UK)</strong> - Financial Conduct Authority United Kingdom</li>
            <li><strong>CFTC (US)</strong> - Commodity Futures Trading Commission</li>
            <li><strong>ASIC (Australia)</strong> - Australian Securities and Investments Commission</li>
            <li><strong>CYSEC (Cyprus)</strong> - Cyprus Securities and Exchange Commission</li>
        </ul>

        <h3>Tanda Broker Terpercaya</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Regulated License</h4>
                <p>Memiliki lisensi dari regulator terpercaya</p>
            </div>
            <div class="term-card">
                <h4>Segregated Accounts</h4>
                <p>Rekening terpisah antara dana broker dan klien</p>
            </div>
            <div class="term-card">
                <h4>Insurance Protection</h4>
                <p>Perlindungan asuransi untuk dana klien</p>
            </div>
        </div>

        <h3>Jenis Penipuan Trading</h3>
        <p>Waspadai modus penipuan yang umum terjadi:</p>
        <ul>
            <li><strong>Scam Broker</strong> - Broker palsu yang menghilang dengan dana klien</li>
            <li><strong>Ponzi Scheme</strong> - Skema investasi palsu dengan janji return tinggi</li>
            <li><strong>Signal Seller Scam</strong> - Penjual signal palsu dengan janji profit konsisten</li>
        </ul>

        <h3>Hak dan Kewajiban Trader</h3>
        <p>Sebagai trader, Anda memiliki hak dan kewajiban:</p>
        <ul>
            <li><strong>Hak</strong> - Dana aman, eksekusi fair, transparansi biaya</li>
            <li><strong>Kewajiban</strong> - Trading sesuai aturan, membayar biaya, verifikasi identitas</li>
            <li><strong>Protection</strong> - Kompensasi jika broker bangkrut (di negara tertentu)</li>
        </ul>

        <h3>Taxation in Trading</h3>
        <p>Pajak dalam trading bervariasi di setiap negara:</p>
        <ul>
            <li><strong>Capital Gains Tax</strong> - Pajak atas keuntungan trading</li>
            <li><strong>Tax Reporting</strong> - Pelaporan keuntungan trading</li>
            <li><strong>Tax Deductions</strong> - Pengurangan pajak untuk biaya trading</li>
        </ul>

        <h3>Consumer Protection</h3>
        <p>Cara melindungi diri sebagai trader:</p>
        <ul>
            <li><strong>Research</strong> - Teliti broker sebelum deposit</li>
            <li><strong>Start Small</strong> - Mulai dengan modal kecil</li>
            <li><strong>Diversify</strong> - Jangan taruh semua telur di satu keranjang</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 11</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Apa kepanjangan dari FCA?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Financial Conduct Authority</label>
                    <label><input type="radio" name="q1" value="b"> b) Financial Control Association</label>
                    <label><input type="radio" name="q1" value="c"> c) Forex Conduct Authority</label>
                    <label><input type="radio" name="q1" value="d"> d) Financial Compliance Authority</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Apa yang dimaksud dengan Segregated Accounts?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Rekening campuran broker dan klien</label>
                    <label><input type="radio" name="q2" value="b"> b) Rekening terpisah antara dana broker dan klien</label>
                    <label><input type="radio" name="q2" value="c"> c) Rekening khusus untuk VIP client</label>
                    <label><input type="radio" name="q2" value="d"> d) Rekening untuk biaya administrasi</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Pajak apa yang dikenakan atas keuntungan trading?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Income Tax</label>
                    <label><input type="radio" name="q3" value="b"> b) Capital Gains Tax</label>
                    <label><input type="radio" name="q3" value="c"> c) Sales Tax</label>
                    <label><input type="radio" name="q3" value="d"> d) Property Tax</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz11()">Periksa Jawaban</button>
            <div id="quiz-result-11" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz11() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'a') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-11');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
