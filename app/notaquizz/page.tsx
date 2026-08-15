"use client"
import Link from "next/link";
import { useRef, useState } from "react";
import ResultModal from "../components/resultModal";
interface Nota {
    freq:number;
    nome:string;
}

const notas:Nota[] = [
    {freq:261.63,nome:"C(Do)"},
    {freq:293.66,nome:"D(Re)"},
    {freq:329.63,nome:"E(Mi)"},
    {freq:349.23,nome:"F(Fa)"},
    {freq:392,nome:"G(Sol)"},
    {freq:440,nome:"A(La)"},
    {freq:493.88,nome:"B(Si)"},
]
    



export default function Notaquizz () {
    const audioMesa = useRef<AudioContext>(null);
    const [notaCorreta,setNotaCorreta] = useState<Nota|null>(null);
    const [alternativas,setAlternativas] = useState<Nota[]>([])
    const [faseAtual, setFaseAtual] = useState<number>(0);
    const [jogoFinalizado, setJogoFinalizado] = useState<boolean>(true);
    const[acertos, setAcertos] = useState<number>(0);
    const [resultModalVisible, setResultModalVisible] = useState<boolean>(true)



    // eslint-disable-next-line react-hooks/purity
    const randomIndex = Math.floor(Math.random()*notas.length);
    
    const tocarNota = (freq?:number)=>{
        const freqParaTocar = freq||notaCorreta?.freq;
        if (!audioMesa.current) {

                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  
                if (AudioContextClass) {
                    audioMesa.current = new AudioContextClass();
                }
            }
        const ctx = audioMesa.current;
        if(ctx?.state==='suspended') {
            ctx.resume();
        }
        const startTime = ctx!.currentTime;
        const stopTime = startTime + 0.5;

        const ocilador = ctx?.createOscillator();
        const gainNode = ctx?.createGain();


        ocilador!.type = 'sine';
        ocilador!.frequency.value = freqParaTocar!;

        const fadeStartTime = stopTime-0.1;
        gainNode?.gain.setValueAtTime(1, startTime);
        gainNode?.gain.setValueAtTime(1, fadeStartTime);
        gainNode?.gain.linearRampToValueAtTime(0,stopTime);


        ocilador?.connect(gainNode!);
        gainNode?.connect(ctx!.destination);

        ocilador?.start(startTime);
        ocilador?.stop(stopTime);


    }
    const novaFase = (numFase:number)=>{
        const correta = notas[randomIndex];
    
        const erradas = notas
        .filter(n=>n.nome!=correta.nome)
        .sort(()=>Math.random()-0.5)
        .slice(0,3);

        const todas = [correta,...erradas].sort(()=>Math.random()-0.5);

        setNotaCorreta(correta);
        setAlternativas(todas);
        setFaseAtual(numFase);

        tocarNota(correta.freq)
    }
    const verifica = (btnfreq:number)=>{
        
        if(btnfreq==notaCorreta!.freq) {
            window.alert("Acertou!");
            setAcertos(acertos+1);
        }else{
            window.alert("Errou!");
        }
        if(faseAtual==7) {
            setResultModalVisible(true)
            setAcertos(0);
            setJogoFinalizado(true);

        }else{
            novaFase(faseAtual+1);
        }
    }
    const iniciar = ()=>{
        setJogoFinalizado(false);

        novaFase(1)
    }
    return (
    <div className="flex flex-col justify-center">
        <Link href="/" className="self-start ml-5 mt-5 cursor-pointer font-bold text-2xl">Inicio</Link>
        {!jogoFinalizado&&(
            <h2 className="self-end mr-24 font-bold text-2xl">Fase: {faseAtual}</h2>
        )

        }
        <main className="flex flex-col items-center mt-20">
            <h1 className="text-2xl text-center">Nota Quizz</h1>

            {(!notaCorreta||jogoFinalizado) &&(
                <button onClick={iniciar} 
                className="mt-20 bg-white
                text-orange-400 cursor-pointer 
                p-5 font-bold rounded-sm" 
                 >
                    Iniciar Jogo
                </button>
            )}

            {(notaCorreta&&!jogoFinalizado)&&
            <button className="h-48 w-48 bg-white mt-5 
            font-bold text-orange-400 cursor-pointer"
            onClick={()=>tocarNota()}
            >
                Tocar
            </button>
            }
            {(resultModalVisible)&&(
                <>
                <ResultModal acertos={acertos}/>

                <button 
                className="mt-40 cursor-pointer bg-white text-black font-bold
                p-2 w-28 text-center rounded-sm" 
                onClick={
                    ()=>setResultModalVisible(false)
                }
                >
                    Ok
                </button>

                </>
                
            )}
            <div className="mt-10  grid grid-cols-3 grid-rows-2 ">
                {(notaCorreta&&!jogoFinalizado)&&
                    alternativas.map(opcao=>(
                        <button key={opcao.freq} 
                        className="cursor-pointer m-2 p-2 rounded-sm font-bold bg-red-500"
                        onClick={()=>verifica(opcao.freq)}
                        >
                            {opcao.nome}
                        </button>
                    ))
                }
                
            </div>
        </main>
        
    </div>
    )
}