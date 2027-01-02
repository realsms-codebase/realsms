import React, { useState } from "react";
import "../styles/purchase-logs.css";

const htmlToText = (html = "") => {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return (doc.body.textContent || "").trim();
};

const ProductDescription = ({ description = "" }) => {
  const [expanded, setExpanded] = useState(false);

  const text = htmlToText(description);
  const isLong = text.length > 500;

  return (
    <div className="accszone-product-description">
      <p>
        {expanded || !isLong
          ? text
          : `${text.slice(0, 500)}...`}
      </p>

      {isLong && (
        <button
          type="button"
          className="accszone-read-more"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Read Less" : "Read More"}
        </button>
      )}
    </div>
  );
};

export default ProductDescription;
