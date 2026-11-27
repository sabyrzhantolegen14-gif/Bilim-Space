"use strict";

/* =====================================
   1. СҰРАҚТАР БАЗАСЫ — 30 СҰРАҚ (өзгертілмеген)
===================================== */

const quizData = {

    labor: {
        title: "⚒ Еңбек туралы",
        questions: [
            { question: "Еңбек дегеніміз не?", answers: ["Адамның мақсатты қызметі", "Демалыс уақыты", "Ойын-сауық түрі", "Бос уақытты өткізу"], correct: 0 },
            { question: "Еңбек қауіпсіздігінің негізгі мақсаты қандай?", answers: ["Жұмыс уақытын көбейту", "Адамның өмірі мен денсаулығын қорғау", "Жұмыс көлемін арттыру", "Демалыс уақытын қысқарту"], correct: 1 },
            { question: "Еңбек шарты кімдердің арасында жасалады?", answers: ["Екі оқушының арасында", "Достардың арасында", "Қызметкер мен жұмыс берушінің арасында", "Мұғалім мен оқушының арасында"], correct: 2 },
            { question: "Құрылыс алаңында қандай қорғаныс құралы міндетті түрде қажет?", answers: ["Күннен қорғайтын көзілдірік", "Құлаққап", "Спорттық бас киім", "Қорғаныш каскасы"], correct: 3 },
            { question: "Еңбек өнімділігі дегеніміз не?", answers: ["Белгілі бір уақытта орындалған жұмыс көлемі", "Жұмысшылардың демалыс уақыты", "Жұмыс орнының ауданы", "Қызметкерлердің жасы"], correct: 0 },
            { question: "Жұмыс орнында жарақат алған жағдайда не істеу керек?", answers: ["Оқиғаны жасыру", "Жауапты адамға хабарлап, көмек көрсету", "Жұмысты жалғастыру", "Жұмыс орнынан кетіп қалу"], correct: 1 },
            { question: "Жұмыс берушінің негізгі міндеттерінің бірі қандай?", answers: ["Қызметкерге демалыс бермеу", "Жұмыс уақытын өз бетінше ұзарту", "Қауіпсіз еңбек жағдайын қамтамасыз ету", "Қызметкердің пікірін елемеу"], correct: 2 },
            { question: "Еңбек тәртібі нені білдіреді?", answers: ["Жұмыстан ерте кетуді", "Жеке іспен айналысуды", "Жұмысқа кешігуді", "Белгіленген жұмыс ережелерін сақтау"], correct: 3 },
            { question: "Жеке қорғаныс құралдары не үшін қолданылады?", answers: ["Өндірістік қауіптерден қорғау үшін", "Жұмысты безендіру үшін", "Жұмыс уақытын есептеу үшін", "Құралдарды сақтау үшін"], correct: 0 },
            { question: "Жұмыс орнын таза ұстау не үшін маңызды?", answers: ["Жұмыс уақытын қысқарту үшін", "Қауіпсіздік пен жұмыс тиімділігін сақтау үшін", "Жұмысшылар санын көбейту үшін", "Демалыс уақытын ұзарту үшін"], correct: 1 }
        ]
    },

    education: {
        title: "⌘ Білім және интернет",
        questions: [
            { question: "Интернет дегеніміз не?", answers: ["Компьютерлік бағдарлама", "Мәтіндік редактор", "Әлемдік ақпараттық желі", "Операциялық жүйе"], correct: 2 },
            { question: "Ақпаратты интернеттен іздеу үшін не қолданылады?", answers: ["Калькулятор", "Графикалық редактор", "Музыкалық ойнатқыш", "Іздеу жүйесі"], correct: 3 },
            { question: "Қауіпсіз құпиясөз қандай болуы керек?", answers: ["Әртүрлі таңбалар мен сандардан құралған күрделі", "Тек туған күннен тұратын", "Барлық сайтта бірдей", "Тек адамның есімінен тұратын"], correct: 0 },
            { question: "Онлайн білім алудың басты артықшылығы қандай?", answers: ["Интернетсіз жұмыс істеу", "Кез келген жерден білім алу мүмкіндігі", "Сабақ оқымау мүмкіндігі", "Ақпаратқа қол жеткізуді шектеу"], correct: 1 },
            { question: "Фишинг дегеніміз не?", answers: ["Файлдарды сақтау тәсілі", "Компьютерді тазалау әдісі", "Жеке деректерді алдап алу әрекеті", "Онлайн сабақ түрі"], correct: 2 },
            { question: "Бұлттық сақтау қызметі не үшін қажет?", answers: ["Экран жарығын өзгерту үшін", "Компьютерді өшіру үшін", "Интернетті жылдамдату үшін", "Файлдарды интернетте сақтау және бөлісу үшін"], correct: 3 },
            { question: "Браузер дегеніміз не?", answers: ["Веб-сайттарды ашуға арналған бағдарлама", "Компьютердің бөлшегі", "Мәтін теруге арналған құрылғы", "Антивирус түрі"], correct: 0 },
            { question: "Ақпараттың сенімділігін қалай тексеруге болады?", answers: ["Тек әлеуметтік желідегі пікірге сену", "Бірнеше сенімді дереккөзді салыстыру", "Ақпаратты тексермей тарату", "Тек тақырыбына қарап бағалау"], correct: 1 },
            { question: "Авторлық құқық нені қорғайды?", answers: ["Интернет жылдамдығын", "Компьютердің жадын", "Автордың шығармашылық еңбегін", "Әлеуметтік желідегі аккаунтты"], correct: 2 },
            { question: "Цифрлық сауаттылық дегеніміз не?", answers: ["Тек компьютерді қосу", "Тек ойын ойнау", "Телефонды пайдалану", "Цифрлық технологияларды тиімді әрі қауіпсіз қолдану"], correct: 3 }
        ]
    },

    economy: {
        title: "◈ Экономика",
        questions: [
            { question: "Экономика нені зерттейді?", answers: ["Ресурстарды өндіру, бөлу және тұтынуды", "Тек табиғат құбылыстарын", "Ғарыш кеңістігін", "Тіл ережелерін"], correct: 0 },
            { question: "Бюджет дегеніміз не?", answers: ["Тек жалақы мөлшері", "Кірістер мен шығыстардың жоспары", "Банк ғимараты", "Дүкендегі тауарлар тізімі"], correct: 1 },
            { question: "Инфляция дегеніміз не?", answers: ["Тауарлардың арзандауы", "Ақшаның жойылуы", "Тауарлар мен қызметтер бағасының жалпы өсуі", "Салықтың төмендеуі"], correct: 2 },
            { question: "Кәсіпкер дегеніміз кім?", answers: ["Тек мемлекеттік қызметкер", "Тек сатып алушы", "Жұмыс іздеуші адам", "Өз ісін ұйымдастырып, кәсіпкерлікпен айналысатын адам"], correct: 3 },
            { question: "Сұраныс дегеніміз не?", answers: ["Тауарды сатып алуға деген қажеттілік пен мүмкіндік", "Тауарды қоймада сақтау", "Өнімді өндіру үдерісі", "Жұмысшылардың саны"], correct: 0 },
            { question: "Жинақ ақша дегеніміз не?", answers: ["Күнделікті жұмсалатын ақша", "Болашақ мақсаттарға сақталған ақша", "Қарызға алынған ақша", "Салық төлемі"], correct: 1 },
            { question: "Ұсыныс дегеніміз не?", answers: ["Сатып алушының қажеттілігі", "Ақшаны сақтау тәсілі", "Сатушылардың нарыққа ұсынатын тауарлары мен қызметтері", "Тек тауар бағасы"], correct: 2 },
            { question: "Отбасылық бюджетті жоспарлау не үшін қажет?", answers: ["Барлық ақшаны бірден жұмсау үшін", "Кірістерді жасыру үшін", "Қарызды көбейту үшін", "Кірістер мен шығыстарды бақылау үшін"], correct: 3 },
            { question: "Пайда дегеніміз не?", answers: ["Кірістер мен шығыстар айырмасынан қалған оң нәтиже", "Тек жұмсалған қаражат", "Алынған несие", "Төленген салық"], correct: 0 },
            { question: "Нарық дегеніміз не?", answers: ["Тек сауда орталығы", "Тауарлар мен қызметтерді сатып алу-сату жүйесі", "Тек мемлекеттік мекеме", "Ақша сақтайтын орын"], correct: 1 }
        ]
    }
};


