import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
  setLoading(true);
  setAnswer("");

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/ask?question=${encodeURIComponent(question)}`
    );

    const data = await response.json();
    setAnswer(data.answer);
  } catch (error) {
    console.error(error);
    setAnswer("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div>
      <h1>AI Test App</h1>

      <input
        type="text"
        placeholder="Ask something..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={askAI} disabled={loading}>
  {loading ? "Thinking..." : "Ask AI"}
</button>

      {answer && (
        <div>
          <h2>AI Answer:</h2>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default App;