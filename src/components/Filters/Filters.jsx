import { categories } from "../../data";
import Category from "./Category/Category";
import Search from "./Search/Search";
import Sorting from "./Sorting/Sorting";

export default function Filters({
  handleChange,
  activeCategory,
  setActiveCategory,
  sorting,
  handleSorting
}) {
  return (
    <div
      className="filters"
      style={{
        display: "flex",
        gap: "2rem",
        alignItems: "center",
        marginBottom: "2rem",
      }}
    >
      <Search handleChange={handleChange} />
      <div className="categories" style={{
          display:'flex',
          gap:'1rem'
      }}>
        <Category
          name={"Все товары"}
          handleClick={() => setActiveCategory(0)}
          isActive={activeCategory==0?true:false}
        />
        {categories.map((category) => {
          return (
            <Category
              key={category.id}
              name={category.name}
              handleClick={() => setActiveCategory(category.id)}
              isActive={activeCategory==category.id?true:false}
            />
          );
        })}
      </div>
      <Sorting sorting={sorting} handleSorting={handleSorting}/>
    </div>
  );
}
