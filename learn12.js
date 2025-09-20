export const learn12Content = `
<div class="page-content">
    <h2>Lesson 12: Membangun Trading Plan</h2>
    <p>Pelajari cara membuat trading plan yang komprehensif untuk mencapai konsistensi dalam trading.</p>

    <div class="lesson-content">
        <h3>Komponen Trading Plan</h3>
        <p>Trading plan yang baik harus mencakup semua aspek trading:</p>
        <ul>
            <li><strong>Trading Goals</strong> - Target jangka pendek dan panjang</li>
            <li><strong>Risk Management</strong> - Aturan pengelolaan risiko</li>
            <li><strong>Trading Strategy</strong> - Metode entry dan exit</li>
            <li><strong>Money Management</strong> - Pengelolaan modal</li>
        </ul>

        <h3>Setting Trading Goals</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Realistic Goals</h4>
                <p>Target yang dapat dicapai berdasarkan kemampuan</p>
            </div>
            <div class="term-card">
                <h4>Time Frame</h4>
                <p>Jangka waktu pencapaian target</p>
            </div>
            <div class="term-card">
                <h4>Measurement</h4>
                <p>Cara mengukur pencapaian target</p>
            </div>
        </div>

        <h3>Risk Management Rules</h3>
        <p>Aturan pengelolaan risiko yang harus dipatuhi:</p>
        <ul>
            <li><strong>1% Rule</strong> - Maksimal 1% modal per trade</li>
            <li><strong>Daily Loss Limit</strong> - Batas kerugian harian</li>
            <li><strong>Maximum Drawdown</strong> - Batas penurunan ekuitas</li>
        </ul>

        <h3>Entry dan Exit Strategy</h3>
        <p>Kriteria entry dan exit yang jelas:</p>
        <ul>
            <li><strong>Entry Criteria</strong> - Kondisi yang harus terpenuhi untuk entry</li>
            <li><strong>Stop Loss</strong> - Level stop loss untuk setiap trade</li>
            <li><strong>Take Profit</strong> - Target keuntungan</li>
            <li><strong>Trailing Stop</strong> - Stop loss yang mengikuti pergerakan harga</li>
        </ul>

        <h3>Trading Journal</h3>
        <p>Pentingnya mencatat setiap trade:</p>
        <ul>
            <li><strong>Entry Reason</strong> - Alasan masuk trade</li>
            <li><strong>Exit Reason</strong> - Alasan keluar trade</li>
            <li><strong>Emotions</strong> - Kondisi emosi saat trading</li>
            <li><strong>Lessons Learned</strong> - Pelajaran dari setiap trade</li>
        </ul>

        <h3>Review dan Adjustment</h3>
        <p>Evaluasi dan penyesuaian trading plan:</p>
        <ul>
            <li><strong>Weekly Review</strong> - Evaluasi mingguan</li>
            <li><strong>Monthly Review</strong> - Evaluasi bulanan</li>
            <li><strong>Performance Analysis</strong> - Analisis kinerja</li>
            <li><strong>Plan Adjustment</strong> - Penyesuaian strategi</li>
        </ul>

        <h3>Trading Schedule</h3>
        <p>Jadwal trading yang konsisten:</p>
        <ul>
            <li><strong>Market Hours</strong> - Jam trading yang optimal</li>
            <li><strong>Preparation Time</strong> - Waktu persiapan sebelum trading</li>
            <li><strong>Review Time</strong> - Waktu evaluasi setelah trading</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 12</h3>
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
                <p><strong>2.</strong> Apa yang harus dicatat dalam trading journal?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Hanya keuntungan</label>
                    <label><input type="radio" name="q2" value="b"> b) Entry reason, exit reason, dan lessons learned</label>
                    <label><input type="radio" name="q2" value="c"> c) Hanya kerugian</label>
                    <label><input type="radio" name="q2" value="d"> d) Hanya strategi yang digunakan</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Seberapa sering sebaiknya melakukan review trading plan?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Setiap hari</label>
                    <label><input type="radio" name="q3" value="b"> b) Mingguan dan bulanan</label>
                    <label><input type="radio" name="q3" value="c"> c) Setiap tahun</label>
                    <label><input type="radio" name="q3" value="d"> d) Tidak perlu review</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz12()">Periksa Jawaban</button>
            <div id="quiz-result-12" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz12() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-12');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini dan telah menyelesaikan semua 12 lesson!' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
