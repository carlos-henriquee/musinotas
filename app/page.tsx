import Link from "next/link";
export default function Home() {
  return (
    <div className="flex justify-center">
      <main className="flex flex-col mt-32">
        <h1 className="text-6xl font-bold text-center">Musinotas</h1>
        <div 
        className=" w-96 h-50 mt-8 flex items-center justify-center"
        >
            <Link href="./notaquizz"
            className="bg-amber-50 
            text-orange-500 font-bold 
            p-2 rounded-sm cursor-pointer 
            hover:bg-transparent hover:border-2 
            hover:border-orange-300 
            hover:text-white"
            >
              Iniciar notaquizz
            </Link>
        </div>
      </main>
    </div>
  );
}
