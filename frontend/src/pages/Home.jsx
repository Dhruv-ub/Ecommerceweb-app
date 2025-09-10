// import { Link, useParams } from "react-router-dom";
// import { useGetProductsQuery } from "../redux/api/productApiSlice";
// import Loader from "../components/Loader";
// import Message from "../components/Message";
// import Header from "../components/Header";
// import Product from "./Products/Product";

// const Home = () => {
//   const { keyword } = useParams();
//   const { data, isLoading, isError } = useGetProductsQuery({ keyword });

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {!keyword ? <Header /> : null}
//       {isLoading ? (
//         <Loader />
//       ) : isError ? (
//         <Message variant="danger">
//           {isError?.data.message || isError.error}
//         </Message>
//       ) : (
//         <div className="max-w-6xl mx-auto px-4 py-8">
//           <div className="flex justify-between items-center mb-8">
//             <h1 className="text-4xl font-bold text-gray-800">
//               Special Products
//             </h1>
//             <Link
//               to="/shop"
//               className="bg-pink-600 text-white font-bold rounded-full py-2 px-8 hover:bg-pink-700 transition-colors"
//             >
//               Shop
//             </Link>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {data.products.map((product) => (
//               <div key={product._id}>
//                 <Product product={product} />
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Home;




import { Link, useParams } from "react-router-dom";
import { useGetProductsQuery } from "../redux/api/productApiSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Header from "../components/Header";
import Product from "./Products/Product";

const Home = () => {
  const { keyword } = useParams();
  const { data, isLoading, isError } = useGetProductsQuery({ keyword });

  return (
    // Changed to a slightly cleaner background color
    <div className="min-h-screen bg-slate-50">
      {/* THIS IS THE AREA THAT HAS BEEN FIXED */}
      {!keyword ? (
        // Added a container to center the Header and give it proper spacing
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Header />
        </div>
      ) : null}

      {isLoading ? (
        <Loader />
      ) : isError ? (
        <Message variant="danger">
          {isError?.data.message || isError.error}
        </Message>
      ) : (
        // --- THIS "SPECIAL PRODUCTS" SECTION IS UNTOUCHED ---
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">
              Special Products
            </h1>
            <Link
              to="/shop"
              className="bg-pink-600 text-white font-bold rounded-full py-2 px-8 hover:bg-pink-700 transition-colors"
            >
              Shop
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.products.map((product) => (
              <div key={product._id}>
                <Product product={product} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;