export const learn1Content = `
<div class="page-content">
    <h2>Lesson 1: Pengenalan Trading Forex</h2>
    <p>Trading Forex adalah kegiatan memperdagangkan mata uang asing di pasar keuangan global. Mari pelajari dasar-dasarnya.</p>

    <div class="lesson-content">
        <h3>Apa itu Forex?</h3>
        <p>Forex (Foreign Exchange) adalah pasar terbesar di dunia dengan volume perdagangan harian mencapai triliunan dolar. Pasar ini buka 24 jam sehari, 5 hari seminggu.</p>

        <h3>Pasangan Mata Uang Utama</h3>
        <ul>
            <li><strong>EUR/USD</strong> - Euro vs US Dollar</li>
            <li><strong>GBP/USD</strong> - British Pound vs US Dollar</li>
            <li><strong>USD/JPY</strong> - US Dollar vs Japanese Yen</li>
            <li><strong>USD/CHF</strong> - US Dollar vs Swiss Franc</li>
        </ul>

        <h3>Terminologi Dasar</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Pip</h4>
                <p>Percentage in Point - unit pengukuran perubahan harga terkecil</p>
            </div>
            <div class="term-card">
                <h4>Lot</h4>
                <p>Unit standar untuk volume trading (1 lot = 100,000 unit mata uang)</p>
            </div>
            <div class="term-card">
                <h4>Leverage</h4>
                <p>Rasio pinjaman yang diberikan broker untuk memperbesar modal trading</p>
            </div>
        </div>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 1</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Apa yang dimaksud dengan Forex?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Pasar saham lokal</label>
                    <label><input type="radio" name="q1" value="b"> b) Pasar pertukaran mata uang asing</label>
                    <label><input type="radio" name="q1" value="c"> c) Pasar komoditas</label>
                    <label><input type="radio" name="q1" value="d"> d) Pasar obligasi</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Berapa jam pasar Forex buka dalam seminggu?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) 24 jam, 7 hari</label>
                    <label><input type="radio" name="q2" value="b"> b) 24 jam, 5 hari</label>
                    <label><input type="radio" name="q2" value="c"> c) 12 jam, 5 hari</label>
                    <label><input type="radio" name="q2" value="d"> d) 8 jam, 5 hari</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Apa yang dimaksud dengan PIP dalam trading Forex?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Profit In Point</label>
                    <label><input type="radio" name="q3" value="b"> b) Percentage in Point</label>
                    <label><input type="radio" name="q3" value="c"> c) Price Interest Point</label>
                    <label><input type="radio" name="q3" value="d"> d) Point Investment Price</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz1()">Periksa Jawaban</button>
            <div id="quiz-result-1" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz1() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-1');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
