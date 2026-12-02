import Greeting from "./components/Greeting";
import ProductCard from "./components/ProductCard";
import PriceTag from "./components/PriceTag";

export default function Page() {
  return (
    <main className="store">
      <h1>My Product Store</h1>

      {/* TODO: once Greeting takes a `name` prop, pass one here:
          <Greeting name="Shopper" /> */}

      <Greeting name="Riddhima" />

      <div className="cards">
        {/* TODO: reuse ProductCard at least TWICE with DIFFERENT data.
            Remember: numbers and booleans are passed in braces.
            <ProductCard title="Keyboard" price={49} inStock={true} />
            <ProductCard title="Mouse"    price={25} inStock={false} /> */}
      <PriceTag amount={999} />

      <ProductCard
        title="Mechanical Keyboard"
        price={1499}
        inStock={true}
      />

      <ProductCard
        title="Wireless Mouse"
        price={799}
        inStock={false}
      />

      </div>
    </main>
  );
}

