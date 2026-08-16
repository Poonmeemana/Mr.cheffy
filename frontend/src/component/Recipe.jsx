import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLeaf,
    faClock,
    faEye,
    faArrowRight,
    faBookmark,
} from "@fortawesome/free-solid-svg-icons";

export default function Recipe({ recipe }) {

  if (!recipe || recipe.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 my-7 ">
      {recipe.map((item) => (
        <section
          key={item.id}
          className="group overflow-hidden rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          {/* Header */}
          <div className="mb-5 flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-green-800">
                {item.title}
              </h2>

              <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-500">
                <FontAwesomeIcon icon={faLeaf} />
                Match {(item.score * 100).toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="overflow-hidden rounded-2xl">
            <img
              src={item.image}
              alt={item.title}
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
            />
          </div>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-500">
              <FontAwesomeIcon icon={faClock} />
              <span>{item.cookTime} min</span>
            </div>

            <Link
              to={`/recipe/${item.id}`}
              className="flex items-center gap-2 font-semibold text-green-600 transition hover:gap-3"
            >
              See Recipe
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </section>
      ))}
    </div>
  )
}