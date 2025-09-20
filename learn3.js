export const learn3Content = `
<div class="page-content">
    <h2>Lesson 3: Manajemen Risiko</h2>
    <p>Manajemen risiko adalah kunci kesuksesan dalam trading. Pelajari cara melindungi modal Anda.</p>

    <div class="lesson-content">
        <h3>Aturan 1% Rule</h3>
        <p>Jangan pernah merisikokan lebih dari 1% modal Anda dalam satu trade. Ini adalah aturan emas dalam trading.</p>

        <h3>Stop Loss dan Take Profit</h3>
        <ul>
            <li><strong>Stop Loss</strong> - Batas kerugian maksimal yang dapat diterima</li>
            <li><strong>Take Profit</strong> - Target keuntungan yang diinginkan</li>
            <li><strong>Risk-Reward Ratio</strong> - Perbandingan antara risiko dan potensi keuntungan</li>
        </ul>

        <h3>Jenis Manajemen Risiko</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Position Sizing</h4>
                <p>Menentukan ukuran posisi berdasarkan toleransi risiko</p>
            </div>
            <div class="term-card">
                <h4>Diversifikasi</h4>
                <p>Membagi modal ke berbagai instrumen trading</p>
            </div>
            <div class="term-card">
                <h4>Hedging</h4>
                <p>Membuka posisi berlawanan untuk melindungi posisi utama</p>
            </div>
        </div>

        <h3>Psikologi Trading</h3>
        <p>Faktor emosi memainkan peran penting dalam keberhasilan trading:</p>
        <ul>
            <li><strong>Fear</strong> - Takut kehilangan kesempatan</li>
            <li><strong>Greed</strong> - Serakah ingin lebih banyak keuntungan</li>
            <li><strong>Hope</strong> - Berharap pasar berbalik arah</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 3</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Berapa persen maksimal modal yang boleh dirisikokan dalam satu trade?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) 5%</label>
                    <label><input type="radio" name="q1" value="b"> b) 1%</label>
                    <label><input type="radio" name="q1" value="c"> c) 10%</label>
                    <label><input type="radio" name="q1" value="d"> d) 2%</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Apa fungsi utama Stop Loss?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Memaksimalkan keuntungan</label>
                    <label><input type="radio" name="q2" value="b"> b) Membatasi kerugian maksimal</label>
                    <label><input type="radio" name="q2" value="c"> c) Menentukan entry point</label>
                    <label><input type="radio" name="q2" value="d"> d) Menganalisis tren pasar</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Risk-Reward Ratio yang ideal adalah?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) 1:1</label>
                    <label><input type="radio" name="q3" value="b"> b) 1:2</label>
                    <label><input type="radio" name="q3" value="c"> c) 1:3</label>
                    <label><input type="radio" name="q3" value="d"> d) 2:1</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz3()">Periksa Jawaban</button>
            <div id="quiz-result-3" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz3() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'c') score++;

    const result = document.getElementById('quiz-result-3');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
