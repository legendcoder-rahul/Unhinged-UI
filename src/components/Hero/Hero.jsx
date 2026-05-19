const Hero = ({ images }) => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-16 max-w-7xl mx-auto gap-12" id="hero-section">
      <div className="flex-1 max-w-xl text-left md:text-left flex flex-col justify-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
          Delicious Meals Delivered to Your Doorstep
        </h1>
        <p className="text-gray-500 text-lg mb-8 max-w-md">
          Experience the best food from top-rated restaurants, delivered fresh and fast.
        </p>
        <div className="flex items-center bg-white border-2 border-gray-200 rounded-full p-2 max-w-md shadow-sm hover:shadow-md transition-shadow">
          <span className="text-orange-500 ml-4 mr-2 text-xl">📍</span>
          <input type="text" placeholder="Enter your delivery address" className="bg-transparent border-none outline-none flex-1 text-sm text-gray-700" id="delivery-address-input" />
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors" id="find-food-btn">Find Food</button>
        </div>
      </div>
      <div className="flex-1 w-full max-w-lg grid grid-cols-2 gap-3 relative animate-[wiggle_10s_ease-in-out_infinite]">
        {/* Floating stickers for Chaos */}
        <div className="absolute -top-6 -left-6 z-10 bg-yellow-400 text-black font-black text-xs px-3 py-1 rounded-full rotate-[-15deg] shadow-lg">So Delicious!</div>
        <div className="absolute -bottom-4 -right-4 z-10 bg-blue-500 text-white font-black text-xs px-3 py-1 rounded-full rotate-[10deg] shadow-lg animate-pulse">100% Real Food</div>
        
        {images.slice(0, 3).map((item, idx) => (
          <img 
            key={item.id} 
            src={item.img} 
            alt={item.alt} 
            className={`w-full h-full object-cover rounded-2xl shadow-lg transition-transform hover:scale-105 hover:-rotate-2 ${idx === 2 ? 'col-span-2 h-40 object-cover' : 'h-48'}`} 
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
