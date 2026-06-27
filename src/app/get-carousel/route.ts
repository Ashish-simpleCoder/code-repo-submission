export async function GET(request: Request) {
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
  return new Response(JSON.stringify({ carousalData }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
