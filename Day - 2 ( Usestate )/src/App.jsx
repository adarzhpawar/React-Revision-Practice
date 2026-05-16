import React, { useState } from "react";

const App = () => {
    const [num, setnum] = useState(0);
    return (
        <div className="h-screen w-full bg-bg flex items-center justify-center text-white font-space">
            <div className="bg-black gap-10 w-3/4 h-1/2 md:h-1/4 lg:h-1/4 lg:w-160 md:w-120 rounded-2xl flex flex-col lg:flex-row md:flex-row items-center justify-center border border-lime-300">
                <button
                    onClick={() => {
                        setnum(num - 1);
                    }}
                    className="border text-2xl px-4 py-1 rounded-full active:scale-95 transition-all hover:text-lime-300 hover:border-lime-300 ease-in 3s"
                >
                    Decrease
                </button>
                <h1 className="text-8xl text-lime-300">{num}</h1>
                <button
                    onClick={() => {
                        setnum(num + 1);
                    }}
                    className="border text-2xl px-4 py-1 rounded-full active:scale-95 transition-all hover:text-lime-300 hover:border-lime-300 ease-in 3s"
                >
                    Increase
                </button>
            </div>
        </div>
    );
};

export default App;
