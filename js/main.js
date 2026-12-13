console.log("main.js を読み込みました");
const hobbyWords = ["趣味", "好きなこと", "はまっている"];
const foodWords = ["食べ物", "ごはん"];
const yasumiWords = ["休みの日","休日","休み"]
const likegameWords = ["ゲーム", "好きなゲーム", "何のゲーム"]
const likesusiWords = ["寿司", "好きな寿司", "ネタ", "好きなネタ"]
const hometownWords = ["出身", "どこから"];
const yumeijinWords = ["好きな有名人", "好きな芸能人"]

const favorites = [
    { name: "寿司", comment: "マグロはいくら食べても飽きません。" },
    { name: "スナック菓子", comment: "ポテチはコーラと食べると悪魔的に美味しいです。" },
    { name: "ラーメン", comment: "濃厚な豚骨ラーメンが美味しい（その時食べたいと思う味を食べるのが一番）。" },
];

const recommend = document.getElementById("recommend");

for (const favorite of favorites) {
    const card = document.createElement("div");
    card.className = "card";

    const h3 = document.createElement("h3");
    h3.textContent = favorite.name;

    const p = document.createElement("p");
    p.textContent = favorite.comment;

    card.appendChild(h3);
    card.appendChild(p);

    recommend.appendChild(card);
}

const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "ゴーヤが苦手です。" },
    { words: hobbyWords, reply: "ゲームや絵を描くことです。" },
    { words: foodWords, reply: "寿司です。" },
    { words: likegameWords, reply: "カービィです。" },
    { words: yasumiWords, reply: "家でゴロゴロしています。" },
    { words: likesusiWords, reply: "マグロです。" },
    { words: yumeijinWords, reply: "ジェラードンが好きです。" },
    { words: hometownWords, reply: "愛知です。" },
    { words: ["誕生日"], reply: "XX月です。" },
    { words: ["好き"], reply: "犬が好きです。" }
];

const hobbyRule = rules[1];
console.log(hobbyRule);
console.log(hobbyRule.reply);
console.log(hobbyRule.words);
console.log(favorites)

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、こんにちは! 見ていないなら、”今の心情”の中も見てってね★";
}
function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}
function addMessage(text, who) {
    //返事の部品（p）を作る
    const bubble = document.createElement("p");
    //返事の文を入れる
    bubble.textContent = text;
    //吹き出しの class を付ける
    bubble.className = "bubble " + who;
    //会話の箱に足す
    document.getElementById("log").appendChild(bubble);
    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
    
}
function findReply(question) {
    //ルールを1つずつ取り出す
    for (const rule of rules) {
        //もし質問が、そのルールのキーワードを含むなら
        if (hasWord(question, rule.words)) {
            //そのルールの返事を返す（残りのルールは調べない）
            return rule.reply;
        }
    }
    //どのルールにも当たらなければ、空の文字を返す
    return "";
}
function answer() {
    const question = document.getElementById("question").value;
        addMessage(question, "user");
    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
}
// 天気の API の返事から、使う値だけを写した（仮のデータ）
const weather = {
    daily: {
    "time": [
      "2026-12-06",
      "2026-12-07"
    ],
    "temperature_2m_max": [15.1, 16.1],
    "temperature_2m_min": [9.8, 12.6]
    }
};
console.log(weather.daily.temperature_2m_max[0]);
console.log(weather.daily.temperature_2m_min[1]);

let count = 0;

function showLength() {
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

function send(event) {
    event.preventDefault();
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("aisatu-button").addEventListener("click", greet);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);