/* =====================================
   2. БАПТАУЛАР МЕН КҮЙ
===================================== */

const TIME_LIMIT = 15;          // секунд / сұрақ
const BASE_POINTS = 100;        // дұрыс жауап үшін
const TIME_BONUS = 10;          // әр қалған секунд үшін
const STREAK_BONUS = 25;        // серия бонусы (кезекті дұрыс жауап үшін, макс. 100)

const state = {
    category: null, index: 0, score: 0, correct: 0,
    streak: 0, bestStreak: 0,
    answered: false, options: [],
    lifelineUsed: false,
    timeLeft: TIME_LIMIT, timerId: null, deadline: 0
};

const $ = (id) => document.getElementById(id);
const el = {
    home: $("homeScreen"), quiz: $("quizScreen"), result: $("resultScreen"),
    category: $("quizCategory"), counter: $("questionCounter"), score: $("scoreCounter"),
    streak: $("streakCounter"), progress: $("progressBar"),
    timerBar: $("timerBar"), timerText: $("timerText"), panel: $("questionPanel"),
    lifeline: $("lifelineBtn"), question: $("questionText"), answers: $("answersContainer"),
    feedback: $("feedback"), next: $("nextButton"), sound: $("soundBtn"), pops: $("popLayer"),
    resultIcon: $("resultIcon"), resultTitle: $("resultTitle"), resultDescription: $("resultDescription"),
    resultPoints: $("resultPoints"), resultScore: $("resultScore"), resultStreak: $("resultStreak"),
    stars: $("stars"), recordNote: $("recordNote")
};


