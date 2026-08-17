import { createResource } from "solid-js";

export default function Home() {
  const [data] = createResource(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return "loaded";
  });
  return <p>{data()}</p>;
}
