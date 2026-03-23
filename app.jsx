const { useState, useEffect } = React;

const MOODS = [
  { id: 'great', label: 'Great', color: '#10B981', textColor: 'text-emerald-700', ntfyMsg: "feeling Great! 😁❤️", icon: (
    <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="45" fill="#10B981"/><circle cx="33" cy="40" r="5" fill="#1a1a1a"/><circle cx="67" cy="40" r="5" fill="#1a1a1a"/><path d="M30 65 Q50 85 70 65" stroke="#1a1a1a" strokeWidth="6" strokeLinecap="round" fill="none"/></svg>
  )},
  { id: 'good', label: 'Good', color: '#84CC16', textColor: 'text-lime-700', ntfyMsg: "feeling Good. 🙂", icon: (
    <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="45" fill="#84CC16"/><circle cx="33" cy="40" r="5" fill="#1a1a1a"/><circle cx="67" cy="40" r="5" fill="#1a1a1a"/><path d="M35 65 Q50 75 65 65" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" fill="none"/></svg>
  )},
  { id: 'okay', label: 'Okay', color: '#FBBF24', textColor: 'text-amber-700', ntfyMsg: "feeling Okay. 😐", icon: (
    <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="45" fill="#FBBF24"/><circle cx="33" cy="40" r="5" fill="#1a1a1a"/><circle cx="67" cy="40" r="5" fill="#1a1a1a"/><line x1="35" y1="65" x2="65" y2="65" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round"/></svg>
  )},
  { id: 'sad', label: 'Sad', color: '#FB923C', textColor: 'text-orange-700', ntfyMsg: "feeling a bit Sad. 😕", icon: (
    <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="45" fill="#FB923C"/><circle cx="33" cy="40" r="5" fill="#1a1a1a"/><circle cx="67" cy="40" r="5" fill="#1a1a1a"/><path d="M35 70 Q50 60 65 70" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" fill="none"/></svg>
  )},
  { id: 'bad', label: 'Bad', color: '#F87171', textColor: 'text-red-700', ntfyMsg: "feeling Bad. ☹️", icon: (
    <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="45" fill="#F87171"/><circle cx="33" cy="40" r="5" fill="#1a1a1a"/><circle cx="67" cy="40" r="5" fill="#1a1a1a"/><path d="M30 75 Q50 55 70 75" stroke="#1a1a1a" strokeWidth="6" strokeLinecap="round" fill="none"/></svg>
  )},
  { id: 'awful', label: 'Awful', color: '#991B1B', textColor: 'text-red-900', ntfyMsg: "feeling Awful/Distressed! 😭🆘", icon: (
    <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="45" fill="#991B1B"/><circle cx="33" cy="40" r="5" fill="#ffffff"/><circle cx="67" cy="40" r="5" fill="#ffffff"/><path d="M30 75 Q50 55 70 75" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none"/><circle cx="33" cy="48" r="3" fill="#60a5fa" opacity="0.8"/><circle cx="67" cy="48" r="3" fill="#60a5fa" opacity="0.8"/></svg>
  )}
];

function App() {
  const [status, setStatus] = useState('idle'); // idle, loading, success
  const [selectedMood, setSelectedMood] = useState(null);
  const [timer, setTimer] = useState(0);
  const [lastCheckIn, setLastCheckIn] = useState(() => {
    const saved = localStorage.getItem('last_checkin');
    return saved ? JSON.parse(saved) : null;
  });

  const handleMoodSelect = async (mood) => {
    if (status !== 'idle') return;
    
    setStatus('loading');
    setSelectedMood(mood);
    
    const topicName = "checkin-v2-99281"; 
    
    try {
      const response = await fetch(`https://ntfy.sh/${topicName}`, {
        method: "POST",
        body: `Mom checked in and is ${mood.ntfyMsg}`,
        headers: {
          "Title": `Safety Check-In: ${mood.label}`,
          "Tags": mood.id === 'awful' ? "warning,skull,sos" : "white_check_mark,heart"
        }
      });
      
      if (response.ok) {
        const now = new Date();
        const checkInData = {
          time: now.toLocaleString(),
          mood: mood.label,
          moodColor: mood.textColor
        };
        localStorage.setItem('last_checkin', JSON.stringify(checkInData));
        setLastCheckIn(checkInData);
        setStatus('success');
        setTimer(15);
      } else {
        alert("Notification failed to send. Please try again.");
        setStatus('idle');
      }
    } catch (error) {
      console.error(error);
      alert("Network error. Please check your connection.");
      setStatus('idle');
    }
  };

  useEffect(() => {
    let interval;
    if (status === 'success' && timer > 0) {
      interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (timer === 0 && status === 'success') {
      setStatus('idle');
      setSelectedMood(null);
    }
    return () => clearInterval(interval);
  }, [status, timer]);

  return (
    <div className="glass-container fade-in shadow-2xl">
      {status === 'success' ? (
        <div className="animate-message py-10">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Check-in Successful!</h2>
          <p className="text-lg text-gray-500 mb-8">
            Notification sent: <span className={`font-semibold ${selectedMood.textColor}`}>{selectedMood.label}</span>
          </p>
          <div className="text-sm text-gray-400">
            Resetting in {timer} seconds...
          </div>
        </div>
      ) : (
        <>
          <header className="mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-3">How are you feeling, Mom?</h1>
            <p className="text-gray-500 text-lg">Your daily check-in helps us know you're doing well.</p>
          </header>

          <div className="mood-grid">
            {MOODS.map(mood => (
              <button
                key={mood.id}
                onClick={() => handleMoodSelect(mood)}
                disabled={status === 'loading'}
                className={`
                  mood-btn group relative flex flex-col items-center 
                  ${status === 'loading' ? 'opacity-40 cursor-not-allowed' : ''}
                `}
              >
                <div className={`
                  w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-4
                  transition-transform duration-300
                `}>
                  {mood.icon}
                </div>
                <span className={`font-semibold text-sm sm:text-base ${mood.textColor} transition-all duration-300`}>
                  {mood.label}
                </span>
              </button>
            ))}
          </div>

          {status === 'loading' && (
            <div className="mt-8 text-blue-600 font-medium animate-pulse">
              Sending your daily check-in...
            </div>
          )}

          {lastCheckIn && status === 'idle' && (
            <div className="mt-10 pt-6 border-t border-gray-100 text-sm text-gray-500 fade-in">
              <p>Last check-in: <span className="font-semibold text-gray-700">{lastCheckIn.time}</span></p>
              <p>Status: <span className={`font-semibold ${lastCheckIn.moodColor}`}>{lastCheckIn.mood}</span></p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
