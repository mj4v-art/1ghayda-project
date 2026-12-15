var L = [
    {
        t: "Your Dream Job", c: "#a855f7", b: "Dreamer",
        text:`My dream job is to become a game programmer. I am passionate about this career because I love realistic video games,
        especially Red Dead Redemption 2. I am always amazed by its stunning graphics and fine details, such as the clouds, trees,
        and storms, and these details make me wonder how developers create such realistic worlds. I want to try building them myself. 
        I am currently studying programming and computer science. In middle school, I created a simple Pac-Man game using Scratch,
        and now I know C++, along with some knowledge of Java, C#, and Python. To succeed in this job, I need experience in 
        software engineering, strong programming skills, problem-solving ability, attention to detail, and good communication.
        As a game programmer, I expect to write code for game mechanics, fix bugs, test new features, and collaborate with
        designers and artists. I am also interested in working as a programmer for a realistic roleplay server such as 
        Mystery Town, a FiveM server (a custom multiplayer server) based on GTA, where I can help create an immersive
        daily-life experience for players. After graduation, I am thinking about continuing my studies in computer engineering 
        because I enjoy taking things apart, building them, and fixing them. I also plan to learn software engineering 
        on my own at home, build a portfolio of projects, and apply for internships at game studios.`,
        cards: [
            ["🎮", "Passion", "Realistic worlds like Red Dead Redemption 2 inspire me to build my own."],
            ["💻", "Skills", "C++, plus some Java, C# and Python. My first game was Pac-Man in Scratch."],
            ["🎯", "Goal", "Computer engineering, a project portfolio, and internships at game studios."]
        ]
    },
    {
        t: "Essential Business Skills", c: "#ec4899", b: "Problem Solver", extra: "Communicator",
        text:`Employees need several essential skills to succeed in the workplace, and I believe problem-solving is one of
        the most important. Every job involves challenges, and employees who can analyze a problem and find a practical 
        solution save time and money for their company. Communication is also vital because clear messages prevent 
        misunderstandings and build trust with colleagues and clients. For example, when I send a clear update to my team,
        everyone knows their tasks. Teamwork is another key skill, since most companies depend on groups of people sharing 
        ideas and responsibilities. Personally, I prefer working independently because I feel I perform better and stay more focused. 
        In group projects, I often take responsibility for checking everyone’s work because I care about quality and the 
        final outcome is shared. This experience taught me that I need to improve my teamwork by trusting others 
        and dividing tasks clearly. Time management is equally important because employees must prioritize tasks and meet deadlines.
        For example, I use a calendar and a to-do list to finish my assignments before the due date. In addition, 
        handling pressure is important, and I am confident that I can work under pressure as long as the final result is
        excellent and something I am proud of.`,
        cards: [
            ["🧠", "Problem-solving", "My strongest skill: I analyze the problem, then find a practical solution."],
            ["💬", "Communication", "Clear messages prevent misunderstandings and build trust with colleagues and clients."],
            ["⏰", "Time management", "I prioritize tasks and meet deadlines using a to-do list."]
        ]
    },
    {
        t: "Technology in the Workplace", c: "#06b6d4", b: "Tech Thinker",
        text:`Modern technology has greatly changed the workplace. Its main advantages are saving time, reducing costs,
        and improving accuracy. Tools such as email, Microsoft Teams, and cloud storage like Google Drive help employees 
        communicate and share files easily, even from different locations. Artificial intelligence tools such as ChatGPT 
        and Gemini have also made many tasks easier, such as writing emails, summarizing reports, and helping with programming.
        However, technology has disadvantages. Relying too much on AI can limit creativity because people may stop thinking 
        for themselves and depend on it immediately. For example, a junior programmer at a game studio who copies every solution
        from ChatGPT without understanding it may fail to fix the problem when a new bug appears. In my opinion, technology
        should support employees rather than replace their thinking. Other disadvantages include distractions 
        and cybersecurity risks. Businesses can use technology wisely by training employees, protecting company data,
        and encouraging workers to use digital tools as helpers, not as substitutes for creativity. For example, 
        a team can upload a project file to Google Drive and share its link in Microsoft Teams, 
        so every member can open and update the same version from any location without sending outdated copies. 
        In this way, technology can improve both productivity and communication.`,
        cards: [
            ["⚡", "Tools", "Email, Microsoft Teams and Google Drive make teamwork faster."],
            ["🤖", "AI", "Tools like ChatGPT and Gemini make tasks easier, but too much reliance can limit creativity."],
            ["⚖️", "Balance", "Technology should support our thinking, not replace it."]
        ]
    }
];

var done = [false, false, false]; // أي مرحلة خلصتيها
var cur = 0;                      // المرحلة الحالية (0 و1 و2)
var xp = 0;                       // النقاط

function $(id) { return document.getElementById(id); }

// تعرض شاشة وتخفي الباقي
function show(id, label) {
    document.querySelectorAll('.scr').forEach(function (s) {
        s.classList.toggle('on', s.id === id);
    });
    $('where').textContent = label;
    $('dock').style.display = (id === 's-lvl') ? 'flex' : 'none';
    window.scrollTo(0, 0);
}

