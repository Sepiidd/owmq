import { CornerDownLeft } from "lucide-react"
import { useEffect, useState, type Dispatch, type SetStateAction } from "react"

interface prop{
    map: string
}

function handleGuess(guess: string|null, answer: string, setGuessCorrect: Dispatch<SetStateAction<boolean>>){
    const clean = guess?.toLowerCase().replace(/[\s'’]/g, "")
    const correct = clean === answer
    if(correct){
        setGuessCorrect(true)
    }
    else{
        setGuessCorrect(false)
    }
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
            <input 
            name="guess-input" 
            placeholder="Guess The Background Map!" 
            value={guess ? guess : ""} 
            onChange={(e) => {setGuess(e.currentTarget.value)}}
            onKeyDown={(e) => {if(e.key === "Enter"){handleGuess(guess, map, setGuessCorrect)}}}
            className="placeholder:text-white/60"
            />
            <button onClick={() => {handleGuess(guess, map, setGuessCorrect)}} className="hover:cursor-pointer">
                <CornerDownLeft /> 
            </button>
            {guessCorrect && <div>Correct!</div>}
        </div>
    )
}

export default GameSample