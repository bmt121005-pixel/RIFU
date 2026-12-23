export default function ApiStatus() {
  return (
    <main className="page">
      <a href="/">← Home</a>
      <section className="hero">
        <h1>API Health Check</h1>
        <p>Backend health endpoint: <code>http://localhost:4000/api/health</code></p>
        <p>নতুন ট্যাবে URL-টি খুলে API response দেখুন।</p>
        <a href="http://localhost:4000/api/health">Open API Health</a>
      </section>
    </main>
  );
}
