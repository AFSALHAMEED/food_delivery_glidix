import React from "react";
import { Item, SearchInput } from "./components";
import { useProduct } from "./hooks";

export const Products = () => {
  const {
    query,
    setSearchQuery,
    allCategories,
    toggleFilter,
    setCategory,
    category,
    availableTypes,
    type,
    setType,
    currentItems,
    currentPage,
    setCurrentPage,
    totalPages,
    addToCart,
  } = useProduct();

  return (
    <div className=" bg-[#ecdad7]">
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="min-w-72 bg-white p-4 pl-6 lg:pl-12 rounded-r-xl my-4">
          <SearchInput query={query} setSearchQuery={setSearchQuery} />

          <div className="pl-5 py-3 mt-4 bg-[#ecdad7] rounded-xl">
            <h5 className=" mb-4">Categories</h5>
            <div className="flex flex-col gap-2 text-sm font-light">
              {allCategories.map((cate) => (
                <label
                  key={cate}
                  className="flex gap-2 text-sm font-medium text-gray-50"
                >
                  <input
                    type="checkbox"
                    onChange={(e) => toggleFilter(e.target.value, setCategory)}
                    value={cate}
                    checked={category.includes(cate)}
                    className="w-3"
                  />
                  {cate}
                </label>
              ))}
            </div>
          </div>
          <div className="pl-5 py-3 mt-4 bg-[#ecdad7] rounded-xl">
            <h5 className="mb-4">Types </h5>
            <div className="flex flex-col gap-2 text-sm font-light">
              {availableTypes.map((item) => (
                <label
                  key={item}
                  className="flex gap-2 text-sm font-medium text-gray-50"
                >
                  <input
                    type="checkbox"
                    value={item}
                    checked={type.includes(item)}
                    className="w-3"
                    onChange={(e) => toggleFilter(e.target.value, setType)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="max-sm:px-10 sm:pr-10 bg-white px-4 rounded-l-xl my-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6">
            {currentItems.map((item) => (
              <Item key={item._id} product={item} addToCart={addToCart} />
            ))}
          </div>
          <div className="flex justify-center flex-wrap mt-14 mb-10 gap-4">
            <button
              className={`py-1 px-3 rounded-2xl bg-[tomato] ${
                currentPage === 1 && "opacity-50 cursor-not-allowed"
              }`}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`py-1 px-3 rounded-2xl ${
                  currentPage === index + 1
                    ? "bg-orange-300 text-pink-50 "
                    : "bg-gray-300/50"
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              className={`py-1 px-3 rounded-2xl bg-[tomato]  ${
                currentPage === totalPages && "opacity-50 cursor-not-allowed"
              }`}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
