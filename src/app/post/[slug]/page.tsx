export default async function Post({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const res = await fetch(`http://localhost:3000/get-carousel-id/${slug}`);
  const { matchedCarousel } = await res.json();

  return (
    <div>
      <h1>{params.slug}</h1>
    </div>
  );
}
