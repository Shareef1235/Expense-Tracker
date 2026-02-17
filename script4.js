let total = 0;

function addExpense(){

let desc = document.getElementById("desc").value;
let amount = parseFloat(document.getElementById("amount").value);

if(desc==="" || isNaN(amount)){
alert("Enter valid data");
return;
}

let li = document.createElement("li");
li.innerText = desc + " - ₹ " + amount;

document.getElementById("list").appendChild(li);

total += amount;
document.getElementById("total").innerText = total;

document.getElementById("desc").value="";
document.getElementById("amount").value="";

}
