import { useLoaderData } from "react-router-dom";

function Single() {
  const { id, data } = useLoaderData();

  return (
    <div>
      <h1>title</h1>
      <h2>ID:{id}</h2>
      <div>{data.body}</div>
    </div>
  );
}

export default Single;
