import Stripe from "stripe";

export async function GET() {
  if (!process.env.STRIPE_SECRET_KEY) {
    return Response.json({ error: "Catalog unavailable" }, { status: 503 });
  }
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    // all the active products from stripe
    const products = await stripe.products.list({ active: true });

    // fetch all the prices that are active
    const prices = await stripe.prices.list({ active: true });

    // combine the products and their associated prices
    const combinedData = products.data.map((product) => {
      const productPrices = prices.data.filter((price) => {
        return price.product === product.id;
      });

      return {
        ...product,
        prices: productPrices.map((price) => {
          return {
            id: price.id,
            unit_amount: price.unit_amount,
            currency: price.currency,
            recurring: price.recurring,
          };
        }),
      };
    });

    // send the combined data as JSON
    return Response.json(combinedData);
  } catch {
    return Response.json({ error: "Failed to fetch data from stripe" });
  }
}