// إشعار صغير
function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('on');
    setTimeout(function () { t.classList.remove('on'); }, 1800);
}

// تحدّث النقاط وشريط التقدم بحركة عد
function setXp(v) {
    var from = xp;
    xp = v;
    $('fill').style.width = (v / 15 * 100) + '%';
    if (from === v) { $('xp').textContent = v + ' / 15 XP'; return; }
    var s = from, step = v > from ? 1 : -1;
    var timer = setInterval(function () {
        s += step;
        $('xp').textContent = s + ' / 15 XP';
        if (s === v) clearInterval(timer);
    }, 60);
}

// ترسم خريطة المراحل
function showMap() {
    var html = '';
    L.forEach(function (l, i) {
        var locked = i > 0 && !done[i - 1];
        var icon = locked ? '🔒' : (done[i] ? '✓' : i + 1);
        var sub = done[i] ? 'Completed · ' + (l.extra ? 'badges: ' + l.b + ' + ' + l.extra : 'badge: ' + l.b) : (locked ? 'Locked' : '5 marks · tap to play');
        html += '<button class="node ' + (locked ? 'locked ' : '') + (done[i] ? 'done' : '') + '" style="--a:' + l.c + '" data-i="' + i + '">' +
                '<span class="num px">' + icon + '</span>' +
                '<span><b>' + l.t + '</b><small>' + sub + '</small></span></button>';
    });
    $('map').innerHTML = html;

    document.querySelectorAll('.node').forEach(function (n) {
        n.onclick = function () {
            var i = Number(n.dataset.i);
            if (i > 0 && !done[i - 1]) toast('Finish the previous level first');
            else openLevel(i);
        };
    });
    show('s-map', 'WORLD MAP');
}

// تفتح مرحلة
function openLevel(i) {
    cur = i;
    var l = L[i], cardsHtml = '';

    l.cards.forEach(function (k) {
        cardsHtml += '<button class="fc"><span class="in">' +
            '<span class="face front"><span>' + k[0] + '</span>' + k[1] + '</span>' +
            '<span class="face back">' + k[2] + '</span></span></button>';
    });

    var statsHtml = (i === 1) ?
        '<div class="stats-box">' +
        '<h3 class="px">SKILL STATS</h3>' +
        '<div class="stat-item"><div class="stat-top"><span>Problem-solving</span><span class="stat-pct">90%</span></div><div class="stat-bar"><i style="width:90%"></i></div></div>' +
        '<div class="stat-item"><div class="stat-top"><span>Communication</span><span class="stat-pct">80%</span></div><div class="stat-bar"><i style="width:80%"></i></div></div>' +
        '<div class="stat-item"><div class="stat-top"><span>Time management</span><span class="stat-pct">85%</span></div><div class="stat-bar"><i style="width:85%"></i></div></div>' +
        '<div class="stat-item"><div class="stat-top"><span>Attention to detail</span><span class="stat-pct">94%</span></div><div class="stat-bar"><i style="width:94%"></i></div></div>' +
        '<div class="stat-item"><div class="stat-top"><span>Working under pressure</span><span class="stat-pct">84%</span></div><div class="stat-bar"><i style="width:84%"></i></div></div>' +
        '<div class="stat-item"><div class="stat-top"><span>Teamwork (leveling up!)</span><span class="stat-pct">55%</span></div><div class="stat-bar"><i style="width:55%"></i></div></div>' +
        '</div>' : '';

    $('s-lvl').innerHTML =
        '<div class="card" style="--a:' + l.c + '">' +
        '<p class="lv px">LEVEL ' + (i + 1) + ' · 5 MARKS</p>' +
        '<h2>' + l.t + '</h2>' +
        '<h3 class="px" style="margin-top:6px">KEY POINTS · TAP TO FLIP</h3>' +
        '<div class="cards">' + cardsHtml + '</div>' +
        '<h3 class="px">THE FULL ANSWER</h3>' +
        '<p class="txt">' + l.text + '</p>' +
        statsHtml + '</div>';

    // الكرت ينقلب بالضغط وينقلب رجوع
    document.querySelectorAll('.fc').forEach(function (b) {
        b.onclick = function () { b.classList.toggle('flip'); };
    });

    updateDock();
    show('s-lvl', 'LEVEL ' + (i + 1));
}

// تحدّث الشريط السفلي: نص الزر والنقاط الثلاث
function updateDock() {
    $('fin').textContent = (cur === 2) ? 'Finish ✓' : 'Next level →';
    $('dots').innerHTML = L.map(function (l, i) {
        return '<i style="background:' + (i === cur ? l.c : 'var(--line)') + '"></i>';
    }).join('');
}

// زر Next: يعطيك النقاط (مرة وحدة بس) وينقلك
function finish() {
    if (!done[cur]) {
        done[cur] = true;
        setXp(xp + 5);
        toast('+5 XP · ' + (L[cur].extra ? 'Badges: ' + L[cur].b + ' + ' + L[cur].extra : 'Badge: ' + L[cur].b));
        confetti(60);
    }
    if (cur < 2) openLevel(cur + 1);
    else setTimeout(end, 700);
}