/* =====================================
   3. РЕКОРДТАР (localStorage) ЖӘНЕ ДЫБЫС
===================================== */

const store = {
    get(key, fallback) {
        try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
        catch { return fallback; }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* қолжетімсіз */ }
    }
};

let soundOn = store.get("bs_sound", true);
let audioCtx = null;

function beep(freq, duration = 0.12, type = "sine", delay = 0) {
    if (!soundOn) return;
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const t = audioCtx.currentTime + delay;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.07, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + duration);
    } catch { /* дыбыс жоқ */ }
}

const sfx = {
    good: () => { beep(660, .1, "triangle"); beep(880, .16, "triangle", .09); },
    bad: () => { beep(220, .25, "sawtooth"); },
    tick: () => beep(1000, .04, "square"),
    win: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .18, "triangle", i * .11))
};

function toggleSound() {
    soundOn = !soundOn;
    store.set("bs_sound", soundOn);
    el.sound.textContent = soundOn ? "🔊" : "🔇";
}

function renderBests() {
    for (const key of Object.keys(quizData)) {
        const node = $("best-" + key);
        const best = store.get("bs_best_" + key, null);
        if (!node) continue;
        node.textContent = best === null ? "10 сұрақ" : `🏅 Рекорд: ${best}`;
        node.classList.toggle("has-best", best !== null);
    }
}


/* =====================================
   4. КӨМЕКШІ ФУНКЦИЯЛАР
===================================== */

function showScreen(screen) {
    [el.home, el.quiz, el.result].forEach((s) => s.classList.add("hidden"));
    screen.classList.remove("hidden");
}

function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function retrigger(node, cls) {
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
}

