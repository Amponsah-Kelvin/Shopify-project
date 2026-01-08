

function Body(){
    return (
      <div className="flex justify-between w-[88%] mx-auto pt-24">
        <div>
          <span className="text-5xl font-serif w-80 block leading-12">
            Start an online store for free
          </span>
          <h2 className="block w-150 pt-5 text-[22px] opacity-50">
            Shopify is the all-in-one platform to build, run and grow your
            online boutique. Start free, then get 3 months for $1/month
          </h2>
          <span>
            <label for="email"></label>
            <input
              className="bg-white text-black w-full py-2 rounded-2xl mt-4 pl-3"
              autoComplete="email"
              type="email"
              id="email"
              placeholder="Enter your email address"
            ></input>
          </span>
          <h2 className="mt-5 bg-black text-white py-4 w-full rounded-4xl hover:bg-[#3d3c3c] transition-all duration-100 ease-in-out cursor-pointer text-center font-bold">
            Start free trial
          </h2>
          <h2 className="opacity-50 mt-5">
            You agree to receive Shopify marketing emails
          </h2>
          <p className="mt-20 text-2xl">
            Powering millions of businesses online
          </p>
        </div>
        <div>
          <img className="w-[500px]"
            src="https://cdn.shopify.com/b/shopify-brochure2-assets/ae3bb5026b18f6e9246facb6adaba75e.png?originalWidth=1680&originalHeight=1260"
            alt="an image of fruit juices and fruits"
          />
        </div>
      </div>
    );
}

export default Body