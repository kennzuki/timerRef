import { useEffect, useRef } from "react";


const TimerControls = ({ onToggle, isRunning, onReset }) => {
    const startRef = useRef(null);
  useEffect(() => {
    if (startRef.current) {
      startRef.current.focus();
    }
  }, []);
    return ( 
        <div className="flex gap-4 place-items-center mt-6">
            <buttons ref={startRef} onClick={onToggle} className="py-2 px-4 bg-green-600 rounded-xl cursor-pointer" >{isRunning?'pause':'start'}</buttons>
            <buttons onClick={onReset} className="py-2 px-4 bg-red-600 rounded-2xl cursor-pointer">reset</buttons>
        </div>
     );
}
 
export default TimerControls;