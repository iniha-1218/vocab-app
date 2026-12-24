const words = [
    {
        title: "1～10",
        words: [
            { en: "about" , ja: "~について", result:null},
            { en: "then" , ja: "1そのとき2それから", result:null},
            { en: "where" , ja: "どこに、どこで", result:null},
            { en: "plan" , ja: "この前", result:null},
            { en: " last" , ja: "この前の", result:null},
            { en: "view" , ja: "景色", result:null},
            { en: " top" , ja: "頂上", result:null},
            { en: "thick" , ja: "分厚い", result:null},
            { en: "was" , ja: "～だった", result:null},
            { en: "for" , ja: "～のために", result:null}
        ]
    },
    {
         title: "11~20",
        words: [
            { en: "went" , ja: "goの過去形", result:null},
            { en: "saw" , ja: "seeの過去形", result:null},
            { en: "want" , ja: "~が欲しい（~を望む）", result:null},
            { en: "want to" , ja: "~したい", result:null},
            { en: "different" , ja: "異なる…,いろいろな…", result:null},
            { en: "with" , ja: "～と一緒に", result:null},
            { en: "anything" , ja: "なにか", result:null},
            { en: "tell" , ja: "伝える", result:null},
            { en: "useful" , ja: "役に立つ", result:null},
            { en: "necessary" , ja: "必要な", result:null}
        ]
    },
    {
         title: "21~30",
        words: [
            { en: "train" , ja: "電車", result:null},
            { en: "desk" , ja: "机", result:null},
            { en: "light" , ja: "軽い", result:null},
            { en: "heavy" , ja: "重い", result:null},
            { en: "mother" , ja: "母", result:null},
            { en: "live" , ja: "住んでいる", result:null},
            { en: "teach" , ja: "教える", result:null},
            { en: "talk" , ja: "話す", result:null},
            { en: "place" , ja: "場所", result:null},
            { en: "like" , ja: "~のような", result:null}
        ]
    },
    {
         title: "11~20",
        words: [
            { en: "went" , ja: "goの過去形", result:null},
            { en: "saw" , ja: "seeの過去形", result:null},
            { en: "want" , ja: "~が欲しい（~を望む）", result:null},
            { en: "want to" , ja: "~したい", result:null},
            { en: "different" , ja: "異なる…,いろいろな…", result:null},
            { en: "whih" , ja: "～と一緒に", result:null},
            { en: "anything" , ja: "なにか", result:null},
            { en: "tell" , ja: "伝える", result:null},
            { en: "useful" , ja: "役に立つ", result:null},
            { en: "necessary" , ja: "必要な", result:null}
        ]
    },
    {
        title: "61~64",
        words: [
            { en: "which" , ja: "どちらが", result:null},
            { en: "A or B" , ja: "A か B", result:null},
            { en: "agree" , ja: "賛成", result:null},
            { en: "story" , ja: "物語", result:null}
        ]
    }
];

let currentSetIndex = 0;
let phase = "en1";
let index =0;
const phaseEl = document.getElementById("phase")
const wordEl = document.getElementById("word")
const judgeAreaEl = document.getElementById("judge-area")
const btnNext = document.getElementById("btn-next")
const btnCorrect = document.getElementById("btn-correct")
const btnWrong = document.getElementById("btn-wrong")
const setButtonsEl = document.getElementById("set-buttons")
const setTitleEl = document.getElementById("set-title")
const resultAreaEl = document.getElementById("result-area");
const STORAGE_KEY = "vocab_app_words_v1";
function saveWords() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

function loadWords() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
            words.splice(0, words.length, ...parsed);
        }
    } catch {
        // 壊れた保存データは無視して初期データを使う
    }
}
function renderSetButtons() {
    setButtonsEl.innerHTML = "";
    words.forEach((set, i) => {
        const btn = document.createElement("button")
        btn.type = "button"
        btn.textContent = set.title;
        btn.addEventListener("click", () => {
            currentSetIndex = i;
            phase = "en1"
            index = 0
            render();
        });
        setButtonsEl.appendChild(btn);
    });
}
function renderResults(currentWords) {
    const okList = currentWords.filter((w) => w.result === true);
    const ngList = currentWords.filter((w) => w.result === false);
    resultAreaEl.innerHTML = `
        <p>正解: ${okList.length} / 間違い: ${ngList.length}</p>
        <h3>間違えた単語</h3>
        <ul>${ngList.map((w) => `<li>${w.en} — ${w.ja}</li>`).join("") || "<li>なし</li>"}</ul>
        <h3>正解した単語</h3>
        <ul>${okList.map((w) => `<li>${w.en} — ${w.ja}</li>`).join("") || "<li>なし</li>"}</ul>
    `;
}
function render() {
    const currentSet = words[currentSetIndex];
    const currentWords = currentSet.words;
    const item = currentWords[index];
    setTitleEl.textContent = currentSet.title;
    if(phase === "en1"){
        phaseEl.textContent = `英語（書く） ${index +1 } / ${currentWords.length}`;
        wordEl.textContent = item.en;
        judgeAreaEl.style.display = "none"
        btnNext.style.display = "inline-block";
        resultAreaEl.style.display = "block";
        renderResults(currentWords);
    } else if (phase === "ja") {
        phaseEl.textContent = `日本語・正解 ${index + 1} / ${currentWords.length}`;
        wordEl.textContent = item.ja;
        judgeAreaEl.style.display = "block";
        btnNext.style.display = "none";
        resultAreaEl.style.display = "block";
        renderResults(currentWords);
    }else if (phase === "en2"){
        phaseEl.textContent = `英語（訳を書く） ${index + 1} / ${currentWords.length}`;
        wordEl.textContent = item.en;
        judgeAreaEl.style.display = "none"
        btnNext.style.display = "inline-block";
        resultAreaEl.style.display = "block";
        renderResults(currentWords);
    }else {
        phaseEl.textContent = "完了"
        wordEl.textContent = `${currentWords.length}問おつかれさま`;
        judgeAreaEl.style.display = "none";
        btnNext.style.display = "none";
        resultAreaEl.style.display = "block";
        renderResults(currentWords);
    }
    }
    btnCorrect.addEventListener("click", () => {
    words[currentSetIndex].words[index].result = true;
    saveWords();
    advance();
});
btnWrong.addEventListener("click", () => {
    words[currentSetIndex].words[index].result = false;
    saveWords();
    advance();
});
function advance() {
    const currentWords = words[currentSetIndex].words;
    index += 1;
    if(index >= currentWords.length) {
        index = 0;
        if(phase === "en1") phase = "ja";
        else if (phase === "ja") phase = "en2"
        else if (phase === "en2") phase = "done"
    }
    render();
}
btnNext.addEventListener("click", () => {
    if(phase === "en1" || phase === "en2"){
        advance();
    }
});
btnCorrect.addEventListener("click", () => {
    words[currentSetIndex].words[index].result = true;
    advance();
});
btnWrong.addEventListener("click", () => {
    words[currentSetIndex].words[index].result = false;
    advance();
});
loadWords();
renderSetButtons();
render();