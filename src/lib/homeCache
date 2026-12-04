import { getRedisClient } from "./redis";

export async function getHomeText() {
  const redis = await getRedisClient();

  const cachedText = await redis.get("home:text");

  if (cachedText) {
    console.log("Redis Cache HIT");
    return JSON.parse(cachedText);
  }

  console.log("Redis Cache MISS");

  const homeText = {
    heading1: "- Home -",
    heading2: "Welcome to INVENTORY",
    introduction: "INVENTORY is a product management system where you can add, view, update and delete products through a simple and user-friendly interface.",
    viewLink: "View Products List",
    viewParagraph: "Browse and manage available products",
    addLink: "Add Product",
    addParagraph: "Add a new product to your inventory"
  };

  await redis.set(
    "home:text",
    JSON.stringify(homeText)
  );

  return homeText;
}