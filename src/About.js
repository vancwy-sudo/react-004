import { Form } from "react-router-dom";

function About() {
  return (
    <Form method="post" action="/thank-you">
      <h1>About Us</h1>
      <hr />
      <lable for="name">Name</lable>
      <input type="text" id="name" name="name" placeholder="Your name" />
      <hr />
      <label for="message">Message</label>
      <textarea id="message" name="message"></textarea>
      <hr />
      <label fro="connect">How do you know us?</label>

      <select id="connect" name="connect">
        <option value="">-Please select-</option>
        <option value="social media">social media</option>
        <option value="website">website</option>
        <option value="advertisement">advertisement"</option>
      </select>

      <hr />
      <input type="checkbox" id="newsletter" name="newsletter" />
      <label for="newsletter">Receive our Newsletter?</label>
      <hr />
      <input type="submit" value="Submit" />
    </Form>
  );
}
export default About;
