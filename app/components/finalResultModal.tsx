interface resultModalProps {
    acertos:number;
}


export default function ResultModal({acertos}:resultModalProps) {
    return(
        <div 
        className="bg-white w-80 h-72 absolute flex 
        flex-col items-center justify-center text-orange-500 rounded-sm"
        >
            <h1 className="font-bold text-2xl">Jogo Encerrado!</h1>
            <h2 className="font-bold text-black">Você acertou {acertos}/7</h2>
        </div>
    )
}