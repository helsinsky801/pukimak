export const learn9Content = `
<div class="page-content">
    <h2>Lesson 9: Psikologi Trading</h2>
    <p>Pelajari aspek psikologi dalam trading yang sering menjadi penyebab kegagalan trader pemula.</p>

    <div class="lesson-content">
        <h3>Emosi dalam Trading</h3>
        <p>Emosi memainkan peran penting dalam pengambilan keputusan trading. Pelajari cara mengendalikannya.</p>

        <h3>Fear and Greed</h3>
        <ul>
            <li><strong>Fear</strong> - Takut kehilangan kesempatan atau takut rugi</li>
            <li><strong>Greed</strong> - Ingin mendapatkan lebih banyak keuntungan</li>
            <li><strong>Hope</strong> - Berharap pasar berbalik arah sesuai harapan</li>
            <li><strong>Regret</strong> - Menyesal karena tidak entry atau exit pada waktu yang tepat</li>
        </ul>

        <h3>Trading Discipline</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Trading Plan</h4>
                <p>Rencana trading yang detail dan konsisten</p>
            </div>
            <div class="term-card">
                <h4>Risk Management</h4>
                <p>Pengelolaan risiko yang ketat dan disiplin</p>
            </div>
            <div class="term-card">
                <h4>Trading Journal</h4>
                <p>Catatan trading untuk evaluasi dan perbaikan</p>
            </div>
        </div>

        <h3>Common Trading Mistakes</h3>
        <p>Kesalahan umum yang dilakukan trader pemula:</p>
        <ul>
            <li><strong>Overtrading</strong> - Trading terlalu sering tanpa analisis yang baik</li>
            <li><strong>Revenge Trading</strong> - Trading untuk balas dendam setelah rugi</li>
            <li><strong>FOMO (Fear Of Missing Out)</strong> - Takut ketinggalan peluang</li>
        </ul>

        <h3>Mindset Sukses Trading</h3>
        <p>Untuk menjadi trader yang sukses, Anda perlu:</p>
        <ul>
            <li><strong>Patience</strong> - Menunggu setup yang tepat</li>
            <li><strong>Objectivity</strong> - Mengambil keputusan berdasarkan analisis, bukan emosi</li>
            <li><strong>Continuous Learning</strong> - Selalu belajar dan beradaptasi</li>
        </ul>

        <h3>Stress Management</h3>
        <p>Cara mengelola stress dalam trading:</p>
        <ul>
            <li><strong>Take Breaks</strong> - Istirahat saat mengalami kerugian beruntun</li>
            <li><strong>Physical Exercise</strong> - Olahraga untuk mengurangi stress</li>
            <li><strong>Support System</strong> - Komunitas trader untuk sharing pengalaman</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 9</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Apa yang dimaksud dengan FOMO dalam trading?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Fear Of Market Open</label>
                    <label><input type="radio" name="q1" value="b"> b) Fear Of Missing Out</label>
                    <label><input type="radio" name="q1" value="c"> c) Fear Of Market Out</label>
                    <label><input type="radio" name="q1" value="d"> d) Fear Of Money Out</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Apa yang dimaksud dengan Revenge Trading?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Trading untuk membalas kerugian sebelumnya</label>
                    <label><input type="radio" name="q2" value="b"> b) Trading untuk membalas kerugian orang lain</label>
                    <label><input type="radio" name="q2" value="c"> c) Trading untuk membalas kerugian broker</label>
                    <label><input type="radio" name="q2" value="d"> d) Trading untuk membalas kerugian market</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Alat apa yang penting untuk evaluasi trading?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) Trading Platform</label>
                    <label><input type="radio" name="q3" value="b"> b) Trading Journal</label>
                    <label><input type="radio" name="q3" value="c"> c) Economic Calendar</label>
                    <label><input type="radio" name="q3" value="d"> d) News Feed</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz9()">Periksa Jawaban</button>
            <div id="quiz-result-9" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz9() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'a') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-9');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
