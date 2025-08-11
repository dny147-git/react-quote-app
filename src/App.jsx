import { useEffect, useState } from "react";
import "./App.css";
import { FaTwitter } from "react-icons/fa";

function App() {
  const [quotes, setQuotes] = useState([]);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const [fade, setFade] = useState("fade-in");

  const colors = [
    "#FF5733",
    "#33FF57",
    "#3357FF",
    "#F39C12",
    "#9B59B6",
    "#1ABC9C",
    "#E74C3C",
    "#34495E",
    "#2ECC71",
    "#F1C40F",
    "#FF6F61",
    "#6B5B95",
    "#88B04B",
    "#F7CAC9",
    "#92A8D1",
    "#955251",
    "#B565A7",
    "#009B77",
    "#DD4124",
    "#45B8AC",
    "#EFC050",
    "#5B5EA6",
    "#9B2335",
    "#BC243C",
    "#C3447A",
    "#98B4D4",
    "#A2B9B2",
    "#B56576",
    "#6A0572",
    "#AB83A1",
    "#F4A261",
    "#E9C46A",
    "#2A9D8F",
    "#264653",
    "#E76F51",
    "#8ECAE6",
    "#219EBC",
    "#023047",
    "#FFB703",
    "#FB8500",
    "#FFD166",
    "#06D6A0",
    "#118AB2",
    "#073B4C",
    "#EF476F",
    "#8338EC",
    "#3A86FF",
    "#FF006E",
    "#FB5607",
    "#FFBE0B",
  ];

  const fetchQuotes = () => {
    fetch(
      "https://gist.githubusercontent.com/camperbot/5a022b72e96c4c9585c32bf6a75f62d9/raw/e3c6895ce42069f0ee7e991229064f167fe8ccdc/quotes.json"
    )
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data.quotes);
        setQuoteIndex(Math.floor(Math.random() * data.quotes.length));
        setColorIndex(Math.floor(Math.random() * colors.length));
      })
      .catch((err) => console.error("Lỗi khi gọi API:", err));
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleNewQuote = () => {
    setFade("fade-out");
    setTimeout(() => {
      setQuoteIndex(Math.floor(Math.random() * quotes.length));
      setColorIndex(Math.floor(Math.random() * colors.length));
      setFade("fade-in");
    }, 500);
  };

  const currentQuote = quotes[quoteIndex];

  return (
    <div
      style={{
        backgroundColor: colors[colorIndex],
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: "background-color 0.5s ease",
      }}
    >
      <div id="quote-box" className={fade}>
        <p id="text" style={{ color: colors[colorIndex] }}>
          {currentQuote?.quote || "Loading..."}
        </p>
        <p id="author" style={{ color: colors[colorIndex] }}>
          - {currentQuote?.author || ""}
        </p>
        <div style={{ clear: "both" }}></div>
        <div
          style={{
            marginTop: 30,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <a
            href="twitter.com/intent/tweet"
            id="tweet-quote"
            style={{ backgroundColor: colors[colorIndex] }}
            target="_blank"
            rel="noreferrer"
          >
            <FaTwitter size={20} />
          </a>
          <button
            onClick={handleNewQuote}
            style={{ backgroundColor: colors[colorIndex] }}
            id="new-quote"
          >
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
