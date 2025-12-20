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




 function getHumanChoice() {
    let input= prompt("Choose: Rock, paper or sicssors")
    

    if (input=== "rock") {
        return "rock"
    } else if (input==="paper") {
        return "paper"
    } else {
        return "sicssors"
    }

 }
 

 
 

function playGame() {
     
    let humanScore= 0 
    let computerScore= 0

   for(let i = 1; i <6; i++) {
  

    function playRound(humanChoice,computerChoice) {
    humanChoice=humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice===computerChoice){
        console.log("Its a tie!!!");
        return;
    }

    if ( (humanChoice=== "rock" && computerChoice=== "sicssors") ||
         (humanChoice=== "paper" && computerChoice=== "rock") ||
         (humanChoice=== "sicssors" && computerChoice=== "paper") ){
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
         } else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
            
         }
        
        }

 const compuSelection= getComputerChoice()
 const humanSelection= getHumanChoice()

 console.log(`Round ${i}`)
 console.log("Your choice:",  humanSelection);
 console.log("Compu:",  compuSelection);

 playRound(humanSelection, compuSelection);

 console.log(`Your score is ${humanScore} and his score is ${computerScore}`)
 
    }
       
        
if (humanScore>computerScore){
    console.log("YOU WIN!!!")
} else if (humanScore<computerScore) {
    console.log("You lost...")
} else {
    console.log("Its a tie!")
       }
}

playGame();



const rock = document.createElement("button");
const paper = document.createElement("button");
const scissors = document.createElement("button");


    

    
    
    