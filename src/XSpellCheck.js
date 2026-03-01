import React, { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example"
};

function XSpellCheck() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    if (value.trim() === "") {
      setSuggestion("");
      return;
    }

    const words = value.split(/\s+/);

    let found = "";

    for (let word of words) {
      const lowerWord = word.toLowerCase();

      if (customDictionary[lowerWord]) {
        found = customDictionary[lowerWord];
        break;
      }
    }

    setSuggestion(found);
  };

  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>

      <textarea
        placeholder="Enter text..."
        value={text}
        onChange={handleChange}
        className="textbox"
      />

      {suggestion && (
        <p className="suggestion">
          Did you mean: {suggestion}?
        </p>
      )}
    </div>
  );
}

export default XSpellCheck;