function popText(text, bad = false) {
    const rect = el.panel.getBoundingClientRect();
    const pop = document.createElement("div");
    pop.className = "pop" + (bad ? " bad" : "");
    pop.textContent = text;
    pop.style.left = rect.left + rect.width / 2 + "px";
    pop.style.top = Math.max(90, rect.top + 40) + "px";
    el.pops.appendChild(pop);
    setTimeout(() => pop.remove(), 1200);
}

function confetti(count = 70) {
    const colors = ["#9b8cff", "#4ed6a0", "#ffd166", "#69baff", "#ff727d"];
    for (let i = 0; i < count; i++) {
        const c = document.createElement("span");
        c.className = "confetti";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = colors[i % colors.length];
        c.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
        c.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
        c.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
        c.style.animationDelay = Math.random() * .6 + "s";
        el.pops.appendChild(c);
        setTimeout(() => c.remove(), 4500);
    }
}


/* =====================================
   5. ТАЙМЕР
===================================== */

function stopTimer() {
    clearInterval(state.timerId);
    state.timerId = null;
}

function startTimer() {
    stopTimer();
    state.deadline = Date.now() + TIME_LIMIT * 1000;
    let lastShown = TIME_LIMIT;
    updateTimerUI(TIME_LIMIT, 1);

    state.timerId = setInterval(() => {
        const left = Math.max(0, (state.deadline - Date.now()) / 1000);
        state.timeLeft = left;
        updateTimerUI(Math.ceil(left), left / TIME_LIMIT);

        const shown = Math.ceil(left);
        if (shown !== lastShown && shown <= 5 && shown > 0) sfx.tick();
        lastShown = shown;

        if (left <= 0) timeUp();
    }, 100);
}

function updateTimerUI(seconds, ratio) {
    el.timerText.textContent = seconds;
    el.timerBar.style.transform = `scaleX(${ratio})`;
    el.timerBar.classList.toggle("mid", seconds <= 8 && seconds > 5);
    el.timerBar.classList.toggle("low", seconds <= 5);
    el.timerText.classList.toggle("low", seconds <= 5);
}

function timeUp() {
    if (state.answered) return;
    stopTimer();
    state.answered = true;
    state.streak = 0;
    revealAnswers(-1);
    el.feedback.textContent = "⏱ Уақыт бітті! Дұрыс жауап жасыл түспен көрсетілген.";
    el.feedback.classList.add("bad");
    retrigger(el.panel, "shake");
    sfx.bad();
    afterAnswer();
}


/* =====================================
   6. ОЙЫНДЫ БАСТАУ
===================================== */

function startQuiz(category) {
    if (!quizData[category]) return;

    Object.assign(state, {
        category, index: 0, score: 0, correct: 0, streak: 0, bestStreak: 0,
        answered: false, options: [], lifelineUsed: false
    });

    el.category.textContent = quizData[category].title;
    el.sound.textContent = soundOn ? "🔊" : "🔇";
    el.lifeline.disabled = false;

    showScreen(el.quiz);
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
}


/* =====================================
   7. СҰРАҚТЫ КӨРСЕТУ
===================================== */

function renderQuestion() {
    const category = quizData[state.category];
    if (!category) return;

    const question = category.questions[state.index];
    if (!question) { finishQuiz(); return; }

    state.answered = false;
    el.question.textContent = question.question;
    el.counter.textContent = `${String(state.index + 1).padStart(2, "0")} / ${category.questions.length}`;
    updateScoreUI();
    el.progress.style.width = `${(state.index / category.questions.length) * 100}%`;

    el.feedback.textContent = "";
    el.feedback.className = "feedback";
    el.next.classList.add("hidden");
    el.answers.replaceChildren();

    const letters = ["А", "Б", "В", "Г"];
    state.options = shuffle(question.answers.map((text, originalIndex) => ({ text, originalIndex })));

    state.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-option";

        const letter = document.createElement("span");
        letter.className = "answer-letter";
        letter.textContent = letters[index];

        const text = document.createElement("span");
        text.className = "answer-text";
        text.textContent = option.text;

        button.append(letter, text);
        button.addEventListener("click", () => checkAnswer(index));
        el.answers.appendChild(button);
    });

    startTimer();
}

