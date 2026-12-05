<link rel="stylesheet" href="css/style.css">
let spent = 350;

function saveBudget() {

    let limit = parseFloat(
        document.getElementById("budgetInput").value
    );

    if(limit <= 0){
        alert("Please enter a valid budget");
        return;
    }

    let remaining = limit - spent;

    if(remaining < 0){
        remaining = 0;
    }

    let percentage = (spent / limit) * 100;

    document.getElementById("remaining").innerText =
        remaining.toFixed(0);

    document.getElementById("limitText").innerText =
        limit.toFixed(0);

    document.getElementById("percent").innerText =
        percentage.toFixed(0) + "%";

    document.getElementById("progress").style.width =
        percentage + "%";
}
//code by: karim hany 19004154//
