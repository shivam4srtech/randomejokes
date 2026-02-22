
'use client'
import { useEffect, useState } from "react";
import { FaAngleRight } from "react-icons/fa6";


export default function Home() {
  const [randomeJoke, setRandomeJoke] = useState({});
  const [showPanchLine, setShowPanchLine] = useState(true);
  const [isLoading, setIsLoading] = useState(false); 
  const URL = 'https://official-joke-api.appspot.com/random_joke';
  const  fetchRandomJoke = async()=>{
    setIsLoading(true);
    try{
        const res = await fetch(URL);
        const data = await res.json()
        setRandomeJoke(data);
        console.log(data);
    }
    catch(err){
          console.err("Failed to fetch", err);
    }
    finally{
      setIsLoading(false); 
    }
    
  }
  useEffect(() =>{
    fetchRandomJoke();
  }, [])
  return (
      <>
         
          {
            isLoading ?
              (
               
                <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-orange-100 p-8 flex flex-col items-center text-center">
                       <div className="animate-pulse text-orange-500">Loading new joke...</div>
                  </div>
                </div>
              )
            : (
                <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-orange-100 p-8 flex flex-col items-center text-center">
                    
                    <div className="mb-4">
                      <div className="relative inline-block">
                        <div className="text-5xl drop-shadow-md">☕</div>
                        <div className="w-12 h-2 bg-gray-200 rounded-full blur-md mx-auto mt-1"></div>
                      </div>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800 mb-4">
                      Random Jokes Generator
                    </h1>

                    <p className="text-lg text-gray-600 font-medium mb-4 min-h-[30px] flex items-center">
                      {randomeJoke.setup}
                    </p>

                    <div className="flex flex-col gap-4 w-full items-center">
                      {
                      showPanchLine?(
                                      <button onClick={() => setShowPanchLine(false)} className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-md active:scale-95">
                                        Show punchline
                                      </button>
                                    ) :
                                    (
                                      <div className='text-center'>
                                          <p className='mb-2'>{randomeJoke.punchline}</p>
                                          <button className='bg-white border border-orange-200 text-orange-900 font-medium py-1 px-6  hover:bg-orange-50 transition duration-200 shadow-sm text-sm' onClick={() => setShowPanchLine(true) }>Hide</button>
                                        </div>
                  
                                    )
                      }
                      
                      
                      <button onClick={fetchRandomJoke} className="bg-white border border-orange-200 text-orange-900 font-medium py-1 px-6 rounded-full hover:bg-orange-50 transition duration-200 flex items-center gap-1 shadow-sm text-sm">
                        Next
                        <FaAngleRight/>

                      </button>
                    </div>

                    <div className="mt-4 text-gray-400 text-xs font-medium tracking-wide">
                    Joke ID: {randomeJoke.id}
                    </div>
                    
                  </div>
                </div>
              )
          }
          
      </>
  );
}
