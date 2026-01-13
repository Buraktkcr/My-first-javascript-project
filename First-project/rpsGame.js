  let score = JSON.parse(localStorage.getItem
      ('score')) || {
          wins:0,
          losses:0,
          ties:0
        };

      updateScoreElement();

      document.querySelector('.stetement').innerHTML =`${result}`;

      function playGame (playerMove) {
      const computerMove= pickComputerMove();
      let result='';

      if(playerMove === 'Scissors'){
      
        if(computerMove === 'Scissors'){
        result='tie.';
        }
        else if(computerMove === 'Rock'){
        result='You lose.';
        }
        else if(computerMove ==='Paper'){
        result='You win.';
        }
      }
      else if(playerMove === 'Paper'){

        if(computerMove === 'Paper'){
        result='tie.';
        }
        else if(computerMove === 'Scissors'){
        result='You lose.';
        }
        else if(computerMove ==='Rock'){
        result='You win.';
        }
      }
      else if(playerMove ==='Rock'){

        if(computerMove === 'Rock'){
          result='tie.';
        }
        else if(computerMove === 'Paper'){
          result= 'You lose.';
        }
        else if(computerMove ==='Scissors'){
          result='You win.';
        }
       }

      if(result === 'You win.'){
         score.wins += 1;
      }
      else if(result === 'You lose.'){
         score.losses += 1;
      }
      else if(result === 'tie.'){
         score.ties += 1;
      }

      localStorage.setItem('score', JSON.stringify(score));

      updateScoreElement();
      document.querySelector('.stetement').innerHTML =`${result}`;

      document.querySelector('.moves').innerHTML = 
      `You <img class="move-icon" src="images/${playerMove}-emoji.png">
       <img class="move-icon" src="images/${computerMove}-emoji.png"> Computer`;
      }
       function updateScoreElement(){
         document.querySelector('.js-score').innerHTML =
       `Wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
       }

      function pickComputerMove (){
      const randomNumber = Math.random();
      if(randomNumber>=0 && randomNumber<1/3){
        computerMove='Rock';
      }
      else if(randomNumber>=1/3 && randomNumber<2/3){
        computerMove='Paper';
      }
      else if (randomNumber>=2/3 && randomNumber<3){
        computerMove='Scissors';
      }

      return computerMove;
    }