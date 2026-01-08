import Marquee from "react-fast-marquee";


function Slideshow(){
    return (
      <div className=" flex items-center mt-10 mb-20">
        <Marquee direction="right" speed={30}>
          <div>
            <img 
              src="https://cdn.shopify.com/b/shopify-brochure2-assets/bb1480775c17a84b2787e71d4b8b5c72.svg"
              alt=""
            />
          </div>
          <div>
            <img
              src="https://cdn.shopify.com/b/shopify-brochure2-assets/2075ad1e1e60e6fa121f54a1bfe4185c.svg"
              alt=""
            />
          </div>
          <div>
            <img
              src="https://cdn.shopify.com/b/shopify-brochure2-assets/f000a563db2c785b97ea90a1a2695c1e.svg"
              alt=""
            />
          </div>
          <div>
            <img
              src="https://cdn.shopify.com/b/shopify-brochure2-assets/4a6ab9bbbf33ac29cf1747e48492a14e.svg"
              alt=""
            />
          </div>
          <div>
            <img
              src="https://cdn.shopify.com/b/shopify-brochure2-assets/d7d665c21caba6bf4e58aea093f60a0c.svg"
              alt=""
            />
          </div>
          <div>
            <img
              src="https://cdn.shopify.com/b/shopify-brochure2-assets/ea0fba11cd0b0a8221a77893385d4b6c.svg"
              alt=""
            />
          </div>
        </Marquee>
      </div>
    );
}

export default Slideshow