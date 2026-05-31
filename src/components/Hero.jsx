function Hero() {
  return (
    <div className="relative h-[60vh] flex items-center justify-center bg-black text-white">
      
      <img
        src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
        alt="Cinema Background"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      <div className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-7xl font-bold text-red-500 mb-6">
          CineMatch AI
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
          Discover movies you'll love using AI-powered recommendations,
          ratings, reviews, and personalized suggestions.
        </p>

        <button
  onClick={() => {
    document
      .getElementById("recommendations")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }}
  className="bg-red-600 hover:bg-red-700 transition px-8 py-2 mt-4 rounded-lg font-bold"
>
  Explore Movies
</button>
      </div>

    </div>
  );
}

export default Hero;