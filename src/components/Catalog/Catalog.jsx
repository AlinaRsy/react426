import Card from "./Card/Card";
import s from "./Catalog.module.css";
import { products } from "../../data";
import { useState } from "react";
import Filters from "../Filters/Filters";
export default function Catalog() {
  let [search, setSearch] = useState("");
  let [activeCategory, setActiveCategory] = useState(0);
  let [sorting, setSorting] = useState('default');
  let filteredProducts = sortProducts(sorting, products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
    && (product.categoryId == activeCategory || activeCategory==0)
  ));
  function sortProducts(sorting, products){
    switch(sorting){
      case 'toMax': return [...products].sort((a,b)=>a.price-b.price);
      case 'toMin': return [...products].sort((a,b)=>b.price-a.price);
      default : return products;
    }
  }
  return (
    <section className={s.catalog}>
      <div className="container">
        <div className={s.catalog__inner}>
          <h2 className={s.title}>Каталог</h2>
          <Filters
            handleChange={(e) => setSearch(e.target.value)}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            sorting={sorting}
            handleSorting={((e)=>setSorting(e.target.value))}
          />
          <div className={s.row}>
            {filteredProducts.length ? (
              filteredProducts.map((product) => {
                return <Card key={product.id} {...product} />;
              })
            ) : (
              <p>Не найдено товаров по запросу "{search}"</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
