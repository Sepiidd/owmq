
export function sendGameStart(){
    //send message from user to start current game
}

export function sendGameJoin(){
    //send message to join a game
}

export function sendGameLeave(){
    //send message to leave a game
}

export function sendRoundStart(){
    //send message to start a round (frontend will auto do this)
}

export function sendRoundGuess(){
    //send message to guess for the current round
}

export function getRoundStart(){
    //receive message to get current round info
}

export function sendRoundEnd(){
    //send message to end current round (frontend responsibility)
}

export function getRoundEnd(){
    //receive message to end current round
}

export function getGameEnd(){
    //receive message to end game
}
