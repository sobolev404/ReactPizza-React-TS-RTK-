import React from "react";

import { setActiveCategoryIndex } from "../redux/slices/filterSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

const Categories: React.FC = ({}) => {
  const dispatch = useAppDispatch();
  const setCategory = (index: number) => {
    dispatch(setActiveCategoryIndex(index));
  };
  const activeCategoryIndex = useAppSelector(
    (state) => state.filter.activeCategoryIndex
  );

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
            onClick={() => setCategory(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;
