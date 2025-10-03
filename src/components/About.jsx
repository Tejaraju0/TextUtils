import React from 'react';

const About = () => {
  return (
    <div className="container my-4">
      <h2>About TextUtils</h2>
      <p>
        TextUtils is a simple utility app for analyzing and manipulating your text. You can count words, characters, convert text to uppercase or lowercase, and much more. It's designed to help you work efficiently with text for your daily tasks.
      </p>
      <ul>
        <li>Word and character count</li>
        <li>Text case conversion</li>
        <li>Clear text</li>
        <li>Copy text to clipboard</li>
      </ul>
      <p>
        This app is built using React as part of a learning course on the MERN stack.
      </p>
    </div>
  );
};

export default About;