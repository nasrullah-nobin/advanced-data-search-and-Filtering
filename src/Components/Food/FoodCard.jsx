import Image from "next/image";


const FoodCard = ({filteredFoods,loading}) => {
 
  return (
    <div className="w-full md:max-w-7xl mx-auto">
      {loading ? (
        <div className="min-h-screen text-center bg-base-300">Loading.....</div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {filteredFoods.map((food) => (
            <div key={food.id}>
              <div className="card bg-base-100 w-96 shadow-sm">
                <figure className="px-10 pt-10">
                  <Image
                    width={400}
                    height={400}
                    src={food.image_link}
                    alt={food.dish_name}
                    className="rounded-xl"
                  />
                </figure>
                <div className="card-body items-center text-center">
                  <h2 className="card-title">{food.dish_name}</h2>
                  <p>
                   {food.description}
                  </p>
                  <div className="card-actions">
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FoodCard;
