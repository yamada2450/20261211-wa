async function getData() {
    const response = await fetch("data.json");
    const data = await response.json();

    console.log(data);
    console.log(data.name);
    console.log(data.price);
}

getData();