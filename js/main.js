console.log("main.js を読み込みました");
function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、こんにちは! 見ていないなら、”今の心情”の中も見てってね★";
}
function answer() {
    const question = document.getElementById("question").value;
    let message = "";
     if (question.includes("趣味") || question.includes("好きなこと") || question.includes("休みの日")) {
        message = "ゲームと散歩です。";
    } else if (question.includes("食べ物") && question.includes("嫌い")) {
        message = "ピーマンが苦手です。";
    } else if (question.includes("食べ物") || question.includes("ごはん")) {
        message = "カレーです。";
    } else if (question.includes("出身")) {
        message = "名古屋です。";
    } else if (question.includes("好き")) {
        message = "ねこが好きです。";
    } else {
        message = "その質問には、まだ答えられません。";
    }
    document.getElementById("reply").textContent = message;
}