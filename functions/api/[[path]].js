// Any /api address that does not exist returns a clear "not found" instead of the home page.
export async function onRequest() {
  return new Response(JSON.stringify({ success: false, message: "Not found" }), {
    status: 404,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}
