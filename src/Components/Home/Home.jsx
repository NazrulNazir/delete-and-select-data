import { Link } from "react-router"

const Home = () => {

  return (
    <div className="min-h-[80vh]">
      <div className="hero bg-base-100 min-h-screen">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Hello there</h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
              quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>

      {/*  Box Office News */}

      <div className="hero bg-base-100 min-h-screen px-5">
        <div className="hero-content flex flex-col lg:flex-row-reverse">
          <img
            src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
            className="max-w-sm rounded-lg shadow-2xl"
          />
          <div>
            <h1 className="text-5xl font-bold text-center lg:text-start">Box Office News!</h1>
            <p className="py-6 text-center lg:text-start lg:w-[650px]">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
              quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            <div className="text-center lg:text-start">
              <button className="btn btn-primary text-center mx-auto">Get Started</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home