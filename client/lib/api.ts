export async function api(path: string, options: RequestInit = {}) {
  const r = await fetch("/api/" + path, options);
  const data = await r.json();
  if (!r.ok)
    throw Object.assign(
      new Error(data.message || "Something went wrong. Please retry."),
      { code: data.code },
    );
  return data;
}
