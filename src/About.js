import { useState } from "react";

function About() {
  const [connect, setConnect] = useState("");
  const [newsletter, setNewsletter] = useState("");

  return (
    <div>
      <h1>About Us</h1>
      <hr />
      <lable for="name">Name</lable>
      <input type="text" id="name" placeholder="Your name" />
      <hr />
      <label for="message">Message</label>
      <textarea id="message"></textarea>
      <hr />
      <label fro="connect">How do you know us?</label>

      <select
        id="connect"
        value={connect}
        onChange={(e) => {
          setConnect(e.target.value);
        }}
      >
        <option value="">-Please select-</option>
        <option value="social media">social media</option>
        <option value="website">website</option>
        <option value="advertisement">advertisement"</option>
      </select>
      <h3>{connect}</h3>
      <hr />
      <input
        type="checkbox"
        id="newsletter"
        onChange={(e) => {
          setNewsletter(e.target.checked);
        }}
        checked={newsletter}
      />
      <label for="newsletter">Receive our Newsletter?</label>
      <h3>{newsletter ? "true" : "false"}</h3>
    </div>
  );
}
export default About;
