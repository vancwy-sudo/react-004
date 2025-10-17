import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const req = await fetch("https://");
    const data = await req.json();
    setPosts(data);
  };

  return (
    <div>
      <h1>This is the Home</h1>
      <Link to="/about">About</Link>
    </div>
  );
}
export default Home;
