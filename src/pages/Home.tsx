import React, { useContext, useEffect, useState } from "react";
import type { PizzaBlockProps } from "../interfaces/PizzaBlockI";
import Categories from "../components/Categories";
import PizzaBlockSkeleton from "../components/PizzaBlock/PizzaBlockSkeleton";
import PizzaBlock from "../components/PizzaBlock/PizzaBlock";
import Sort from "../components/Sort";
import { SearchContext } from "../App";

const Home: React.FC = () => {
  const [fetchedPizza, setFetchedPizza] = useState<PizzaBlockProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const [activeSortOptionIndex, setActiveSortOptionIndex] = useState<number>(0);

  const sortOptions: string[] = ["rating", "price", "title"];
  const { searchQuery } = useContext(SearchContext);
  useEffect(() => {
    async function fetchPizza(): Promise<void> {
      try {
        setIsLoading(true);
        const categoryParam =
          activeCategoryIndex > 0 ? `category=${activeCategoryIndex}` : "";
        const sortParam = `sortBy=${sortOptions[activeSortOptionIndex]}`;
        const searchParam = searchQuery ? `search=${searchQuery}` : "";

        const query = [categoryParam, sortParam, searchParam]
          .filter(Boolean)
          .join("&");

        const res = await fetch(
          `https://68f8970adeff18f212b6a449.mockapi.io/items?${query}`
        );

        const data = await res.json();
        setFetchedPizza(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Ошибка при загрузке пицц:", error);
        setFetchedPizza([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPizza();
  }, [activeCategoryIndex, activeSortOptionIndex, searchQuery]);

  return (
    <div className="container">
      <div className="content__top">
        <Categories
          activeCategoryIndex={activeCategoryIndex}
          setActiveCategoryIndex={setActiveCategoryIndex}
        />
        <Sort
          activeSortOptionIndex={activeSortOptionIndex}
          setActiveSortOptionIndex={setActiveSortOptionIndex}
        />
      </div>
      <h2 className="content__title">Все пиццы</h2>
      <div className="content__items">
        {isLoading
          ? [...new Array(6)].map((_, i) => (
              <PizzaBlockSkeleton key={i}></PizzaBlockSkeleton>
            ))
          : fetchedPizza.map((item: PizzaBlockProps) => (
              <PizzaBlock key={item.id} {...item}></PizzaBlock>
            ))}
        {!isLoading && fetchedPizza.length === 0 && (
          <h2 style={{ textAlign: "center", marginTop: 50 }}>
            Ничего не найдено 😢
          </h2>
        )}
      </div>
    </div>
  );
};

export default Home;
