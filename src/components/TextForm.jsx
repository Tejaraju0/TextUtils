import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const wordsCount = text.trim().match(/\b\w+\b/g)?.length || 0;
  const characterCount = text.replace(/\s/g, '').length;

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText)
  }

  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText)
  }

  

  const alternateCase = (text) => {
    let newtext2 = text.toLowerCase().split('');
    for (let i=0; i < newtext2.length; i+=2){
      newtext2[i] = newtext2[i].toUpperCase();
    }
    return newtext2.join('');
  }

  const handleAltClick = () => {
    let newText = alternateCase(text);
    setText(newText)
  }

  const handleClearClick = () => {
    let newText = '';
    setText(newText)
  }

  const handleOnChange = (event) => {
    setText(event.target.value)
  }

  const handleCopyText = () => {
    if (characterCount === 0) {
      alert("No text to copy");
      return;
    }
    else {
      navigator.clipboard.writeText(text);
      alert("Text Copied to Clipboard");
    }
    
  }

  return (
    <>
      <div className="container" style={{color: props.mode === 'dark'? 'white':'black'}} >
        <h2>{props.heading}</h2>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            placeholder="Enter Text Here"
            id="myBox"
            rows="6"
          ></textarea>
        </div>
        <button className="btn btn-primary mx-3" onClick={handleUpClick}>
          Convert to Uppercase
        </button>
        <button className="btn btn-primary mx-3" onClick={handleLowClick}>
          Convert to Lowercase
        </button>
        <button className="btn btn-primary mx-3" onClick={handleAltClick}>
          Convert to Alternatecase
        </button>
        <button className="btn btn-primary mx-3" onClick={handleCopyText}>
          Copy Text
        </button>
        <button className="btn btn-primary mx-3" onClick={handleClearClick}>
          Clear Text
        </button>
      </div>
      <div className="container my-3" style={{color: props.mode === 'dark'? 'white':'black'}}>
        <h2>Your Text Summary</h2>
        <p>{wordsCount} words and {characterCount} characters</p>
        <p>This text takes {0.008 * wordsCount} minutes to read. </p>
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </>
  );
}
