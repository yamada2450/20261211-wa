fetch("data.json")
.then((Response) => {
    return Response.json();
})
.then((data) => {
    console.log(data);
    console.log(data.name);
    console.log(data.price);
});