function updateScoreUI() {
    el.score.textContent = `Ұпай: ${state.score}`;
    el.streak.textContent = `🔥 Серия: ${state.streak}`;
    el.streak.classList.toggle("on", state.streak >= 2);
}


/* =====================================
   8. ЖАУАПТЫ ТЕКСЕРУ
===================================== */

function revealAnswers(selectedIndex) {
    const question = quizData[state.category].questions[state.index];
    el.answers.querySelectorAll(".answer-option").forEach((button, index) => {
        button.disabled = true;
        const option = state.options[index];
        if (option.originalIndex === question.correct) button.classList.add("correct");
        if (index === selectedIndex && option.originalIndex !== question.correct) button.classList.add("wrong");
    });
}

function checkAnswer(selectedIndex) {
    if (state.answered) return;
    const question = quizData[state.category].questions[state.index];
    const selected = state.options[selectedIndex];
    if (!selected) return;

    stopTimer();
    state.answered = true;
    revealAnswers(selectedIndex);

    if (selected.originalIndex === question.correct) {
        state.streak++;
        state.correct++;
        state.bestStreak = Math.max(state.bestStreak, state.streak);

        const timeBonus = Math.round(state.timeLeft) * TIME_BONUS;
        const streakBonus = Math.min((state.streak - 1) * STREAK_BONUS, 100);
        const gained = BASE_POINTS + timeBonus + streakBonus;
        state.score += gained;

        const praise = ["Дұрыс! Жарайсың!", "Тамаша!", "Дәл таптың!", "Керемет!"][Math.floor(Math.random() * 4)];
        el.feedback.textContent = `✓ ${praise} +${gained} ұпай` + (streakBonus ? ` (серия +${streakBonus})` : "");
        el.feedback.classList.add("good");
        retrigger(el.panel, "glow");
        retrigger(el.streak, "bump");
        popText(`+${gained}`);
        sfx.good();
    } else {
        state.streak = 0;
        el.feedback.textContent = "✗ Қате жауап. Дұрыс жауап жасыл түспен көрсетілген.";
        el.feedback.classList.add("bad");
        retrigger(el.panel, "shake");
        sfx.bad();
    }
    afterAnswer();
}

function afterAnswer() {
    updateScoreUI();
    const last = state.index === quizData[state.category].questions.length - 1;
    el.next.textContent = last ? "Нәтижені көру 🏆" : "Келесі сұрақ →";
    el.next.classList.remove("hidden");
    el.next.focus({ preventScroll: true });
}


/* =====================================
   9. КӨМЕК 50/50
===================================== */

function useLifeline() {
    if (state.lifelineUsed || state.answered) return;
    const question = quizData[state.category].questions[state.index];
    const wrong = state.options
        .map((o, i) => ({ o, i }))
        .filter(({ o }) => o.originalIndex !== question.correct);

    shuffle(wrong).slice(0, 2).forEach(({ i }) => {
        const btn = el.answers.children[i];
        btn.disabled = true;
        btn.classList.add("removed");
    });

    state.lifelineUsed = true;
    el.lifeline.disabled = true;
    beep(500, .08, "triangle");
}


/* =====================================
   10. КЕЛЕСІ СҰРАҚ ЖӘНЕ ПЕРНЕТАҚТА
===================================== */

function nextQuestion() {
    if (!state.answered) return;
    state.index++;
    renderQuestion();
}

document.addEventListener("keydown", (e) => {
    if (el.quiz.classList.contains("hidden")) return;

    if (["1", "2", "3", "4"].includes(e.key) && !state.answered) {
        const btn = el.answers.children[Number(e.key) - 1];
        if (btn && !btn.disabled) checkAnswer(Number(e.key) - 1);
    } else if ((e.key === "Enter" || e.key === " ") && state.answered) {
        e.preventDefault();
        nextQuestion();
    }
});

