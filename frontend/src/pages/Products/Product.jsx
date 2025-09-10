import { Link } from "react-router-dom";
import Rating from "./Ratings";

const Product = ({ product }) => {
  return (
    <div className="w-full max-w-sm bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded-lg"
        />
        <div className="mt-4">
          <Link to={`/product/${product._id}`}>
            <h2 className="text-lg font-semibold text-gray-800 hover:text-pink-600 truncate">
              {product.name}
            </h2>
          </Link>
          <div className="flex justify-between items-center mt-2">
            <span className="text-xl font-bold text-pink-600">
              ${product.price}
            </span>
            <Rating value={product.rating} text={`${product.numReviews} reviews`} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
