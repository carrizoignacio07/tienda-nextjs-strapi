import { query } from "./strapi";

const { STRAPI_URL } = process.env;

export function getHomeInfo() {
  return query("home?populate=cover").then((res) => {
    const { title, description, cover } = res.data;
    const image = `${STRAPI_URL}${cover.url}`;
    return { title, description, image };
  });
}
