declare const process: {
  env: {
    STRAPI_URL?: string;
    STRAPI_TOKEN?: string;
  };
};

const { STRAPI_URL, STRAPI_TOKEN } = process.env;

export function strapiMedia(url: string | null | undefined) {
  if (!url) return null;

  if (/^https?:\/\//.test(url)) return url;

  const base = (STRAPI_URL ?? "http://localhost:1337").replace(/\/$/, "");
  const path = url.startsWith("/") ? url : `/${url}`;

  return `${base}${path}`;
}

export async function query(url: string) {
  "use cache";

  const res = await fetch(`${STRAPI_URL}/api/${url}`, {
    headers: {
      Authorization: `Bearer ${STRAPI_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Strapi error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
