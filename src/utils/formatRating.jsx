const formatRating = (r) => "★".repeat(Math.floor(r)) + (r % 1 !== 0 ? "½" : "");
export default formatRating;