// شاشة النهاية
function end() {
    var html = '', n = 0;
    function chip(text, color) {
        html += '<span class="chip" style="background:' + color + ';animation-delay:' + (n * 0.2) + 's">' + text + '</span>';
        n++;
    }
    L.forEach(function (l) {
        chip(l.b, l.c);
        if (l.extra) chip(l.extra, '#fb923c');   // الوسام الإضافي للمرحلة
    });
    $('badges').innerHTML = html;
    show('s-end', 'COMPLETE');
    confetti(180);
}

// ربط الأزرار
$('go').onclick = showMap;
$('tomap').onclick = showMap;
$('fin').onclick = finish;
$('mp').onclick = showMap;
$('bk').onclick = function () { if (cur > 0) openLevel(cur - 1); else showMap(); };
$('again').onclick = function () {
    done = [false, false, false];
    setXp(0);
    show('s-start', 'START');
};

// زر الثيم: يبدل بين الفاتح والداكن
$('theme').onclick = function () {
    var r = document.documentElement;
    var isDark = getComputedStyle(r).colorScheme === 'dark';
    r.setAttribute('data-theme', isDark ? 'light' : 'dark');
};

// المفرقعات
var cv = $('cv'), cx = cv.getContext('2d'), ps = [];

function confetti(n) {
    cv.width = innerWidth;
    cv.height = innerHeight;
    for (var i = 0; i < n; i++) {
        ps.push({
            x: innerWidth / 2, y: innerHeight / 2,
            vx: (Math.random() - 0.5) * 14,
            vy: Math.random() * -14 - 3,
            s: 5 + Math.random() * 6,
            c: ['#a855f7', '#ec4899', '#06b6d4', '#fb923c', '#84cc16'][i % 5],
            l: 90 // عمر القطعة بالإطارات
        });
    }
    if (ps.length === n) tick();
}

function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    ps = ps.filter(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.l--;
        cx.fillStyle = p.c;
        cx.fillRect(p.x, p.y, p.s, p.s);
        return p.l > 0;
    });
    if (ps.length) requestAnimationFrame(tick);
    else cx.clearRect(0, 0, cv.width, cv.height); // آخر مسح: المفرقعات تختفي
}

// ===================== الأصوات =====================
// الصقي هذا الكود في آخر ملف script.js (بعد دالة tick) بدون ما تغيرين شي ثاني.

var ac = null;       // محرك الصوت (يشتغل بعد أول ضغطة)
var muted = false;   // هل الصوت مكتوم؟

function audio() {
    try {
        if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
    } catch (e) { ac = null; }
    return ac;
}

// تصنع نغمة وحدة: التردد، المدة، نوع الموجة، التأخير
function tone(freq, dur, type, delay) {
    if (muted) return;
    var a = audio();
    if (!a) return;
    var t = a.currentTime + (delay || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'square';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(a.destination);
    o.start(t);
    o.stop(t + dur);
}

// مجموعة الأصوات
var sfx = {
    tap:  function () { tone(440, 0.06); },
    flip: function () { tone(520, 0.08); tone(780, 0.08, 'square', 0.07); },
    lock: function () { tone(180, 0.25, 'sawtooth'); },
    level: function () {
        tone(660, 0.1);
        tone(880, 0.1, 'square', 0.1);
        tone(1100, 0.18, 'square', 0.2);
    },
    win: function () {
        [523, 659, 784, 1047, 1319].forEach(function (f, i) {
            tone(f, 0.18, 'square', i * 0.12);
        });
    }
};

// نسمع كل الضغطات من مكان واحد، فما نحتاج نعدل الدوال القديمة
document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;

    if (el.closest('#mute')) return;                 // زر الكتم له كودة الخاص

    if (el.closest('.fc')) { sfx.flip(); return; }   // قلب الكرت

    var node = el.closest('.node');                  // مراحل الخريطة
    if (node) {
        if (node.classList.contains('locked')) sfx.lock();
        else sfx.tap();
        return;
    }

    if (el.closest('#fin')) {                        // زر Next level / Finish
        if (!done[cur]) sfx.level(); else sfx.tap();
        if (cur === 2) setTimeout(sfx.win, 700);     // صوت الفوز مع شاشة النهاية
        return;
    }

    if (el.closest('.btn, #bk, #mp, #theme')) sfx.tap();  // باقي الأزرار
}, true);

// زر الكتم: يظهر بجانب زر الثيم
var th = $('theme');
var box = document.createElement('span');
box.style.cssText = 'display:flex;gap:6px;align-items:center';
th.parentNode.insertBefore(box, th);

var mb = document.createElement('button');
mb.id = 'mute';
mb.className = 'tbtn';
mb.textContent = '🔊';
mb.setAttribute('aria-label', 'Sound on/off');
mb.onclick = function () {
    muted = !muted;
    mb.textContent = muted ? '🔇' : '🔊';
    if (!muted) sfx.tap();
};

box.appendChild(mb);
box.appendChild(th);
