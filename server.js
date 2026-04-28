const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// فایل ذخیره تعداد کل (در همین پوشه)
const TOTAL_FILE = path.join(__dirname, 'total.json');
let globalTotal = 0;

if (fs.existsSync(TOTAL_FILE)) {
    try {
        const data = fs.readFileSync(TOTAL_FILE, 'utf8');
        const json = JSON.parse(data);
        globalTotal = json.total || 0;
    } catch (err) { console.error(err); }
}

function saveTotal() {
    fs.writeFile(TOTAL_FILE, JSON.stringify({ total: globalTotal }), err => {
        if (err) console.error(err);
    });
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API
app.get('/api/total', (req, res) => {
    res.json({ success: true, total: globalTotal });
});

app.post('/api/increment', (req, res) => {
    let amount = parseInt(req.body.amount);
    if (isNaN(amount) || amount <= 0) amount = 1;
    if (amount > 1000) amount = 1000;
    globalTotal += amount;
    saveTotal();
    res.json({ success: true, total: globalTotal });
});

// صفحه اصلی با تمام کدهای HTML/CSS/JS پیشرفته
app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="theme-color" content="#0b3b1f">
    <title>تسبیح صلوات برای ظهور | mostafa-amiri.ir</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }
        body {
            background: linear-gradient(135deg, #0a2f1a 0%, #1e6b3e 100%);
            font-family: system-ui, 'Segoe UI', 'Tahoma', 'Roboto', sans-serif;
            min-height: 100vh;
            padding: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.3s;
        }
        /* تم روشن (اختیاری با کلاس light-mode) */
        body.light-mode {
            background: linear-gradient(135deg, #e6d5b8, #f5e7d3);
        }
        .container {
            max-width: 600px;
            width: 100%;
            margin: auto;
            background: rgba(255, 252, 240, 0.96);
            backdrop-filter: blur(2px);
            border-radius: 72px 72px 48px 48px;
            box-shadow: 0 25px 45px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,200,0.6);
            overflow: hidden;
            padding: 24px 20px 32px;
            transition: all 0.2s ease;
        }
        /* هدر */
        .header h1 {
            font-size: clamp(1.6rem, 7vw, 2.3rem);
            color: #b45f2b;
            text-shadow: 2px 2px 0 #ffd58c;
            text-align: center;
            font-weight: 800;
            letter-spacing: -0.5px;
        }
        .subtitle {
            text-align: center;
            color: #2a722a;
            font-weight: bold;
            font-size: 0.9rem;
            margin-top: 6px;
        }
        /* کارت آمار */
        .stats {
            display: flex;
            gap: 14px;
            margin: 28px 0;
            flex-wrap: wrap;
        }
        .stat-card {
            flex: 1;
            background: #fff7ec;
            border-radius: 48px;
            padding: 16px 5px;
            text-align: center;
            box-shadow: 0 8px 0 #b8894b;
            border: 1px solid #f7e5c8;
            transition: transform 0.1s;
        }
        .stat-card:active { transform: scale(0.97); }
        .stat-label {
            font-size: 0.85rem;
            color: #8b5a34;
            font-weight: bold;
        }
        .stat-number {
            font-size: 2.2rem;
            font-weight: 800;
            color: #1f6e2f;
            direction: ltr;
            word-break: break-word;
        }
        /* تسبیح پیشرفته */
        .tasbih-container {
            background: #e9debd;
            border-radius: 60px;
            padding: 18px 12px;
            margin: 20px 0;
            box-shadow: inset 0 0 0 2px #fffae9, 0 10px 18px rgba(0,0,0,0.1);
        }
        .tasbih-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            padding: 0 12px;
            margin-bottom: 12px;
        }
        .tasbih-title { font-weight: bold; color: #a16e38; }
        .tasbih-progress { font-size: 0.75rem; background: #ddceaa; padding: 4px 12px; border-radius: 40px; color: #4b351c; }
        .beads {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
            margin: 15px 0;
            transition: all 0.2s;
        }
        .bead {
            width: 40px;
            height: 40px;
            background: radial-gradient(circle at 30% 30%, #f7bc6b, #cd7a32);
            border-radius: 50%;
            box-shadow: 0 4px 6px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,240,150,0.8);
            transition: all 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1);
            cursor: pointer;
        }
        .bead.moved {
            background: radial-gradient(circle at 30% 30%, #7eb073, #317443);
            transform: scale(0.85);
            filter: drop-shadow(0 0 2px gold);
            opacity: 0.9;
        }
        /* دکمه اصلی با موج */
        .btn-primary {
            background: linear-gradient(145deg, #e0a347, #c47d2c);
            border: none;
            width: 100%;
            padding: 18px 10px;
            font-size: 1.8rem;
            font-weight: bold;
            color: white;
            border-radius: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            cursor: pointer;
            transition: 0.08s linear;
            box-shadow: 0 8px 0 0 #7a451a;
            margin: 16px 0 12px;
            position: relative;
            overflow: hidden;
        }
        .btn-primary:active {
            transform: translateY(4px);
            box-shadow: 0 4px 0 0 #7a451a;
        }
        /* افکت موج (ripple) */
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255,255,200,0.7);
            transform: scale(0);
            animation: rippleAnim 0.5s linear;
            pointer-events: none;
        }
        @keyframes rippleAnim {
            to { transform: scale(4); opacity: 0; }
        }
        /* ورودی سفارشی */
        .custom-input {
            background: #ffefda;
            border-radius: 48px;
            padding: 18px;
            margin-top: 12px;
        }
        .custom-input label { font-weight: bold; color: #654321; display: block; margin-bottom: 8px; }
        .input-group {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
        }
        .input-group input {
            flex: 3;
            padding: 14px;
            border-radius: 60px;
            border: 1px solid #cb942e;
            font-size: 1rem;
            text-align: center;
            background: white;
            font-weight: bold;
        }
        .input-group button {
            flex: 1;
            background: #317443;
            border: none;
            color: white;
            border-radius: 60px;
            font-weight: bold;
            padding: 0 15px;
            cursor: pointer;
            transition: 0.05s linear;
        }
        .input-group button:active { background: #1f582f; transform: scale(0.96); }
        .hadith {
            margin-top: 28px;
            background: #f7efdb;
            padding: 14px;
            border-radius: 40px;
            text-align: center;
            font-size: 0.85rem;
            color: #55412a;
            border-right: 6px solid #e2a143;
        }
        footer {
            text-align: center;
            font-size: 0.7rem;
            margin-top: 20px;
            color: #ba8040;
        }
        /* دکمه تغییر تم */
        .theme-toggle {
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: #2c5535;
            border: none;
            border-radius: 50%;
            width: 48px;
            height: 48px;
            font-size: 1.7rem;
            cursor: pointer;
            box-shadow: 0 4px 12px black;
            z-index: 100;
            transition: 0.1s;
        }
        @media (max-width: 520px) {
            .bead { width: 30px; height: 30px; }
            .stat-number { font-size: 1.6rem; }
            .btn-primary { font-size: 1.4rem; padding: 14px; }
            .container { padding: 16px; }
            .theme-toggle { width: 42px; height: 42px; font-size: 1.4rem; bottom: 12px; left: 12px; }
        }
        @media (max-width: 400px) {
            .bead { width: 25px; height: 25px; gap: 6px; }
        }
        /* انیمیشن لرزش تسبیح */
        @keyframes shakeBead {
            0% { transform: translateX(0); }
            25% { transform: translateX(-3px); }
            75% { transform: translateX(3px); }
            100% { transform: translateX(0); }
        }
        .shake {
            animation: shakeBead 0.2s ease-in-out;
        }
    </style>
</head>
<body>
    <button class="theme-toggle" id="themeToggle">🌙</button>
    <div class="container">
        <div class="header">
            <h1>🌸 صلوات برای ظهور 🌸</h1>
            <p class="subtitle">اللهم عجل لولیک الفرج • mostafa-amiri.ir</p>
        </div>
        <div class="stats">
            <div class="stat-card"><div class="stat-label">مجموع همه کاربران</div><div class="stat-number" id="globalCount">۰</div></div>
            <div class="stat-card"><div class="stat-label">صلوات‌های شما</div><div class="stat-number" id="userCount">۰</div></div>
        </div>
        <div class="tasbih-container">
            <div class="tasbih-header">
                <span class="tasbih-title">📿 تسبیح نورانی</span>
                <span class="tasbih-progress" id="progressText">۰ از ۳۳</span>
            </div>
            <div class="beads" id="beadsContainer"></div>
            <div class="tasbih-hint" style="font-size:0.7rem; text-align:center;">هر صلوات = یک دانه 🌱</div>
        </div>
        <button class="btn-primary" id="sendBtn"><span>✨</span> یک صلوات <span>✨</span></button>
        <div class="custom-input">
            <label>🔢 ثبت تعداد با تسبیح دستی:</label>
            <div class="input-group">
                <input type="number" id="customAmount" min="1" max="500" value="1" step="1">
                <button id="customSendBtn">ثبت</button>
            </div>
            <p class="note" style="font-size:0.7rem;">(مثال: ۳۳، ۱۰۰، ۵۰۰)</p>
        </div>
        <div class="hadith">
            💠 امام زمان (عج): «أکثِرُوا الدُّعاءَ بِتَعجیلِ الفَرَجِ فَإنَّ ذلِکَ فَرَجُکُم» 💠<br>
            بسیار دعا کنید برای تعجیل فرج.
        </div>
        <footer>هر صلوات، نوری برای ظهور • mostafa-amiri.ir</footer>
    </div>
    <script>
        // ---------- متغیرها ----------
        let userTotal = localStorage.getItem('salawatUser') ? parseInt(localStorage.getItem('salawatUser')) : 0;
        let globalTotal = 0;
        let movedCount = 0; // تعداد دانه‌های جابه‌جا شده در تسبیح محلی
        let isAnimating = false;
        
        const beadsContainer = document.getElementById('beadsContainer');
        const globalSpan = document.getElementById('globalCount');
        const userSpan = document.getElementById('userCount');
        const progressSpan = document.getElementById('progressText');
        
        // ساخت تسبیح ۳۳ دانه
        function buildBeads() {
            beadsContainer.innerHTML = '';
            for(let i=0; i<33; i++) {
                const bead = document.createElement('div');
                bead.classList.add('bead');
                if(i < movedCount) bead.classList.add('moved');
                beadsContainer.appendChild(bead);
            }
            updateProgress();
        }
        
        function updateProgress() {
            progressSpan.innerText = \`\${movedCount} از ۳۳\`;
        }
        
        function animateBeads(step = 1) {
            for(let i=0; i<step; i++) {
                if(movedCount < 33) {
                    const beads = document.querySelectorAll('.bead');
                    if(beads[movedCount]) {
                        beads[movedCount].classList.add('moved');
                        // افکت لرزش
                        beads[movedCount].classList.add('shake');
                        setTimeout(() => beads[movedCount].classList.remove('shake'), 200);
                    }
                    movedCount++;
                }
            }
            // اگر کامل شد، ریست با انیمیشن
            if(movedCount >= 33) {
                setTimeout(() => {
                    const allBeads = document.querySelectorAll('.bead');
                    allBeads.forEach(b => b.classList.remove('moved'));
                    movedCount = 0;
                    updateProgress();
                    // نمایش پیام کوتاه
                    const hint = document.querySelector('.tasbih-hint');
                    hint.style.transition = '0.2s';
                    hint.style.opacity = '0.5';
                    setTimeout(() => hint.style.opacity = '1', 300);
                }, 300);
            }
            updateProgress();
        }
        
        // دریافت آمار سرور
        async function fetchGlobalTotal() {
            try {
                const res = await fetch('/api/total');
                const data = await res.json();
                if(data.success) {
                    globalTotal = data.total;
                    globalSpan.innerText = globalTotal.toLocaleString('fa-IR');
                }
            } catch(e) { console.warn(e); }
        }
        
        // افزایش صلوات (اصلی)
        let lastRequestTime = 0;
        async function addSalawat(amount) {
            if(isAnimating) return;
            if(!amount || amount <= 0) amount = 1;
            if(amount > 500) amount = 500;
            
            // محافظت در برابر اسپم سریع (debounce ساده)
            const now = Date.now();
            if(now - lastRequestTime < 300 && amount === 1) return;
            lastRequestTime = now;
            isAnimating = true;
            
            // 1. افزایش در سرور
            try {
                const res = await fetch('/api/increment', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ amount: amount })
                });
                const data = await res.json();
                if(data.success) {
                    globalTotal = data.total;
                    globalSpan.innerText = globalTotal.toLocaleString('fa-IR');
                } else throw new Error('server error');
            } catch(e) {
                console.error(e);
                alert('خطا در ارتباط با سرور. بعداً تلاش کنید.');
                isAnimating = false;
                return;
            }
            
            // 2. افزایش محلی کاربر
            userTotal += amount;
            localStorage.setItem('salawatUser', userTotal);
            userSpan.innerText = userTotal.toLocaleString('fa-IR');
            
            // 3. انیمیشن تسبیح (حداکثر ۳۳ دانه در هر کلیک)
            let steps = Math.min(amount, 33);
            animateBeads(steps);
            
            // 4. افکت موج روی دکمه (اگر دکمه یک صلوات زده شد)
            const btn = document.getElementById('sendBtn');
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            btn.style.position = 'relative';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            ripple.style.width = '10px';
            ripple.style.height = '10px';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 500);
            
            setTimeout(() => { isAnimating = false; }, 200);
        }
        
        // راه‌اندازی اولیه
        buildBeads();
        userSpan.innerText = userTotal.toLocaleString('fa-IR');
        fetchGlobalTotal();
        setInterval(fetchGlobalTotal, 25000);
        
        // رویدادها
        document.getElementById('sendBtn').addEventListener('click', () => addSalawat(1));
        document.getElementById('customSendBtn').addEventListener('click', () => {
            let val = parseInt(document.getElementById('customAmount').value);
            if(isNaN(val) || val <= 0) val = 1;
            if(val > 500) val = 500;
            addSalawat(val);
            document.getElementById('customAmount').value = '';
            setTimeout(() => document.getElementById('customAmount').value = val, 20);
        });
        
        // تم شب/روز با ذخیره در localStorage
        const themeBtn = document.getElementById('themeToggle');
        const savedTheme = localStorage.getItem('salawatTheme');
        if(savedTheme === 'light') {
            document.body.classList.add('light-mode');
            themeBtn.innerText = '🌞';
        } else if(savedTheme === 'dark') {
            document.body.classList.remove('light-mode');
            themeBtn.innerText = '🌙';
        }
        themeBtn.addEventListener('click', () => {
            if(document.body.classList.contains('light-mode')) {
                document.body.classList.remove('light-mode');
                localStorage.setItem('salawatTheme', 'dark');
                themeBtn.innerText = '🌙';
            } else {
                document.body.classList.add('light-mode');
                localStorage.setItem('salawatTheme', 'light');
                themeBtn.innerText = '🌞';
            }
        });
    </script>
</body>
</html>`);
});

app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════════╗
    ║  🕋  تسبیح صلوات برای ظهور  🕋            ║
    ║  ✅ سرور با موفقیت اجرا شد                ║
    ║  🌐 آدرس محلی: http://localhost:${PORT}     ║
    ║  🌍 دامنه پیشنهادی: mostafa-amiri.ir      ║
    ║  📁 ذخیره کل صلوات‌ها در total.json       ║
    ║  ✨ نسخه فوق‌العاده ریسپانسیو و ارتقا یافته ║
    ╚═══════════════════════════════════════════╝
    `);
});
