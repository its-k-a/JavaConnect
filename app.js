let name = prompt("What is your name");

if(name === null){
    name = "Anonymous Wizard";
}else if (name.trim() === ""){
    name = "Nameless Wonder";
}else{
    name=name.trim();
}

const nameSpan = document.getElementById("studentName");
nameSpan.innerText = name;

let LuckyInput = prompt("Pick a lucky number");
let LuckyNumber = parseInt(LuckyInput);

function fixLucky(lucky) {
    if (isNaN(lucky)) {
        return "You dont have a lucky number";
    }else {
        return lucky.toString()
    }
}

let luckyOutput = fixLucky(luckyNumber);

const luckyNumberSpan = document.getElementById("luckNumber");
luckyNumberSpan.innerText = luckyOutput;

const facts = [name, luckyOutput, name, luckyNumber, fixLucky];