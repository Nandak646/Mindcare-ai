import { useState, useEffect } from "react";

export default function App() {
  const [selectedMood, setSelectedMood] = useState("");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [history, setHistory] = useState([]);

  const moodMessage = {
    Happy: "Keep spreading positivity and joy 😊",
    Sad: "It’s okay to feel sad sometimes. Take care of yourself 💜",
    Stressed:
      "Take deep breaths and focus on one step at a time 🌸",
    Angry:
      "Pause, breathe, and give yourself a moment to relax 🌿",
  };

  // Fetch history from database
  const fetchHistory = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:5000/history"
      );

      const data = await response.json();

      setHistory(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // AI Chat
  const handleChat = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:5000/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: message,
          }),
        }
      );

      const data = await response.json();

      setReply(
        `Emotion Detected: ${data.emotion} | ${data.response}`
      );

      fetchHistory();

    } catch (error) {
      setReply("Error connecting to backend.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-purple-100">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6 bg-white shadow-md">
        <h1 className="text-3xl font-bold text-purple-700">
          MindCare AI
        </h1>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-6">
        <h1 className="text-6xl font-extrabold text-purple-800">
          MindCare AI
        </h1>

        <p className="mt-8 text-2xl text-gray-700 max-w-3xl mx-auto">
          Human-Centered AI Mental Wellness Companion
        </p>
      </section>

      {/* Mood Tracker */}
      <section className="px-10 py-20">
        <h2 className="text-5xl font-bold text-center text-purple-800 mb-14">
          Daily Mood Tracker
        </h2>

        <div className="flex flex-wrap justify-center gap-6">

          <button
            onClick={() => setSelectedMood("Happy")}
            className="bg-white px-8 py-6 rounded-3xl shadow-xl text-2xl"
          >
            😊 Happy
          </button>

          <button
            onClick={() => setSelectedMood("Sad")}
            className="bg-white px-8 py-6 rounded-3xl shadow-xl text-2xl"
          >
            😔 Sad
          </button>

          <button
            onClick={() => setSelectedMood("Stressed")}
            className="bg-white px-8 py-6 rounded-3xl shadow-xl text-2xl"
          >
            😰 Stressed
          </button>

          <button
            onClick={() => setSelectedMood("Angry")}
            className="bg-white px-8 py-6 rounded-3xl shadow-xl text-2xl"
          >
            😡 Angry
          </button>

        </div>

        {selectedMood && (
          <div className="mt-12 bg-white max-w-3xl mx-auto p-8 rounded-3xl shadow-xl text-center">
            <h3 className="text-3xl font-bold text-purple-700 mb-4">
              Your Mood: {selectedMood}
            </h3>

            <p className="text-xl text-gray-700">
              {moodMessage[selectedMood]}
            </p>
          </div>
        )}
      </section>

      {/* Chatbot */}
      <section className="px-10 py-20 bg-white">
        <h2 className="text-5xl font-bold text-center text-purple-800 mb-14">
          AI Wellness Chatbot
        </h2>

        <div className="max-w-4xl mx-auto bg-purple-50 p-10 rounded-3xl shadow-xl">

          <textarea
            placeholder="Share your feelings here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-5 rounded-2xl border border-gray-300 text-lg"
            rows="5"
          />

          <button
            onClick={handleChat}
            className="mt-6 bg-purple-700 text-white px-8 py-4 rounded-2xl text-xl"
          >
            Send Message
          </button>

          {reply && (
            <div className="mt-10 bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-purple-700 mb-4">
                AI Response
              </h3>

              <p className="text-xl text-gray-700">
                {reply}
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Emotion History */}
      <section className="px-10 py-20">
        <h2 className="text-5xl font-bold text-center text-purple-800 mb-14">
          Emotion History
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {history.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow-xl"
            >
              <h3 className="text-2xl font-bold text-purple-700 mb-3">
                Emotion: {item.emotion}
              </h3>

              <p className="text-gray-700 text-lg">
                {item.message}
              </p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}