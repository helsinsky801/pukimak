export const learn5Content = `
<div class="page-content">
    <h2>Lesson 5: Strategi Trading</h2>
    <p>Pelajari berbagai strategi trading yang dapat diterapkan dalam berbagai kondisi pasar.</p>

    <div class="lesson-content">
        <h3>Jenis Strategi Trading</h3>
        <ul>
            <li><strong>Scalping</strong> - Trading jangka pendek dengan target profit kecil</li>
            <li><strong>Day Trading</strong> - Membuka dan menutup posisi dalam satu hari</li>
            <li><strong>Swing Trading</strong> - Memanfaatkan pergerakan harga dalam beberapa hari</li>
            <li><strong>Position Trading</strong> - Trading jangka panjang berdasarkan tren besar</li>
        </ul>

        <h3>Indikator Teknikal Populer</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Moving Average</h4>
                <p>Indikator tren yang menghaluskan pergerakan harga</p>
            </div>
            <div class="term-card">
                <h4>RSI (Relative Strength Index)</h4>
                <p>Indikator momentum untuk mengukur kondisi overbought/oversold</p>
            </div>
            <div class="term-card">
                <h4>MACD</h4>
                <p>Moving Average Convergence Divergence untuk sinyal beli/jual</p>
            </div>
            <div class="term-card">
                <h4>Bollinger Bands</h4>
                <p>Indikator volatilitas yang menunjukkan level support/resistance</p>
            </div>
        </div>

        <h3>Mengembangkan Trading Plan</h3>
        <p>Setiap trader yang sukses memiliki trading plan yang jelas:</p>
        <ul>
            <li><strong>Entry Rules</strong> - Kriteria kapan masuk market</li>
            <li><strong>Exit Rules</strong> - Kapan keluar dari posisi</li>
            <li><strong>Risk Management</strong> - Batas risiko per trade</li>
            <li><strong>Money Management</strong> - Pengelolaan ukuran posisi</li>
        </ul>

        <h3>Time Frame Analysis</h3>
        <p>Pemilihan time frame tergantung pada strategi trading:</p>
        <ul>
            <li><strong>M1-M15</strong> - Cocok untuk scalping</li>
            <li><strong>M30-H4</strong> - Cocok untuk day trading</li>
            <li><strong>D1-W1</strong> - Cocok untuk swing trading</li>
            <li><strong>MN</strong> - Cocok untuk position trading</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 5</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Strategi trading yang membuka dan menutup posisi dalam satu hari adalah?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Scalping</label>
                    <label><input type="radio" name="q1" value="b"> b) Day Trading</label>
                    <label><input type="radio" name="q1" value="c"> c) Swing Trading</label>
                    <label><input type="radio" name="q1" value="d"> d) Position Trading</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> RSI digunakan untuk mengukur?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Volume trading</label>
                    <label><input type="radio" name="q2" value="b"> b) Kondisi overbought/oversold</label>
                    <label><input type="radio" name="q2" value="c"> c) Trend pergerakan harga</label>
                    <label><input type="radio" name="q2" value="d"> d) Support dan resistance</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Time frame yang cocok untuk swing trading adalah?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) M1-M15</label>
                    <label><input type="radio" name="q3" value="b"> b) M30-H4</label>
                    <label><input type="radio" name="q3" value="c"> c) D1-W1</label>
                    <label><input type="radio" name="q3" value="d"> d) MN</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz5()">Periksa Jawaban</button>
            <div id="quiz-result-5" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz5() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'c') score++;

    const result = document.getElementById('quiz-result-5');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
