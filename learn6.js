export const learn6Content = `
<div class="page-content">
    <h2>Lesson 6: Trading Saham</h2>
    <p>Pelajari dasar-dasar trading saham, analisis perusahaan, dan strategi investasi jangka panjang.</p>

    <div class="lesson-content">
        <h3>Jenis Saham</h3>
        <ul>
            <li><strong>Blue Chip Stocks</strong> - Saham perusahaan besar dan stabil</li>
            <li><strong>Growth Stocks</strong> - Saham perusahaan dengan pertumbuhan tinggi</li>
            <li><strong>Dividend Stocks</strong> - Saham yang rutin membagikan dividen</li>
            <li><strong>Penny Stocks</strong> - Saham dengan harga rendah tapi risiko tinggi</li>
        </ul>

        <h3>Analisis Fundamental Saham</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>P/E Ratio</h4>
                <p>Price to Earnings - membandingkan harga saham dengan laba per saham</p>
            </div>
            <div class="term-card">
                <h4>ROE</h4>
                <p>Return on Equity - mengukur profitabilitas perusahaan</p>
            </div>
            <div class="term-card">
                <h4>Debt to Equity</h4>
                <p>Rasio utang terhadap ekuitas perusahaan</p>
            </div>
        </div>

        <h3>Market Orders vs Limit Orders</h3>
        <p>Jenis order dalam trading saham:</p>
        <ul>
            <li><strong>Market Order</strong> - Eksekusi segera dengan harga pasar saat ini</li>
            <li><strong>Limit Order</strong> - Eksekusi hanya pada harga tertentu atau lebih baik</li>
            <li><strong>Stop Order</strong> - Order yang aktif saat harga mencapai level tertentu</li>
        </ul>

        <h3>Dividen dan Stock Split</h3>
        <p>Pemahaman tentang corporate actions:</p>
        <ul>
            <li><strong>Dividen</strong> - Pembagian laba perusahaan kepada pemegang saham</li>
            <li><strong>Stock Split</strong> - Pemecahan saham untuk menurunkan harga per lembar</li>
            <li><strong>Rights Issue</strong> - Hak untuk membeli saham baru dengan harga diskon</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 6</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Apa yang dimaksud dengan Blue Chip Stocks?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Saham perusahaan teknologi</label>
                    <label><input type="radio" name="q1" value="b"> b) Saham perusahaan besar dan stabil</label>
                    <label><input type="radio" name="q1" value="c"> c) Saham dengan harga rendah</label>
                    <label><input type="radio" name="q1" value="d"> d) Saham perusahaan baru</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Apa yang diukur oleh P/E Ratio?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Utang terhadap ekuitas</label>
                    <label><input type="radio" name="q2" value="b"> b) Harga saham terhadap laba per saham</label>
                    <label><input type="radio" name="q2" value="c"> c) Tingkat pengembalian ekuitas</label>
                    <label><input type="radio" name="q2" value="d"> d) Rasio dividen</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Order mana yang dieksekusi segera dengan harga pasar saat ini?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Limit Order</label>
                    <label><input type="radio" name="q3" value="b"> b) Market Order</label>
                    <label><input type="radio" name="q3" value="c"> c) Stop Order</label>
                    <label><input type="radio" name="q3" value="d"> d) Trailing Stop Order</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz6()">Periksa Jawaban</button>
            <div id="quiz-result-6" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz6() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-6');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
