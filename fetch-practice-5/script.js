const loadButton = document.querySelector("#load-button");
const status = document.querySelector("#status");
const result = document.querySelector("#result");

loadButton.addEventListener("click", () => {
    getData();
});

async function getData() {

    try {
        status.textContent = "読み込み中...";
        result.textContent = "";

        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error(`HTTPエラー：${response.status}`);
        }

        const data = await response.json();

        result.innerHTML = `
      <h2>${data.name}</h2>
      <p>価格：${data.price.toLocaleString()}円</p>
      <p>カテゴリ：${data.category}</p>
      <p>在庫数：${data.stock}個</p>
    `;

        status.textContent = "データを取得しました。";

    } catch (error) {
        status.textContent = "データの取得に失敗しました。";
        result.textContent = error.message;

    } finally {
        loadButton.disabled = false;
    }
}