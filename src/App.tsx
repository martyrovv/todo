import "./App.css";
import { useEffect, useState } from "react";

type Data = {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
};

const itemHeight = 80;
const windowHeight = 800;

function App() {
  const [data, setData] = useState<Data[]>([]);
  const [value, setValue] = useState("");
  const [scrollTop, setScrollTop] = useState(0);
  const [startRange, setStartRange] = useState<number | undefined>();
  const [endRange, setEndRange] = useState<number | undefined>();
  const [isSorted, setIsSorted] = useState(false);
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = startIndex + Math.ceil(windowHeight / itemHeight);

  useEffect(() => {
    async function getData() {
      const data = await fetch("https://jsonplaceholder.typicode.com/comments");
      const res = await data.json();
      setData(res);
    }
    getData();
  }, []);

  const filteredName = data.filter((comment) => {
    return comment.name.toLowerCase().includes(value.toLowerCase());
  });

  const showComments = (
    isSorted ? [...filteredName].reverse() : filteredName
  ).slice(startRange - 1, endRange);

  return (
    <>
      <div className="name-input">
        Search by name: {""}
        <input
          type="text"
          placeholder="Write a name..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <div className="range-posts-input">
          Show posts from:{" "}
          <input
            type="number"
            value={startRange}
            onChange={(e) => setStartRange(Number(e.target.value))}
          />
          To:{" "}
          <input
            type="number"
            value={endRange}
            onChange={(e) => setEndRange(Number(e.target.value))}
          />
        </div>
      </div>
      <button
        style={{
          margin: "0.5rem",
          padding: "0.5rem",
          borderRadius: "10px",
          cursor: "pointer",
        }}
        onClick={() => setIsSorted(!isSorted)}
      >
        Sort comments
      </button>

      <div
        style={{ height: windowHeight, overflowY: "auto" }}
        onScroll={(e) => {
          setScrollTop(e.currentTarget.scrollTop);
        }}
      >
        <div
          style={{
            paddingTop: startIndex * itemHeight,
            paddingBottom: (showComments.length - endIndex) * itemHeight,
          }}
          className="list-container"
        >
          {showComments.slice(startIndex, endIndex).map((item) => (
            <div
              key={item.id}
              style={{ height: itemHeight }}
              className="card-container"
            >
              <h2>Name: {item.name}</h2>
              <p>Email: {item.email}</p>
              <p>Body: {item.body}</p>
              <br />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
