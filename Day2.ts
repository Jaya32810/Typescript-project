let arrays: string[] = ["hi", "hello", "good"];
function hello() {
    let output = "";
    arrays.forEach((data) => {
        output += data + "2 ";
    });
    return output;
}
console.log(hello());
 