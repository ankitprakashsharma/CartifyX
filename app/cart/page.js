"use client";

import { useProducts } from "@/context/ProductContext";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function CartPage() {
  const [checkoutError, setCheckoutError] = useState(false);
  const { cart, handleIncrementProduct } = useProducts();

  // 🛒 Calculate total cost of items in cart
  const total = Object.keys(cart).reduce((acc, curr) => {
    const cartItem = cart[curr];
    const quantity = cartItem.quantity;
    const cost = cartItem.prices[0].unit_amount;
    return acc + cost * quantity;
  }, 0);

  // 🛒 Create checkout session
  async function createCheckout() {
    try {
      const lineItems = Object.keys(cart).map((item) => {
        const cartItem = cart[item];
        return {
          price: cartItem.default_price, // Stripe price_id
          quantity: cartItem.quantity,
        };
      });

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lineItems }),
      });

      const data = await response.json();

      if (!response.ok || !data.url) throw new Error("Checkout unavailable");
      window.location.assign(data.url);
    } catch {
      setCheckoutError(true);
    }
  }

  return (
    <section className="cart-section">
      <h2>Your Cart</h2>
      {Object.keys(cart).length === 0 && <p>You have no items in your cart!</p>}

      <div className="cart-container">
        {Object.keys(cart).map((item, itemIndex) => {
          const itemData = cart[item];
          const itemQuantity = itemData?.quantity;

          const imgName =
            itemData.name === "Medieval Dragon Month Planner"
              ? "planner"
              : itemData.name
                  .replaceAll(" Sticker.png", "")
                  .replaceAll(" ", "_");
          const imgUrl = "/low_res/" + imgName + ".jpeg";

          return (
            <div key={itemIndex} className="cart-item">
              <Image src={imgUrl} width={300} height={300} style={{ height: "auto" }} alt={imgName + "-img"} />
              <div className="cart-item-info">
                <h3>{itemData.name}</h3>
                <p>
                  {itemData.description?.slice(0, 100)}
                  {itemData.description?.length > 100 ? "..." : ""}
                </p>
                <h4>${itemData.prices[0].unit_amount / 100}</h4>
                <div className="quantity-container">
                  <p>
                    <strong>Quantity</strong>
                  </p>
                  <input
                    type="number"
                    value={itemQuantity}
                    min="1"
                    onChange={(e) => {
                      const newValue = parseInt(e.target.value, 10);
                      if (!isNaN(newValue) && newValue > 0) {
                        handleIncrementProduct(
                          itemData.default_price,
                          newValue,
                          itemData,
                          true
                        );
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="checkout-container">
        <h3>Total: ${(total / 100).toFixed(2)}</h3>
        <Link href={"/"}>
          <button>&larr; Continue shopping</button>
        </Link>
        {checkoutError && <p role="alert">Checkout is currently unavailable.</p>}
        <button disabled={!Object.keys(cart).length} onClick={createCheckout}>Checkout &rarr;</button>
      </div>
    </section>
  );
}
