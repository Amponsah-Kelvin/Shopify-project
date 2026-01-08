import Card from "./Card";

function ImageCard(){

    const images = [
      {
        id: 1,
        src: "https://cdn.shopify.com/b/shopify-brochure2-assets/4f40535cf7d14b8acf660db59210cf5e.png?originalWidth=640&originalHeight=380",
        label: "World's best checkout",
        description:
          "Fast, flexible, and converts 15% better than other platforms, on average",
      },
      {id: 2,
        src: "https://cdn.shopify.com/b/shopify-brochure2-assets/528da6ade6449e40e8d6d06426934b7d.png",
        label: "Built-in AI tools",
        description: "Get more than with AI functionality that's built into every store"
      },
      {id: 3,
        src: "https://cdn.shopify.com/b/shopify-brochure2-assets/8f6a2d3265162c013e9b54753b2a3f0d.png?originalWidth=1280&originalHeight=760",
        label: "Fast, reliable hosting",
        description: "Our 99.9% uptime keeps your store running smoothly, day and night."
      }
    ];

    return (
      <section className=" bg-[#000000] pt-10 text-white rounded-tl-4xl rounded-tr-4xl">
        <h2 className="pl-26 text-5xl pt-20 pb-10">
          Smarter selling starts here
        </h2>
        <div className=" flex gap-8 p-20">
          {images.map((image) => (
            <Card key={image.id} image={image} />
          ))}
        </div>
        <p className="text-3xl pl-20 w-[900px] font-sans">
          "Every Shopify plan comes with unlimited storage... and products,
          which mans Shopify scales beautifully as your business grows."
        </p>
        <h2 className="pl-20 pt-10 text-xl pb-20">
            Forbes
            <br/> Janette Novak - Advisor
        </h2>
      </section>
    );
}

export default ImageCard