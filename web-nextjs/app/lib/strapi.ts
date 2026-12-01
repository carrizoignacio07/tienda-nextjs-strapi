declare const process: {
  env: {
    STRAPI_URL?: string;
    STRAPI_TOKEN?: string;
  };
};

const { STRAPI_URL, STRAPI_TOKEN } = process.env;

export async function query(url: string) {
  "use cache";
  const res = await fetch(`${STRAPI_URL}/api/${url}`, {
    headers: {
      Authorization: `Bearer ${STRAPI_TOKEN}`,
    },
  });
  const data = await res.json();
  return data;
}
