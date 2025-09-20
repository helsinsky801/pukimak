export const learn7Content = `
<div class="page-content">
    <h2>Lesson 7: Cryptocurrency Trading</h2>
    <p>Pelajari dunia cryptocurrency, blockchain, dan strategi trading crypto yang menguntungkan.</p>

    <div class="lesson-content">
        <h3>Apa itu Cryptocurrency?</h3>
        <p>Cryptocurrency adalah mata uang digital yang menggunakan teknologi blockchain untuk keamanan dan transparansi transaksi.</p>

        <h3>Cryptocurrency Populer</h3>
        <ul>
            <li><strong>Bitcoin (BTC)</strong> - Cryptocurrency pertama dan terbesar</li>
            <li><strong>Ethereum (ETH)</strong> - Platform smart contract terkemuka</li>
            <li><strong>Binance Coin (BNB)</strong> - Token utilitas exchange Binance</li>
            <li><strong>Cardano (ADA)</strong> - Platform blockchain proof-of-stake</li>
        </ul>

        <h3>Exchange Cryptocurrency</h3>
        <div class="terms-grid">
            <div class="term-card">
                <h4>Centralized Exchange</h4>
                <p>Exchange terpusat seperti Binance, Coinbase dengan likuiditas tinggi</p>
            </div>
            <div class="term-card">
                <h4>Decentralized Exchange</h4>
                <p>Exchange terdesentralisasi seperti Uniswap, PancakeSwap</p>
            </div>
            <div class="term-card">
                <h4>Wallet</h4>
                <p>Tempat menyimpan cryptocurrency (hardware, software, paper wallet)</p>
            </div>
        </div>

        <h3>Volatilitas Crypto</h3>
        <p>Cryptocurrency dikenal dengan volatilitas tinggi:</p>
        <ul>
            <li><strong>Market Hours</strong> - Trading 24/7 tanpa hari libur</li>
            <li><strong>News Impact</strong> - Sangat sensitif terhadap berita dan sentimen</li>
            <li><strong>Liquidity</strong> - Likuiditas bervariasi antar coin</li>
        </ul>

        <h3>Strategi Trading Crypto</h3>
        <p>Tips trading cryptocurrency:</p>
        <ul>
            <li><strong>Dollar Cost Averaging</strong> - Investasi rutin tanpa timing market</li>
            <li><strong>HODL</strong> - Hold on for dear life (investasi jangka panjang)</li>
            <li><strong>Swing Trading</strong> - Manfaatkan pergerakan harga dalam hari/minggu</li>
        </ul>
    </div>

    <div class="quiz-section">
        <h3>Quiz Lesson 7</h3>
        <div class="quiz-container">
            <div class="quiz-question">
                <p><strong>1.</strong> Apa yang dimaksud dengan HODL dalam trading crypto?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q1" value="a"> a) Hold On for Dear Life</label>
                    <label><input type="radio" name="q1" value="b"> b) High On Daily Liquidity</label>
                    <label><input type="radio" name="q1" value="c"> c) Hold Only Digital Ledger</label>
                    <label><input type="radio" name="q1" value="d"> d) High Order Daily Limit</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>2.</strong> Cryptocurrency pertama di dunia adalah?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q2" value="a"> a) Ethereum</label>
                    <label><input type="radio" name="q2" value="b"> b) Bitcoin</label>
                    <label><input type="radio" name="q2" value="c"> c) Litecoin</label>
                    <label><input type="radio" name="q2" value="d"> d) Ripple</label>
                </div>
            </div>

            <div class="quiz-question">
                <p><strong>3.</strong> Berapa jam pasar cryptocurrency buka dalam seminggu?</p>
                <div class="quiz-options">
                    <label><input type="radio" name="q3" value="a"> a) 24 jam, 5 hari</label>
                    <label><input type="radio" name="q3" value="b"> b) 24 jam, 7 hari</label>
                    <label><input type="radio" name="q3" value="c"> c) 12 jam, 7 hari</label>
                    <label><input type="radio" name="q3" value="d"> d) 8 jam, 5 hari</label>
                </div>
            </div>

            <button class="btn" onclick="checkQuiz7()">Periksa Jawaban</button>
            <div id="quiz-result-7" class="quiz-result"></div>
        </div>
    </div>
</div>

<script>
function checkQuiz7() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'a') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    const result = document.getElementById('quiz-result-7');
    result.innerHTML = \`Skor Anda: \${score}/\${total} <br>
        \${score >= 2 ? 'Selamat! Anda lulus lesson ini.' : 'Coba lagi untuk memahami materi dengan lebih baik.'}\`;
}
</script>
`;
