
// import { Link } from "react-router-dom";
// import HeartIcon from "./HeartIcon";

// const SmallProduct = ({ product }) => {
//   return (
//     // Card is now smaller (w-64) and more compact
//     <div className="w-64 bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
//       <div className="relative">
//         {/* Image height reduced significantly for a shorter card */}
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-32 object-cover"
//         />
//         <HeartIcon product={product} />
//       </div>

//       {/* Padding reduced */}
//       <div className="p-3">
//         <Link to={`/product/${product._id}`}>
//           <div className="flex justify-between items-center">
//             {/* Font size is smaller and right margin adjusted */}
//             <h2 className="text-base font-semibold text-gray-800 truncate mr-2">
//               {product.name}
//             </h2>
//             <span className="bg-pink-100 text-pink-800 text-xs font-medium px-2 py-0.5 rounded-full dark:bg-pink-900 dark:text-pink-300">
//               ${product.price}
//             </span>
//           </div>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default SmallProduct;

import { Link } from "react-router-dom";
import HeartIcon from "./HeartIcon";

const SmallProduct = ({ product }) => {
  return (
    // Card is now smaller (w-64) and more compact - Added m-3 for gapping
    <div className="w-64 bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 m-3">
      <div className="relative">
        {/* Image height reduced significantly for a shorter card */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-32 object-cover"
        />
        <HeartIcon product={product} />
      </div>

      {/* Padding reduced */}
      <div className="p-3">
        <Link to={`/product/${product._id}`}>
          <div className="flex justify-between items-center">
            {/* Font size is smaller and right margin adjusted */}
            <h2 className="text-base font-semibold text-gray-800 truncate mr-2">
              {product.name}
            </h2>
            <span className="bg-pink-100 text-pink-800 text-xs font-medium px-2 py-0.5 rounded-full dark:bg-pink-900 dark:text-pink-300">
              ${product.price}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default SmallProduct;
