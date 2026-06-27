import Carousel from "./components/Carousel";

export default async function Home() {
  const res = await fetch("http://localhost:3000/get-carousel");
  const { carousalData } = await res.json();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <Carousel data={carousalData} />
    </div>
  );
}
