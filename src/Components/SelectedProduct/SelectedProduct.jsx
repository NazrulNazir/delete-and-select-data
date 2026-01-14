import React from 'react'

const SelectedProduct = ({onSelected}) => {
  return (
    <div className=''>
        <select onChange={e => onSelected(e.target.value)
        } defaultValue="Product Catagury" className="select select-secondary">
            <option value={''}>All</option>
            <option value={"men's clothing"}>Men's clothing</option>
            <option value={"jewelery"}>Jewelery</option>
            <option value={"electronics"}>Electronics</option>
            <option value={"women's clothing"}>Women's clothing</option>
        </select>
    </div>
  )
}

export default SelectedProduct