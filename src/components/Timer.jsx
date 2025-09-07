import { useState, useRef } from "react";
import TimerControls from "./TimerControls";
import TimerDisplay from "./TimerDisplay";

const Timer = () => {
    const timeRef = useRef(null);
    const[time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    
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
    }
    return ( 
        <div className="">
            <TimerDisplay time={time}/>
            <TimerControls isRunning={isRunning} onToggle={toggleTimer} onReset={resetTimer} />
        </div>
     );
}
 
export default Timer;