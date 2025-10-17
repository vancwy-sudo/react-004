import { useActionData } from "react-router-dom";

function ThankYou() {
  const actionData = useActionData();

  if (!actionData) {
    return <h1>Error</h1>;
  }

  return (
    <div>
      <h1>
        Thank {actionData.name}! <br />
        you for contacting us!
      </h1>
      <h2>message: {actionData.message}</h2>
      <h3>checbox: {actionData.newsletter}</h3>
    </div>
  );
}

export default ThankYou;
