export const instant = false;
import React, { Suspense } from "react";
import Input from "./components/Input";
import Loading from './../posts/loading';

export default async function MealsPage({ searchParams }) {
  const query = await searchParams;
  console.log(query);
  const getMealData = async () => {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query.search}`,
      );
      const data = await res.json();
      return data.meals || []
    } catch (error) {
      [];
    }
  };

  const meals = await getMealData();
  return (
    <div className="flex flex-col  justify-center gap-5 p-6 items-center ">
      <Input></Input>
      <div className="flex flex-wrap justify-center items-center gap-6 ">
        <Suspense fallback={"Loading"}>
          {meals.map((singleMeal) => {
          return (
            <div key={singleMeal.idMeal}>
<div   className="border w-20 h-20 flex justify-center items-center rounded duration-300 bg-blue-500  text-white cursor-pointer hover:bg-blue-700" >
              <p>{singleMeal.strMeal}</p>
            </div>
            </div>
            
          );
        })}
        </Suspense>
      </div>
    </div>
  );
}
