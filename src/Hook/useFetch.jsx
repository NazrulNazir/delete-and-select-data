import React, { useEffect, useState } from 'react'

const useFetch = (url) => {
const [data, setData]  = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


useEffect(()=> {
    setLoading(true)
    fetch(url)
      .then(res => res.json())
      .then((apiData )=> {
        setData(apiData)
        setLoading(false)
        setError(null)
      })
      .catch((error)=> {
          setError(error)
          setData(null)
    })
},[])


  return {data, loading, error}
}

export default useFetch