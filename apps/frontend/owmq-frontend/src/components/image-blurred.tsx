interface props{
    fname: string | null;
}

function ImageBlurred(props: props){
    const {fname} = props

    return (
        <div className="absolute inset-0 overflow-hidden">
            {fname && <img src={`/images/${fname}`} className="brightness-50 w-full h-full"/>}
        </div>
    )
}

export default ImageBlurred 