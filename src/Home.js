import { useLoaderData } from "react-router-dom";

function Home() {
  const { data } = useLoaderData();

  return (
    <ul>
      {data.map((post) => {
        return <li key={post.id}>{post.title}</li>;
      })}
    </ul>
  );
}
export default Home;
