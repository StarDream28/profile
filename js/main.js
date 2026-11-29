console.log("main.js を読み込みました");
function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、こんにちわ! 見ていないなら、”今の心情”の中も見てってね★";
}
function answer() {
    const question = document.getElementById("question").value;
    let message = "";
    if (question === "趣味は？") {
        message = "ゲームと散歩です。";
    } else if (question === "好きな食べ物は？") {
        message = "カレーです。";
    } else if (question === "出身は？") {
        message = "名古屋です。";
    } else {
        message = "その質問には、まだ答えられません。";
    }
    document.getElementById("reply").textContent = message;
}