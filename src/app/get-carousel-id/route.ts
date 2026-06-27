export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const carousalData = [
    {
      id: 1,
      category: "Photography",
      short_description: "Some dummy text.",
      full_description: "Some dummy text.",
      image: "/1.avif",
    },
    {
      id: 2,
      category: "Photography",
      short_description: "Some dummy text.",
      full_description: "Some dummy text.",
      image: "/2.avif",
    },
    {
      id: 3,
      category: "Photography",
      short_description: "Some dummy text.",
      full_description: "Some dummy text.",
      image: "/3.avif",
    },
    {
      id: 4,
      category: "Photography",
      short_description: "Some dummy text.",
      full_description: "Some dummy text.",
      image: "/4.avif",
    },
  ];
  console.log({ slug });
  const matchedCarousel =
    carousalData.find((carousel) => Number(slug) == carousel.id) ?? {};

  return new Response(JSON.stringify({ a: 1 }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
