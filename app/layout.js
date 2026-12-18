import "./globals.css";
import "./fanta.css";
import Head from "./head";
import Link from "next/link";
import Cart from "@/components/Cart";
import ProductsProvider from "@/context/ProductContext";

export const metadata = {
  title: "CartifyX",
  description: "Browse developer stickers and the Medieval Dragon Month Planner at CartifyX.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head />
      <body>
        <ProductsProvider>
          <div id="portal" />
          <div id="app">
            <header>
              <div className="header-content">
                <Link href={"/"}>
                  <h1>CartifyX</h1>
                </Link>
                <h5 className="mid-text">Developer stickers and planners</h5>
                <Cart />
              </div>
            </header>

            <main>{children}</main>
            <div className="hr" />

            <footer>
              <nav className="links-container" aria-label="Store">
                <Link href="/">CartifyX</Link>
                <Link href="/cart">Cart</Link>
              </nav>
              <p>
                &copy; Ankit 2025<br />
                Built with Next.js and{" "}
                <a href="https://www.fantacss.smoljames.com">FantaCSS</a>
              </p>
            </footer>
          </div>
        </ProductsProvider>
      </body>
    </html>
  );
}
