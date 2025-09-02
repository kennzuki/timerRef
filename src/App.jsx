import TimerControls from "./components/TimerControls";
import TimerDisplay from "./components/TimerDisplay";

function App() {
  return <main className="flex min-h-screen flex-col items-center justify-center bg-white">
    <h1 className="text-3xl font-bold text-black">TIMER</h1>
    <TimerDisplay/>
    <TimerControls/>
  </main>;
}

export default App;
