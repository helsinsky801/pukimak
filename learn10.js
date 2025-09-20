export const learn10Content = `
<div class="page-content">
    <h2>Lesson 10: Platform Trading</h2>
    <p>Pelajari berbagai platform trading populer dan cara menggunakannya untuk trading yang efektif.</p>

    <div class="lesson-content">
        <h3>Platform Trading Populer</h3>
        <ul>
            <li><strong>MetaTrader 4/5</strong> - Platform paling populer untuk Forex</li>
            <li><strong>TradingView</strong> - Platform analisis dan charting terbaik</li>
            <li><strong>cTrader</strong> - Platform ECN dengan eksekusi cepat</li>
            <li><strong>NinjaTrader</strong> - Platform futures dan forex trading</li>
        </ul>

        <h3>Fitur Platform Trading</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Charting Tools</h4>
                <p>Alat analisis teknikal dan indikator</p>
            </div>
            <div class="term-card">
                <h4>Order Types</h4>
                <p>Jenis order untuk eksekusi trading</p>
            </div>
            <div class="term-card">
                <h4>Risk Management</h4>
                <p>Tools untuk mengelola risiko trading</p>
            </div>
        </div>

        <h3>MetaTrader 4 vs MetaTrader 5</h3>
        <p>Perbandingan dua platform trading terpopuler:</p>
        <ul>
            <li><strong>MT4</strong> - Sederhana, user-friendly, banyak indikator</li>
            <li><strong>MT5</strong> - Lebih advanced, multi-asset, lebih banyak timeframe</li>
            <li><strong>EA Support</strong> - Keduanya support Expert Advisor (robot trading)</li>
        </ul>

        <h3>Mobile Trading</h3>
        <p>Trading melalui aplikasi mobile:</p>
        <ul>
            <li><strong>MT4 Mobile</strong> - Trading forex di smartphone</li>
            <li><strong>TradingView Mobile</strong> - Analisis dan charting mobile</li>
            <li><strong>Broker Apps</strong> - Aplikasi khusus broker</li>
        </ul>

        <h3>Demo Account</h3>
        <p>Pentingnya akun demo untuk latihan:</p>
        <ul>
            <li><strong>Risk-Free Learning</strong> - Belajar tanpa risiko kehilangan uang</li>
            <li><strong>Platform Familiarization</strong> - Mengenal fitur platform</li>
            <li><strong>Strategy Testing</strong> - Menguji strategi trading</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 10</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Platform trading mana yang paling populer untuk Forex?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) MetaTrader 4</label>
                    <label><input type="radio" name="q1" value="b"> b) TradingView</label>
                    <label><input type="radio" name="q1" value="c"> c) NinjaTrader</label>
                    <label><input type="radio" name="q1" value="d"> d) cTrader</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Apa keunggulan MT5 dibanding MT4?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Interface lebih sederhana</label>
                    <label><input type="radio" name="q2" value="b"> b) Multi-asset dan lebih banyak timeframe</label>
                    <label><input type="radio" name="q2" value="c"> c) Hanya untuk forex trading</label>
                    <label><input type="radio" name="q2" value="d"> d) Tidak support Expert Advisor</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Apa tujuan utama menggunakan demo account?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Mendapatkan bonus</label>
                    <label><input type="radio" name="q3" value="b"> b) Belajar tanpa risiko kehilangan uang</label>
                    <label><input type="radio" name="q3" value="c"> c) Trading dengan spread lebih kecil</label>
                    <label><input type="radio" name="q3" value="d"> d) Mendapatkan akses VIP</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz10()">Periksa Jawaban</button>
            <div id="quiz-result-10" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz10() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'a') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-10');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
