interface props{
    setShowSignup: () => void;
    text: string;
}

function SignUpToggle({setShowSignup, text} : props){

    return (
        <div>
            <button onClick={() => {setShowSignup()}}>
                {text}
            </button>
        </div>
    )
}
export default SignUpToggle