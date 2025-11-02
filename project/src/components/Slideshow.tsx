import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react';

interface Destination {
  id: number;
  name: string;
  description: string;
  image: string;
  duration: string;
  highlights: string[];
}

const destinations: Destination[] = [
  {
    id: 1,
    name: "AUSTRALIA",
    description: "Experience the diverse landscapes from the Outback to the Great Barrier Reef",
    image: "https://images.pexels.com/photos/552785/pexels-photo-552785.jpeg?auto=compress&cs=tinysrgb&w=1200",
    duration: "14 Days",
    highlights: ["Sydney Opera House", "Great Barrier Reef", "Uluru", "Melbourne"]
  },
  {
    id: 2,
    name: "ICELAND",
    description: "Discover the land of fire and ice with stunning northern lights and geysers",
    image: "https://images.pexels.com/photos/994605/pexels-photo-994605.jpeg?auto=compress&cs=tinysrgb&w=1200",
    duration: "10 Days",
    highlights: ["Northern Lights", "Blue Lagoon", "Golden Circle", "Glacier Hiking"]
  },
  {
    id: 3,
    name: "JAPAN",
    description: "Journey through ancient temples, modern cities, and cherry blossoms",
    image: "https://images.pexels.com/photos/2929906/pexels-photo-2929906.jpeg?auto=compress&cs=tinysrgb&w=1200",
    duration: "12 Days",
    highlights: ["Mount Fuji", "Tokyo Skyline", "Kyoto Temples", "Cherry Blossoms"]
  },
  {
    id: 4,
    name: "NORWAY",
    description: "Explore dramatic fjords, midnight sun, and pristine wilderness",
    image: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200",
    duration: "8 Days",
    highlights: ["Norwegian Fjords", "Aurora Borealis", "Lofoten Islands", "Bergen"]
  },
  {
    id: 5,
    name: "NEW ZEALAND",
    description: "Adventure through Middle-earth landscapes and pristine nature",
    image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200",
    duration: "16 Days",
    highlights: ["Milford Sound", "Hobbiton", "Southern Alps", "Queenstown"]
  }
];

const Slideshow: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % destinations.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying]);

  useEffect(() => {
    // Randomly show and hide destination cards
    const cardInterval = setInterval(() => {
      const randomCards = destinations
        .map((_, index) => index)
        .filter((index) => index !== currentSlide)
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.floor(Math.random() * 3) + 1);
      
      setVisibleCards(randomCards);
      
      setTimeout(() => {
        setVisibleCards([]);
      }, 3000);
    }, 4000);

    return () => clearInterval(cardInterval);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % destinations.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + destinations.length) % destinations.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Animated Universe Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 opacity-30">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 2 + 2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Slide Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Main Content Area */}
          <div className="flex-1 relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <div
                className="flex transition-transform duration-1000 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {destinations.map((destination, index) => (
                  <div key={destination.id} className="min-w-full relative">
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      {/* Content Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <h1 className="text-6xl font-bold text-white mb-4 tracking-wider">
                          {destination.name}
                        </h1>
                        <p className="text-xl text-white/90 mb-6 max-w-2xl">
                          {destination.description}
                        </p>
                        <div className="flex items-center gap-6 text-white/80">
                          <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            <span>{destination.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5" />
                            <span>{destination.highlights.length} Highlights</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Destination Cards */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 space-y-4">
            {visibleCards.map((cardIndex) => {
              const destination = destinations[cardIndex];
              return (
                <div
                  key={destination.id}
                  className="w-64 p-4 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 shadow-xl animate-fade-in-up cursor-pointer hover:bg-white/15 transition-all duration-300"
                  onClick={() => goToSlide(cardIndex)}
                  style={{
                    animationDelay: `${Math.random() * 0.5}s`
                  }}
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {destination.name}
                  </h3>
                  <p className="text-white/70 text-sm mb-3">
                    {destination.description.slice(0, 80)}...
                  </p>
                  <div className="flex justify-between items-center text-white/60 text-xs">
                    <span>{destination.duration}</span>
                    <span>{destination.highlights.length} Places</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-20">
        <button
          onClick={prevSlide}
          className="p-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 text-white hover:bg-white/30 transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex gap-2">
          {destinations.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-white'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="p-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 text-white hover:bg-white/30 transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Horizontal Thumbnail Navigation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex gap-3 p-4 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
          {destinations.map((destination, index) => (
            <button
              key={destination.id}
              onClick={() => goToSlide(index)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                index === currentSlide
                  ? 'border-white shadow-lg scale-110'
                  : 'border-white/30 hover:border-white/60'
              }`}
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
              {index === currentSlide && (
                <div className="absolute inset-0 bg-white/20 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slideshow;