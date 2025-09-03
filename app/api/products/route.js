import Stripe from "stripe";
import "../../../envConfig";

const API_KEY = process.env.STRIPE_SECRET_KEY;
const stripe = new Stripe(API_KEY);

export async function GET(request) {
  try {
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
  } catch (error) {
    console.error("Error fetching data from stripe:", error);
    return Response.json({ error: "Failed to fetch data from stripe" });
  }
}
