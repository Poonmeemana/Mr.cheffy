/* แสดงรายการวัตถุดิบ พร้อมระบบ Dropdown Autocomplete และ Input Validation */
import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBasketShopping,
  faPlus,
  faCircleExclamation
} from "@fortawesome/free-solid-svg-icons";
import { AVAILABLE_INGREDIENTS } from "../data/ingredients";

export default function Ingredient({ ingredient, setIngredient }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // กรองรายการวัตถุดิบที่ตรงกับคำค้นหา และยังไม่ได้ถูกเลือก
  const trimmed = input.trim().toLowerCase();
  const suggestions = trimmed
    ? AVAILABLE_INGREDIENTS.filter(
        (item) =>
          item.toLowerCase().includes(trimmed) && !ingredient.includes(item)
      ).slice(0, 6)
    : [];

  // ตรวจจับการคลิกภายนอก Dropdown เพื่อปิด
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // เมื่อผู้ใช้พิมพ์ ให้เคลียร์ error หากเริ่มพิมพ์ใหม่
  function handleInputChange(e) {
    const val = e.target.value;
    setInput(val);
    setActiveIndex(-1);
    setIsOpen(true);

    const checkTrimmed = val.trim().toLowerCase();
    if (ingredient.includes(checkTrimmed)) {
      setError(`"${checkTrimmed}" is already in your ingredients!`);
    } else {
      setError("");
    }
  }

  // ฟังก์ชันเพิ่มวัตถุดิบลงรายการ
  function addIngredient(name) {
    const itemToAdd = (name || input).trim().toLowerCase();

    if (!itemToAdd) {
      setError("Please enter an ingredient name.");
      return;
    }

    if (ingredient.includes(itemToAdd)) {
      setError(`"${itemToAdd}" is already in your ingredients!`);
      return;
    }

    setIngredient([...ingredient, itemToAdd]);
    setInput("");
    setError("");
    setIsOpen(false);
    setActiveIndex(-1);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }

  // ลบวัตถุดิบ
  function onRemove(name) {
    setIngredient(ingredient.filter((item) => item !== name));
  }

  // ล้างรายการทั้งหมด
  function onClearAll() {
    setIngredient([]);
  }

  // จัดการการกดคีย์บอร์ด (Arrow Up, Down, Enter, Escape)
  function handleKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < suggestions.length) {
        addIngredient(suggestions[activeIndex]);
      } else {
        addIngredient();
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  }

  return (
    <div className="space-y-6 my-7 mx-auto max-w-4xl px-4 sm:px-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700 shadow-sm">
            <FontAwesomeIcon icon={faBasketShopping} className="text-xl" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-green-800 sm:text-2xl">
              Your Ingredients
            </h2>
            <p className="text-sm text-gray-500">
              Add ingredients from your kitchen or select from suggestions.
            </p>
          </div>
        </div>

        {ingredient.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs text-red-500 hover:text-red-700 underline font-medium transition cursor-pointer"
          >
            Clear all ({ingredient.length})
          </button>
        )}
      </div>

      {/* Input Box & Dropdown Container */}
      <div ref={containerRef} className="relative">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              placeholder="e.g. egg, chicken, pork, rice..."
              onChange={handleInputChange}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleKeyDown}
              className={`w-full px-4 py-3 text-base sm:text-lg border rounded-xl shadow-sm outline-none transition ${
                error
                  ? "border-amber-500 focus:ring-2 focus:ring-amber-200"
                  : "border-gray-300 focus:border-green-600 focus:ring-2 focus:ring-green-100"
              }`}
            />

            {/* Quick Clear icon inside input */}
            {input && (
              <button
                type="button"
                onClick={() => {
                  setInput("");
                  setError("");
                  inputRef.current?.focus();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 text-sm cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => addIngredient()}
            disabled={!input.trim()}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 transition shadow-md cursor-pointer"
          >
            <FontAwesomeIcon icon={faPlus} />
            <span>Add</span>
          </button>
        </div>

        {/* Validation Error Message */}
        {error && (
          <div className="flex items-center gap-2 mt-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
            <FontAwesomeIcon icon={faCircleExclamation} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Autocomplete Dropdown */}
        {isOpen && trimmed && suggestions.length > 0 && (
          <ul className="absolute left-0 right-0 sm:right-auto sm:w-full top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-30 divide-y divide-gray-50">
            <li className="px-4 py-2 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Suggested ingredients in database:
            </li>
            {suggestions.map((item, index) => (
              <li
                key={item}
                onClick={() => addIngredient(item)}
                className={`flex items-center justify-between px-4 py-3 text-gray-800 cursor-pointer transition ${
                  index === activeIndex
                    ? "bg-green-100 text-green-900 font-semibold"
                    : "hover:bg-green-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="capitalize">{item}</span>
                </div>
                <span className="text-xs text-green-700 bg-green-100 px-2 py-0.5 rounded-md flex items-center gap-1 font-medium">
                  <FontAwesomeIcon icon={faPlus} className="text-[10px]" /> Add
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>


      {/* User's Selected Ingredients Chips */}
      {ingredient.length > 0 && (
        <div className="pt-2">
          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
            In your kitchen ({ingredient.length}):
          </div>
          <ul className="flex flex-wrap gap-2.5 list-none p-0">
            {ingredient.map((item) => (
              <li
                key={item}
                className="group flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full text-sm font-medium text-green-900 shadow-xs transition hover:bg-green-100"
              >
                <span className="capitalize">{item}</span>
                <button
                  type="button"
                  onClick={() => onRemove(item)}
                  title={`Remove ${item}`}
                  className="flex h-5 w-5 items-center justify-center rounded-full text-green-700 hover:bg-red-500 hover:text-white transition cursor-pointer text-xs"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}