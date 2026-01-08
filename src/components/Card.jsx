

function Card({image}){
    return (
      <div className="border-2 ">
        <img className="  h-[250px]" src={image.src} alt="" />
        <h2>{image.label}</h2>
        <p>{image.description}</p>
      </div>
    );
    
}

export default Card;