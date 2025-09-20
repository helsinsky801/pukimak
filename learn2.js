export const learn2Content = `
<div class="page-content">
    <h2>Lesson 2: Analisis Teknikal Dasar</h2>
    <p>Pelajari cara membaca grafik dan menggunakan indikator teknikal untuk mengambil keputusan trading.</p>

    <div class="lesson-content">
        <h3>Jenis Grafik Trading</h3>
        <ul>
            <li><strong>Line Chart</strong> - Menampilkan harga penutupan dalam bentuk garis</li>
            <li><strong>Bar Chart</strong> - Menampilkan OHLC (Open, High, Low, Close)</li>
            <li><strong>Candlestick Chart</strong> - Grafik paling populer dengan body dan shadow</li>
        </ul>

        <h3>Indikator Teknikal Populer</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Moving Average</h4>
                <p>Rata-rata harga dalam periode tertentu untuk mengidentifikasi tren</p>
            </div>
            <div class="term-card">
                <h4>RSI</h4>
                <p>Relative Strength Index - mengukur momentum dan kondisi overbought/oversold</p>
            </div>
            <div class="term-card">
                <h4>MACD</h4>
                <p>Moving Average Convergence Divergence - indikator momentum dan tren</p>
            </div>
        </div>

        <h3>Pola Candlestick</h3>
        <p>Pola-pola candlestick memberikan sinyal entry dan exit potensial:</p>
        <ul>
            <li><strong>Doji</strong> - Sinyal keraguan pasar</li>
            <li><strong>Hammer</strong> - Sinyal reversal bullish</li>
            <li><strong>Shooting Star</strong> - Sinyal reversal bearish</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 2</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Grafik mana yang paling populer di kalangan trader?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Line Chart</label>
                    <label><input type="radio" name="q1" value="b"> b) Candlestick Chart</label>
                    <label><input type="radio" name="q1" value="c"> c) Bar Chart</label>
                    <label><input type="radio" name="q1" value="d"> d) Area Chart</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Apa fungsi utama RSI?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Mengukur volume trading</label>
                    <label><input type="radio" name="q2" value="b"> b) Mengukur momentum dan kondisi overbought/oversold</label>
                    <label><input type="radio" name="q2" value="c"> c) Menghitung rata-rata harga</label>
                    <label><input type="radio" name="q2" value="d"> d) Menganalisis pola candlestick</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Candlestick dengan body panjang dan shadow pendek mengindikasikan apa?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Keraguan pasar</label>
                    <label><input type="radio" name="q3" value="b"> b) Kekuatan tren yang kuat</label>
                    <label><input type="radio" name="q3" value="c"> c) Reversal akan terjadi</label>
                    <label><input type="radio" name="q3" value="d"> d) Volume trading rendah</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz2()">Periksa Jawaban</button>
            <div id="quiz-result-2" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz2() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-2');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
