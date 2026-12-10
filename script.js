// From Code Traversal

const inputBox = document.querySelector("#inputBox");
const buttons = document.querySelectorAll("button");
let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener("click", (evt) => {
        if (evt.target.innerText == '=') {
            string = eval(string);
            inputBox.value = string;
        }
        else if (evt.target.innerText == "AC") {
            string = "";
            inputBox.value = string;
        }
        else if (evt.target.innerText == "DEL") {
            string = string.substring(0, string.length - 1);
            inputBox.value = string;
        }
        else {
            string += evt.target.innerText;
            inputBox.value = string;
        }
    });
});