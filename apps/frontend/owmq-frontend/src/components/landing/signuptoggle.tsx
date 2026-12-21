interface props{
    setShowSignup: () => void;
    text: string;
}

function SignUpToggle({setShowSignup, text} : props){

    return (
        <div>
            <button onClick={() => {setShowSignup()}} className="hover:cursor-pointer">
                {text}
            </button>
        </div>
    )
}
export default SignUpToggle