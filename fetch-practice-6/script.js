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

        const responses = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/posts?_limit=5"),
            fetch("https://jsonplaceholder.typicode.com/users")
        ]);

        responses.forEach((responses) => {
            if (!responses.ok) {
                throw new Error('HTTPエラー : $(response.status)')
            }
        });

        const posts = await responses[0].json();
        const users = await responses[1].json();

        posts.forEach((post) => {
            const users = users.find((user) => {
                return user.id === post.userId;
            });
            result.innerHTML += `
        <article class="post">
          <h2>${post.title}</h2>
          <p>${post.body}</p>
          <p class="author">投稿者：${user.name}</p>
        </article>
      `;
        });
        status.textContent ="データを取得しました。";
    } catch (error) {
        status.textContent = "データの取得に失敗しました。";
        result.textContent = error.message;
    } finally {
        loadButton.disabled = false;
    }
}