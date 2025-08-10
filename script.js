function play(playerChoice){
    const choices = ["Rock","Paper","Scissor"];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

   let resultText = "";
    let resultColor = "";

    if (playerChoice === computerChoice) {
        resultText = "It's a Tie!";
        resultColor = "yellow";
    } else if (
        (playerChoice === "Rock" && computerChoice === "Scissor") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissor" && computerChoice === "Paper")
    ) {
        resultText = "You Win!";
        resultColor = "limegreen";
    } else {
        resultText = "You Lose!";
        resultColor = "red";
    }

    document.getElementById("result").innerHTML =
        `🙎‍♂️ ${playerChoice} <br> 🤖 ${computerChoice} <br> ${resultText}`;

    document.getElementById("result").style.color = resultColor;
}