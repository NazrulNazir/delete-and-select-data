
import React, { useState } from 'react'
import { useLoaderData } from 'react-router'
import Product from '../Product/Product'
import SelectedProduct from '../SelectedProduct/SelectedProduct'

const Products = () => {

  const allProducts = useLoaderData()

  const [items, setItems] = useState(allProducts);

  const onDelete = (id)=> {
    setItems(items.filter( item => item.id !== id))
  }

  const [selectCategory, setSelectCategory] = useState('')

  const onSelected = (data)=> {
    setSelectCategory(data)
  }


  const getSelectedProduct = selectCategory ? items.filter((items) => items.category === selectCategory ) : items;

  
  if(!items) return <h1>Loading...</h1>
  

  return (
    <div className='px-6 md:px-10 z-0'>
      <SelectedProduct onSelected = {onSelected}/>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5 mt-5'>
        {
          getSelectedProduct.map(product => 
          <Product product = {product} onDelete = {onDelete} key={product.id} >
          </Product>)
        }
      </div>
    </div>
  )
}

export default Products