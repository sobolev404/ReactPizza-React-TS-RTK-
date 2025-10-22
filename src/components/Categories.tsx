import React from "react";

interface CategoriesProps {
  activeCategoryIndex: number;
  setActiveCategoryIndex: (arg: number) => void;
}
const Categories: React.FC<CategoriesProps> = ({
  activeCategoryIndex,
  setActiveCategoryIndex,
}) => {
  const categories: string[] = [
    "Все",
    "Мясные",
    "Вегетарианские",
    "Гриль",
    "Острые",
    "Закрытые",
  ];

  return (
    <div className="categories">
      <ul>
        {categories.map((item, index) => (
          <li
            key={item}
            className={activeCategoryIndex === index ? "active" : ""}
            onClick={() => setActiveCategoryIndex(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;
