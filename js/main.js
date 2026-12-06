console.log("main.js を読み込みました");
const hobbyWords = ["趣味", "好きなこと", "はまっている"];
const foodWords = ["食べ物", "ごはん"];
const yasumiWords = ["休みの日","休日","休み"]
const likegameWords = ["ゲーム", "好きなゲーム", "何のゲーム"]
const likesusiWords = ["寿司", "好きな寿司", "ネタ", "好きなネタ"]
const hometownWords = ["出身", "どこから"];
const yumeijinWords = ["好きな有名人", "好きな芸能人"]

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
function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");
    replyBox.classList.remove("unknown");
    let message = "";
    if (hasWord(question, hobbyWords)) {
        message = "ゲームや絵を描くことです。";
    } else if (hasWord(question, likegameWords)){
        message = "カービィです。";
    } else if (hasWord(question, yasumiWords)){
        message = "家でゴロゴロしています。";    
    } else if (hasWord(question, yumeijinWords)) {
        message = "ジェラードンが好きです。";
    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "ゴーヤは苦手です。";
    } else if (hasWord(question, foodWords)) {
        message = "寿司です。";
    } else if (hasWord(question, likesusiWords)) {
        message = "マグロです。";
    } else if (hasWord(question, hometownWords)) {
        message = "愛知です。";
    } else if (question.includes("好き")) {
        message = "犬が好きです。";
    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }
    replyBox.textContent = message;
     const bubble = document.createElement("p");
    bubble.textContent = "タスタス：" + message;
    bubble.classList.add("bubble");
    document.getElementById("log").appendChild(bubble);   
}