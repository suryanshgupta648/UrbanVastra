import { useNavigate } from "react-router-dom";
import "./productPagecss/ProductPage.css";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={()=>navigate(`/product/${5}`)}
      className="productCard w-full flex flex-col bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out"
    >
      <div className="h-64 w-full bg-gray-50 overflow-hidden">
        <img
          className="w-full h-full object-cover object-top mix-blend-multiply"
          src={product.image}
          alt={product.title}
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
            <h3 className="font-semibold text-gray-900 text-base mb-1 truncate">{product.brand}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 min-h-[40px]">
            {product.title}
            </p>
        </div>

        <div className="mt-auto pt-4 flex items-center space-x-2">
          <p className="font-bold text-gray-900">{product.selling_price}</p>
          <p className="text-sm line-through text-gray-400">{product.price}</p>
          <p className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md ml-auto">
            {product.disscount}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
