import { query, strapiMedia } from "./strapi";

export function getHomeInfo() {
  return query("home?populate=cover").then((res) => {
    const { title, description, cover } = res.data;
    const image = strapiMedia(cover?.url);
    return { title, description, image };
  });
}
