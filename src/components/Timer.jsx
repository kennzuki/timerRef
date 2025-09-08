import { useState,useEffect, useRef } from "react";
import TimerControls from "./TimerControls";
import TimerDisplay from "./TimerDisplay";

const Timer = () => {
    const timeRef = useRef(null);
    const [time, setTime] = useState(() => {
        return Number(localStorage.getItem('time') || 0)
    });
    const [isRunning, setIsRunning] = useState(false);

      useEffect(() => {
    localStorage.setItem('time', time);
  }, [time]);
    
    const toggleTimer = () => {
        if(isRunning) {
            clearInterval(timeRef.current);
        } else {
            timeRef.current = setInterval(() => {
                setTime((prevState)=>prevState + 1);
            }, 1000);
        }
        setIsRunning(!isRunning);
    
    }

    const resetTimer = () => {
        clearInterval(timeRef.current);
        setIsRunning(false);
        setTime(0);
        localStorage.removeItem('time');
    }
    return ( 
        <div className="">
            <TimerDisplay time={time}/>
            <TimerControls isRunning={isRunning} onToggle={toggleTimer} onReset={resetTimer} />
        </div>
     );
}
 
export default Timer;