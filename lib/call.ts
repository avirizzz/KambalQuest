/** POST/PATCH JSON. Resolves to null when it worked, else the error text. */
export async function call(url: string, method: string, body: unknown) {
  const res = await fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return res.ok ? null : (await res.text()) || "Something went wrong";
}

export const getJson = (url: string) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
