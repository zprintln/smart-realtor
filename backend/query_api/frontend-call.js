const res = await fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Find me a modern home in San Francisco under $1M." })
  });
  const data = await res.json();
  console.log(data.answer);
  