document.addEventListener("visibilitychange", () => {
    // Қойынды ауыстырғанда уақыт ұтылмауы үшін таймерді тоқтатамыз
    if (el.quiz.classList.contains("hidden") || state.answered) return;
    if (document.hidden) {
        stopTimer();
        state.timeLeft = Math.max(0, (state.deadline - Date.now()) / 1000);
    } else {
        state.deadline = Date.now() + state.timeLeft * 1000;
        state.timerId = setInterval(() => {
            const left = Math.max(0, (state.deadline - Date.now()) / 1000);
            state.timeLeft = left;
            updateTimerUI(Math.ceil(left), left / TIME_LIMIT);
            if (left <= 0) timeUp();
        }, 100);
    }
});


/* =====================================
   11. НӘТИЖЕНІ КӨРСЕТУ
===================================== */

function finishQuiz() {
    stopTimer();
    const total = quizData[state.category].questions.length;
    const s = state.correct;

    el.resultPoints.textContent = state.score;
    el.resultScore.textContent = `${s}/${total}`;
    el.resultStreak.textContent = state.bestStreak;

    let stars = 0;
    if (s === total) {
        el.resultIcon.textContent = "🏆"; el.resultTitle.textContent = "Тамаша нәтиже!";
        el.resultDescription.textContent = "Барлық сұраққа дұрыс жауап бердің! Сен нағыз білімпазсың!"; stars = 3;
    } else if (s >= 7) {
        el.resultIcon.textContent = "🌟"; el.resultTitle.textContent = "Жарайсың!";
        el.resultDescription.textContent = "Өте жақсы нәтиже! Біліміңді одан әрі дамыта бер!"; stars = 3;
    } else if (s >= 4) {
        el.resultIcon.textContent = "👏"; el.resultTitle.textContent = "Жақсы нәтиже!";
        el.resultDescription.textContent = "Жақсы бастама! Тағы да дайындалып, нәтижеңді жақсарт!"; stars = 2;
    } else {
        el.resultIcon.textContent = "💪"; el.resultTitle.textContent = "Берілме!";
        el.resultDescription.textContent = "Қателіктерден сабақ ал. Қайта байқап көр!"; stars = 1;
    }
    if (s === total) stars = 3;

    el.stars.replaceChildren();
    for (let i = 0; i < 3; i++) {
        const star = document.createElement("span");
        star.textContent = "★";
        if (i < stars) { star.classList.add("on"); star.style.animationDelay = i * 0.25 + "s"; }
        el.stars.appendChild(star);
    }

    const key = "bs_best_" + state.category;
    const prev = store.get(key, 0);
    if (state.score > prev) {
        store.set(key, state.score);
        el.recordNote.textContent = prev > 0 ? `🎉 Жаңа рекорд! Бұрынғысы: ${prev}` : "🎉 Алғашқы рекорд орнатылды!";
    } else {
        el.recordNote.textContent = `Рекордың: ${prev}`;
    }

    el.progress.style.width = "100%";
    showScreen(el.result);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (s >= 7) { confetti(s === total ? 110 : 60); sfx.win(); }
}


/* =====================================
   12. ҚАЙТА ОЙНАУ / БАСТЫ БЕТ
===================================== */

function restartQuiz() {
    if (state.category) startQuiz(state.category);
}

function goHome() {
    stopTimer();
    Object.assign(state, {
        category: null, index: 0, score: 0, correct: 0, streak: 0,
        bestStreak: 0, answered: false, options: []
    });
    renderBests();
    showScreen(el.home);
    window.scrollTo({ top: 0, behavior: "smooth" });
}


/* =====================================
   13. БАСТАПҚЫ ІСКЕ ҚОСУ
===================================== */

renderBests();
console.log("BilimSpace іске қосылды. Сұрақ саны:",
    Object.values(quizData).reduce((sum, c) => sum + c.questions.length, 0));