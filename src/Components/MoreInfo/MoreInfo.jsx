import { useLoaderData } from 'react-router'

const MoreInfo = () => {

  const moreInformation = useLoaderData()
  console.log(moreInformation);
  
  const {title, category, image, price, description} = moreInformation;
  console.log(title);
  

  return (
    <div className='flex flex-col justify-center items-center pb-10'>
      <h1 className='text-3xl font-semibold mb-8'>{category}</h1>
      <img className='w-[250px] md:w-[350px] pb-5' src={image} alt={image} />
      <p className='pb-3 text-xl font-semibold'>{title}</p>
      <p className='md:w-[800px] px-5'>{description}</p>
      <div className='flex justify-center items-center gap-5'>
        <p className='text-xl font-semibold'>Price: {price}$</p>
      </div>
    </div>
    
  )
}

export default MoreInfo