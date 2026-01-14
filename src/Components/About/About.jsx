import useFetch from "../../Hook/useFetch"

const About = () => {
  // const [data, setData] = useState(null)

  // useEffect(()=> {
  //   fetch('https://randomuser.me/api/')
  //     .then(res=> res.json())
  //     .then(apiData=> setData(apiData))
  // },[])

  const {data, loading, error} = useFetch('https://randomuser.me/api/')

  const user = data.results?.[0];

  if(loading) return (
    <div className="flex justify-center">
      <span className="loading loading-dots loading-xl"></span>
    </div>
  )
  if(error) return <h1>Something went wrong.</h1>


  return (
    <div className="flex flex-col justify-center items-center min-h-[80vh]">
      <h2 className="text-blue-400">{user?.name.first} {user?.name.last}</h2>
      <img src={user?.picture.large} className="my-5" alt="" />
      <p>{user?.email}</p>
    </div>
  )
}

export default About
