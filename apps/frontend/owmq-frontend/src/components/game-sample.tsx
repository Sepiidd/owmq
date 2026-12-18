import { CornerDownLeft } from "lucide-react"
import { useEffect, useState, type Dispatch, type SetStateAction } from "react"

interface prop{
    map: string
}

function handleGuess(guess: string|null, answer: string, setGuessCorrect: Dispatch<SetStateAction<boolean>>){
    const correct = guess === answer
    if(correct){
        setGuessCorrect(true)
    }
    else{
        setGuessCorrect(false)
    }
}

function CorrectGuess(p: prop){
    const {map} = p
    return(
        <div>
            Correct! {map}
        </div>
    )
}

function GameSample(p: prop){
    const [guess, setGuess] = useState<string | null>(null)
    const [guessCorrect, setGuessCorrect] = useState<boolean>(false)
    const {map} = p

    useEffect(() => {
        setGuess(null)
        setGuessCorrect(false)
    }, [p.map])

    return (
        <div className="flex items-center align-middle">
            <input name="guess-input" placeholder="Guess The Background Map!" value={guess ? guess : ""} onChange={(e) => {setGuess(e.currentTarget.value)}}/>
            <button onClick={() => {handleGuess(guess, map, setGuessCorrect)}} className="hover:cursor-pointer">
                <CornerDownLeft /> 
            </button>
            {guessCorrect && <CorrectGuess {...p}/>}
        </div>
    )
}

export default GameSample