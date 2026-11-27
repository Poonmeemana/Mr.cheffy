import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faClock,
  faArrowRight,
  faUtensils,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";

export default function Recipe({
  recipe,
  isSearch = false,
  onResetSearch,
  loadingAll = false,
}) {
  if (loadingAll && !isSearch) {
    return (
      <div className="mx-auto mt-12 flex min-h-60 w-full max-w-4xl flex-col items-center justify-center text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-600 border-t-transparent"></div>
        <p className="mt-4 text-gray-500 font-medium">Loading recipes...</p>
      </div>
    );
  }

  if (recipe === null) {
    return null;
  }

  if (recipe.length === 0 && isSearch) {
    return (
      <div className="mx-auto mt-12 flex min-h-70 w-full max-w-4xl flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white px-6 py-12 text-center shadow-lg">
        <h1 className="text-2xl font-semibold text-red-500">
          Cannot find recipe
        </h1>

        <p className="mt-3 max-w-md text-gray-500">
          We couldn't find any recipes with the ingredients you have. Try adding
          different ingredients or check your spelling.
        </p>

        {onResetSearch && (
          <button
            onClick={onResetSearch}
            className="mt-6 flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white shadow-md hover:bg-green-700 transition cursor-pointer"
          >
            <FontAwesomeIcon icon={faRotateLeft} />
            Show All Recipes
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="my-8">
      {/* Section Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {isSearch
              ? `Search Results (${recipe.length})`
              : `All Recipes (${recipe.length})`}
          </h2>
          <p className="text-sm text-gray-500">
            {isSearch
              ? "Recipes matched with your ingredients, sorted by relevance"
              : "Explore all recipes or add ingredients above to find matches"}
          </p>
        </div>

        {isSearch && onResetSearch && (
          <button
            onClick={onResetSearch}
            className="flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 transition cursor-pointer self-start sm:self-auto"
          >
            <FontAwesomeIcon icon={faRotateLeft} />
            Show all recipes
          </button>
        )}
      </div>

      {/* Recipe Cards Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {recipe.map((item) => {
          const id = item.id || item._id;
          return (
            <section
              key={id}
              className="group overflow-hidden rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between"
            >
              {/* Header */}
              <div>
                <div className="mb-4 flex items-start justify-between">
                  <h3 className="text-2xl font-bold text-green-800 line-clamp-1">
                    {item.title}
                  </h3>
                </div>

                <div className="mb-4">
                  {item.score !== undefined ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-semibold text-red-500">
                      <FontAwesomeIcon icon={faLeaf} />
                      Match {item.score}%
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3.5 py-1.5 text-xs font-semibold text-green-700">
                      <FontAwesomeIcon icon={faUtensils} />
                      {item.ingredients?.length || 0} ingredients
                    </span>
                  )}
                </div>

                {/* Image */}
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500&q=80";
                    }}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between pt-2 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <FontAwesomeIcon icon={faClock} />
                  <span>{item.cookTime} min</span>
                </div>

                <Link
                  to={`/recipe/${id}`}
                  className="flex items-center gap-2 font-semibold text-green-600 transition hover:gap-3 text-sm"
                >
                  See Recipe
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
