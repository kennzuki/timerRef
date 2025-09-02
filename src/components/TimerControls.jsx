const TimerControls = () => {
    return ( 
        <div className="flex gap-4 place-items-center mt-6">
            <buttons className="py-2 px-4 bg-green-600 rounded-2xl" >start</buttons>
            <buttons className="py-2 px-4 bg-red-600 rounded-2xl">reset</buttons>
        </div>
     );
}
 
export default TimerControls;