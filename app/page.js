import ImageBanner from "@/components/ImageBanner";
import Products from "@/components/Products";

export const dynamic = "force-dynamic";

async function getProducts() {
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseURL) return [];

  try {
    const response = await fetch(new URL("/api/products", baseURL));
    if (!response.ok) return [];
    const products = await response.json();
    return Array.isArray(products) ? products : [];
  } catch {
    console.error("CartifyX could not load the catalog.");
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  let planner = null;
  let stickers = [];

  for (const entry of products) {
    const price = entry.prices?.find(item => item.id === entry.default_price);
    if (!Number.isInteger(price?.unit_amount)) continue;
    const product = { ...entry, prices: [price] };
    if (product.name === "Medieval Dragon Month Planner") {
      planner = product;
      continue;
    }
    stickers.push(product);
  }

  return (
    <>
      <ImageBanner available={Boolean(planner && stickers.length)} />
      <section>
        <Products planner={planner} stickers={stickers} />
      </section>
    </>
  );
}
