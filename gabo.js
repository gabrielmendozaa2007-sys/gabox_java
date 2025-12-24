function getComputerChoice() {
    const azar= Math.floor(Math.random() * 3);

    if (azar===0) {
        return "rock"
    } else if (azar===1) {
        return "paper"
    } else {
        return "sicssors"
    }
}

 

function playGame() {


    let rock = document.createElement("button");
    rock.textContent = "ROCK";
    document.body.appendChild(rock);

    let paper = document.createElement("button");
    paper.textContent = "PAPER";
    document.body.appendChild(paper);
    
    let sicssors = document.createElement("button");
    sicssors.textContent = "SICSSORS";
    document.body.appendChild(sicssors);

    const div = document.createElement("div");
    document.body.appendChild(div)

    let result = document.createElement("p");
    result.style.color = "green";
    let score = document.createElement("p");

    let humanScore= 0 ;
    let computerScore= 0;
    let hola = false;


     const winnerH1 = document.createElement("h1");
div.appendChild(winnerH1);


  function winner() {
    if (humanScore === 5) {
        winnerH1.textContent = "YOU WIN BRO";
        hola = true;
    } else if (computerScore === 5) {
        winnerH1.textContent = "YOU LOST CAREMONDA!";
        hola = true;
    }
}



    function playRound(humanChoice,computerChoice) { 

     if (hola) return;

    if (humanChoice===computerChoice){
        result.textContent = "Its a tie!!!";

    } else if ( (humanChoice=== "rock" && computerChoice=== "sicssors") ||
         (humanChoice=== "paper" && computerChoice=== "rock") ||
         (humanChoice=== "sicssors" && computerChoice=== "paper") ){
            result.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
            humanScore++;
         } else {
            result.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
            computerScore++;
            
         }
 


score.textContent = `Your score is ${humanScore} and his score is ${computerScore}`;
    
div.appendChild(result);
div.appendChild(score);



winner()

    }

    
    rock.addEventListener("click", () => {
        let playerSelection = "rock";
        playRound(playerSelection, getComputerChoice());
    })

    paper.addEventListener("click", () => {
        let playerSelection = "paper";
        playRound(playerSelection, getComputerChoice());
    })

    sicssors.addEventListener("click", () => {
        let playerSelection = "sicssors";
        playRound(playerSelection, getComputerChoice());
    })

    
   

}

playGame();


    



