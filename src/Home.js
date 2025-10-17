import { useLoaderData, Link } from "react-router-dom";

function Home() {
  const { data } = useLoaderData();

  return (
    <ul>
      {data.map((post) => {
        return (
          <li key={post.id}>
            <Link to={`/post/${post.title}`}>{post.title}</Link>
          </li>
        );
      })}
    </ul>
  );
}
export default Home;
