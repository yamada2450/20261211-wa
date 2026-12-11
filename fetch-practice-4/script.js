async function getData() {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            // throw new Error("データの取得に失敗しました");
            throw new Error('HTTPエラー:$(response.status')
        }

        const data = await response.json();

        console.log(data);
        console.log(data.name);
    } catch (error) {
        console.log(error.message);
    }
}

getData();