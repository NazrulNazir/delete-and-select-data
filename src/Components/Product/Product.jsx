// import { useState } from 'react';
import { Link } from 'react-router';

const Product = ({product, onDelete}) => {

  const {category, price, image, title} = product;

  // const [del, onDelete] = useState(null)

  // const delBtn = product.filter(id => product.id !== id)
  
  
  
  
  return (
    <div className='flex justify-center items-center flex-col border border-gray-600 rounded-md py-6 px-2'>
      <h1 className='text-3xl font-semibold mb-8'>{category}</h1>
      <img className='w-[250px] md:w-[350px] h-[250px] md:h-[350px] pb-5' src={image} alt={image} />
      <p className='pb-3'>{title}</p>
      <div className='flex justify-center items-center gap-5'>
        <p className='text-xl font-semibold'>Price: {price}$</p>
        <Link to={`/products/${product.id}`} className='border border-gray-600 hover:bg-neutral hover:shadow-[0px_0px_6px_rgba(219,222,211,0.2)] px-8 py-1 rounded-md font-semibold'>MoreInfo..</Link> 
        <button className='btn btn-success text-black' onClick={()=> onDelete(product.id)}>Delete</button>
      </div>
    </div>
  )

}

export default Product