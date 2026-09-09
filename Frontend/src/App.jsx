import { useState } from "react";
import "prismjs/themes/prism-tomorrow.css";
import EditorImport from "react-simple-code-editor";
import Prism from "prismjs";
import Markdown from "react-markdown";
import axios from "axios";
import "./App.css";

const Editor = EditorImport.default ?? EditorImport;

function App() {
  const [code, setCode] = useState(`write your code`);
  const [review, setReview] = useState(``);

  async function reviewCode() {
    try {
      const response = await axios.post(
        "http://localhost:3000/ai/get-review",
        { code }
      );
      setReview(response.data);
    } catch (error) {
      console.error("Review error:", error);
    }
  }

  return (
    <>
      <main>
        <div className="left">
          <button
            onClick={reviewCode}
            className="review"
          >
            Review
          </button>

          <div className="code">
            <Editor
              value={code}
              onValueChange={(code) => setCode(code)}
              highlight={(code) =>
                Prism.highlight(
                  code,
                  Prism.languages.javascript,
                  "javascript"
                )
              }
              padding={10}
              style={{
                fontFamily: '"Fira Code", "Fira Mono", monospace',
                fontSize: 16,
                lineHeight: 1.6,
                width: "100%",
                minHeight: "100%",
                outline: "none",
              }}
            />
          </div>
        </div>

        <div className="right">
          <Markdown>{review}</Markdown>
        </div>
      </main>
    </>
  );
}

export default App;
