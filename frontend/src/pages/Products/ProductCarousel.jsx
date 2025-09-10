// import { Link } from "react-router-dom"; // 1. IMPORT THE LINK COMPONENT
// import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
// import Message from "../../components/Message";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import moment from "moment";
// import { FaBox, FaClock, FaShoppingCart, FaStar, FaStore } from "react-icons/fa";

// const ProductCarousel = () => {
//   const { data: products, isLoading, error } = useGetTopProductsQuery();

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: true,
//     autoplay: true,
//     autoplaySpeed: 3000,
//   };

//   return (
//     <div className="mb-4 w-[40rem]">
//       {isLoading ? null : error ? (
//         <Message variant="danger">
//           {error?.data?.message || error.error}
//         </Message>
//       ) : (
//         <Slider {...settings}>
//           {products.map(
//             ({
//               image, _id, name, price, description, brand, createdAt, numReviews, rating, quantity, countInStock,
//             }) => (
//               // 2. WRAP THE ENTIRE SLIDE IN A LINK
//               <Link to={`/product/${_id}`} key={_id}>
//                 <div>
//                   <img
//                     src={image}
//                     alt={name}
//                     className="w-full rounded-lg object-cover h-[25rem]"
//                   />

//                   <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-6 text-gray-800 p-2">
//                     <div className="space-y-1">
//                       <h2 className="text-2xl font-bold">{name}</h2>
//                       <p className="text-xl font-semibold">$ {price}</p>
//                       <p className="text-gray-500 text-sm">
//                         {description.substring(0, 170)}...
//                       </p>
//                     </div>

//                     <div className="grid grid-cols-2 gap-x-4 mt-4 md:mt-0 text-sm">
//                       <div className="space-y-3">
//                         <h1 className="flex items-center"><FaStore className="mr-2" /> Brand: {brand}</h1>
//                         <h1 className="flex items-center"><FaClock className="mr-2" /> Added: {moment(createdAt).fromNow()}</h1>
//                         <h1 className="flex items-center"><FaStar className="mr-2" /> Reviews: {numReviews}</h1>
//                       </div>
//                       <div className="space-y-3">
//                         <h1 className="flex items-center"><FaStar className="mr-2" /> Rating: {Math.round(rating)}</h1>
//                         <h1 className="flex items-center"><FaShoppingCart className="mr-2" /> Qty: {quantity}</h1>
//                         <h1 className="flex items-center"><FaBox className="mr-2" /> Stock: {countInStock}</h1>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             )
//           )}
//         </Slider>
//       )}
//     </div>
//   );
// };

// export default ProductCarousel;





import { Link } from "react-router-dom";
import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
import Message from "../../components/Message";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import { FaBox, FaClock, FaShoppingCart, FaStar, FaStore } from "react-icons/fa";

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="mb-4 w-[40rem]">
      {isLoading ? null : error ? (
        <Message variant="danger">
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <Slider {...settings}>
          {products?.map(
            ({
              image, _id, name, price, description, brand, createdAt, numReviews, rating, quantity, countInStock,
            }) => (
              // The key is now on the outer div
              <div key={_id}>
                {/* 1. The image is now outside the Link and NOT clickable */}
                <img
                  src={image}
                  alt={name}
                  className="w-full rounded-lg object-cover h-[25rem]"
                />

                {/* 2. The Link now ONLY wraps the details section below */}
                <Link to={`/product/${_id}`}>
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-6 text-gray-800 p-2">
                    <div className="space-y-1">
                      <h2 className="text-2xl font-bold">{name}</h2>
                      <p className="text-xl font-semibold">$ {price}</p>
                      <p className="text-gray-500 text-sm">
                        {description.substring(0, 170)}...
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 mt-4 md:mt-0 text-sm">
                      <div className="space-y-3">
                        <h1 className="flex items-center"><FaStore className="mr-2" /> Brand: {brand}</h1>
                        <h1 className="flex items-center"><FaClock className="mr-2" /> Added: {moment(createdAt).fromNow()}</h1>
                        <h1 className="flex items-center"><FaStar className="mr-2" /> Reviews: {numReviews}</h1>
                      </div>
                      <div className="space-y-3">
                        <h1 className="flex items-center"><FaStar className="mr-2" /> Rating: {Math.round(rating)}</h1>
                        <h1 className="flex items-center"><FaShoppingCart className="mr-2" /> Qty: {quantity}</h1>
                        <h1 className="flex items-center"><FaBox className="mr-2" /> Stock: {countInStock}</h1>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )
          )}
        </Slider>
      )}
    </div>
  );
};

export default ProductCarousel;


                