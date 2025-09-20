export const learn4Content = `
<div class="page-content">
    <h2>Lesson 4: Analisis Fundamental</h2>
    <p>Pelajari cara menganalisis faktor ekonomi dan berita yang mempengaruhi pergerakan harga mata uang.</p>

    <div class="lesson-content">
        <h3>Indikator Ekonomi Utama</h3>
        <ul>
            <li><strong>GDP (Gross Domestic Product)</strong> - Mengukur pertumbuhan ekonomi</li>
            <li><strong>Inflation Rate</strong> - Tingkat kenaikan harga barang dan jasa</li>
            <li><strong>Unemployment Rate</strong> - Tingkat pengangguran di suatu negara</li>
            <li><strong>Interest Rate</strong> - Suku bunga yang ditetapkan bank sentral</li>
        </ul>

        <h3>Bank Sentral dan Kebijakan Moneter</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>FED (Federal Reserve)</h4>
                <p>Bank sentral Amerika Serikat yang mengatur kebijakan moneter USD</p>
            </div>
            <div class="term-card">
                <h4>ECB (European Central Bank)</h4>
                <p>Bank sentral Eropa yang mengatur kebijakan moneter EUR</p>
            </div>
            <div class="term-card">
                <h4>BOJ (Bank of Japan)</h4>
                <p>Bank sentral Jepang yang mengatur kebijakan moneter JPY</p>
            </div>
        </div>

        <h3>Jenis Berita Ekonomi</h3>
        <p>Berita ekonomi dapat dikategorikan berdasarkan dampaknya:</p>
        <ul>
            <li><strong>High Impact</strong> - Non-Farm Payrolls, Interest Rate Decision</li>
            <li><strong>Medium Impact</strong> - GDP, Inflation Data</li>
            <li><strong>Low Impact</strong> - Consumer Confidence, Retail Sales</li>
        </ul>

        <h3>Trading the News</h3>
        <p>Strategi trading berdasarkan rilis berita ekonomi:</p>
        <ul>
            <li><strong>Pre-News</strong> - Trading sebelum berita dirilis</li>
            <li><strong>Post-News</strong> - Trading setelah berita dirilis</li>
            <li><strong>Straddle</strong> - Trading di kedua sisi market</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 4</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Apa yang diukur oleh GDP?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Tingkat pengangguran</label>
                    <label><input type="radio" name="q1" value="b"> b) Pertumbuhan ekonomi</label>
                    <label><input type="radio" name="q1" value="c"> c) Tingkat inflasi</label>
                    <label><input type="radio" name="q1" value="d"> d) Suku bunga</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Bank sentral Amerika Serikat adalah?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) ECB</label>
                    <label><input type="radio" name="q2" value="b"> b) FED</label>
                    <label><input type="radio" name="q2" value="c"> c) BOJ</label>
                    <label><input type="radio" name="q2" value="d"> d) BOE</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Berita ekonomi dengan dampak tertinggi biasanya adalah?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Consumer Confidence</label>
                    <label><input type="radio" name="q3" value="b"> b) Non-Farm Payrolls</label>
                    <label><input type="radio" name="q3" value="c"> c) Retail Sales</label>
                    <label><input type="radio" name="q3" value="d"> d) Trade Balance</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz4()">Periksa Jawaban</button>
            <div id="quiz-result-4" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz4() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-4');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
