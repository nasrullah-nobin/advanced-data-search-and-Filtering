"use client";

import FoodCard from "./FoodCard";
import React, { useEffect, useState } from "react";
import NotFound from "../../app/NotFound";
const Food = () => {
  const [loading, setLoading] = useState(false);
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [searchInp, setSearchInp] = useState([]);
  
  const fetchFoods  =async () => {
    setLoading(true);
    const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods')
    const data = await res.json();
    setTimeout(() => {
      setFoods(data.data);
      setFilteredFoods(data.data)
      setLoading(false);
    }, 1500);
  };
  useEffect(() => {
    fetchFoods();
  }, []);

  const handleFilter = (value) => {
    if (!value) {
      setFilteredFoods(foods);
      NotFound()
      return;
    }

    const filteredItem = foods.filter((item) => item.category === value);
    setFilteredFoods(filteredItem);

    // }  if (value === "Italian") {
    //   filtered = foods.filter((item) => item.category === "Italian");
    // }  if (value === "South Asian") {
    //   filtered = foods.filter((item) => item.category === "South Asian");
    // }  if (value === "Fast Food") {
    //   filtered = foods.filter((item) => item.category === "Fast Food");
    // }  if (value === "Japanese") {
    //   filtered = foods.filter((item) => item.category === "Japanese");
    // }  if (value === "Dessert") {
    //   filtered = foods.filter((item) => item.category === "Dessert");
    // }
  };
  const handleSearch= ()=> {
    const isExist = (foods.filter(item => item.dish_name.includes(searchInp)));
    if(!isExist)return NotFound()

    if(isExist){
      setFilteredFoods(isExist)
      return
    }

  }
  return (
    <div className="py-10">
      <h1 className="text-4xl font-bold text-center">
        Discover Delicious Foods 🍔
      </h1>

      <div className="w-full max-w-3xl mx-auto p-4">
        <div className="flex items-center gap-3 border rounded-xl p-2 shadow-sm bg-white">
          {/* Search Input */}
          <input
          value={searchInp}
          onChange={(e)=> setSearchInp(e.target.value)}
            type="text"
            placeholder="Search your favorite food..."
            className="flex-1 px-4 py-2 outline-none text-sm"
          />

          {/* Search Button */}
          <button onClick={handleSearch} className="px-5 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition">
            Search
          </button>

          {/* Filter Dropdown */}
          <select
            onChange={(e) => handleFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg text-sm outline-none"
          >
            <option value="">All Categories</option>
            <option value="dish">Dish</option>
            <option value="burger">Burger</option>
            <option value="biriyani">Biriyani</option>
            <option value="beverage">Beverage</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>
      </div>
      <FoodCard filteredFoods={filteredFoods} loading={loading}></FoodCard>
    </div>
  );
};

export default Food;
