import { Categories } from "./components/Categories";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">My title</h1>
      <Hero></Hero>
      <Categories></Categories>
    </>
  );
}
