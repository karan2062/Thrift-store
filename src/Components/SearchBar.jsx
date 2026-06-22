import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { allShopProducts } from "../data/shopProducts";
import "./SearchBar.css";

const SearchBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    return allShopProducts
      .filter(
        (product) =>
          product.title.toLowerCase().includes(trimmed) ||
          product.description.toLowerCase().includes(trimmed) ||
          product.category.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [query]);

  const openSearch = () => {
    setIsOpen(true);
  };

  const closeSearch = () => {
    setIsOpen(false);
    setQuery("");
  };

  const handleSelect = (productId) => {
    navigate("/shop", { state: { highlight: productId } });
    closeSearch();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (results.length > 0) {
      handleSelect(results[0].id);
    } else if (query.trim()) {
      navigate("/shop");
      closeSearch();
    }
  };

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        closeSearch();
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") closeSearch();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className={`search-bar-wrapper${isOpen ? " open" : ""}`} ref={wrapperRef}>
      <button
        type="button"
        className="search-toggle"
        onClick={() => (isOpen ? closeSearch() : openSearch())}
        aria-label={isOpen ? "Close search" : "Open search"}
        aria-expanded={isOpen}
      >
        🔍
      </button>

      {isOpen && (
        <div className="search-panel">
          <form className="search-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
            />
            <button type="submit" className="search-submit">
              Search
            </button>
          </form>

          {query.trim() && (
            <div className="search-results">
              {results.length > 0 ? (
                <ul>
                  {results.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        className="search-result-item"
                        onClick={() => handleSelect(product.id)}
                      >
                        <img src={product.thumbnail} alt={product.title} />
                        <div className="search-result-info">
                          <span className="search-result-title">{product.title}</span>
                          <span className="search-result-meta">
                            {product.category} · ${product.price}
                          </span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="search-empty">No products found for &ldquo;{query}&rdquo;</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
