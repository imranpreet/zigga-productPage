import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ShoppingCart, CheckCircle, Shield, Truck, ChevronDown, ArrowRight, Maximize2, X, Award, Heart, Share2, ChevronUp, MessageCircle, CreditCard, RefreshCw, ArrowLeft, MapPin, BookOpen } from 'lucide-react';

import artMain from '../lady.webp';
import artThumb1 from '../image 1.png';
import artThumb2 from '../image2.png';
import artThumb3 from '../image3.png';
import artThumb4 from '../image4.png';

import bg1 from '../image1.webp';
import bg2 from '../image8.jpg';
import bg3 from '../testImage.jpg';
import bg4 from '../hans.jpg';
import bg5 from '../frame6.jpg';

import f1 from '../frame1.jpg';
import f2 from '../frame2.jpg';
import f3 from '../frame3.jpg';
import f4 from '../frame4.jpg';
import f5 from '../frame5.jpg';
import f6 from '../frame6.jpg';
import f7 from '../frame7.jpg';
import f8 from '../frame8.jpg';
import f9 from '../frame9.jpg';
import f10 from '../frame10.jpg';

import artist1 from '../artist1.jpeg';
import artist2 from '../artist2.jpeg';
import artist3 from '../artist3.jpeg';
import artist4 from '../artist4.jpeg';
import artist5 from '../artist5.webp';
import artist6 from '../artist6.jpeg';

import image7 from '../image7.jpg';
import other1 from '../other1.avif';
import other2 from '../other2.avif';
import other3 from '../other3.png';
import pan1 from '../pan1.jpg';
import pan2 from '../pan2.jpg';

import pradipImg from '../pardipsarkar.jpg';

export default function ZigguratssProductPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const [currentBg, setCurrentBg] = useState(0);
  const heroBackgrounds = [bg1, bg2, bg3, bg4, bg5];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroBackgrounds.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Hero Animations
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showArtistProfile, setShowArtistProfile] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [activeProductTab, setActiveProductTab] = useState('about');
  const [activeDetail, setActiveDetail] = useState(null);

  const [activeClassicThumb, setActiveClassicThumb] = useState(0);
  const [openAccordion, setOpenAccordion] = useState('description');
  const classicThumbs = [artMain, artThumb1, artThumb2, artThumb3, artThumb4];
  const thumbnailsRef = useRef(null);

  const toggleAccordion = (section) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  const artworkDetails = [
    { label: 'Medium', value: 'Acrylic On Canvas' },
    { label: 'Dimensions', value: '72.00 x 36.00 inch' },
    { label: 'Year', value: '2026' },
    { label: 'Style', value: 'Figurative Abstract' },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A] font-sans min-h-screen selection:bg-[#C69C6D] selection:text-white overflow-x-hidden" ref={containerRef}>



      {/* 1. Cinematic Hero Section (White & Gold) */}
      <section className="relative h-[70vh]">
        <div className="sticky top-0 h-[70vh] w-full overflow-hidden bg-black">
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{ scale: heroScale, opacity: heroOpacity }}
          >
            <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none"></div>

            <AnimatePresence mode="popLayout">
              <motion.img
                key={currentBg}
                src={heroBackgrounds[currentBg]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-4 mt-20"
            style={{ y: textY, opacity: textOpacity }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-[#C69C6D] tracking-[0.4em] uppercase text-xs sm:text-sm font-bold mb-6"
            >
              The Masterpiece
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
              className="text-5xl sm:text-7xl md:text-9xl font-serif font-bold italic text-white drop-shadow-2xl leading-tight"
            >
              Harmony <br /> in Bloom
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-8 text-sm sm:text-base text-gray-200 font-medium tracking-widest uppercase drop-shadow-md"
            >
              By Anupam Pal
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="absolute bottom-12 flex flex-col items-center gap-2"
            >
              <span className="text-[10px] uppercase tracking-widest text-[#C69C6D] font-bold">Scroll to Explore</span>
              <ChevronDown size={16} className="text-[#C69C6D] animate-bounce" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Innovative Shopping Section (Luxurious Gallery Layout) */}
      <section className="bg-[#FCFAFA] pt-6 pb-4 lg:pt-32 lg:pb-6 text-[#1A1A1A] relative z-40 shadow-[0_-20px_50px_rgba(0,0,0,0.03)] border-t border-gray-100">
        <div className="w-full px-2 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-16 items-start">

            {/* Left Col: Massive Main Image & Styled Thumbnails */}
            <div className="lg:col-span-7 flex flex-col gap-4">

              {/* Massive Main Canvas Container */}
              <div className="w-full flex items-center justify-center p-2 mb-4 group">
                <div className="border-[6px] sm:border-[8px] border-[#1A1A1A] rounded-2xl p-3 sm:p-4 bg-[#F4EFE6] shadow-xl transition-transform duration-700 ease-out group-hover:scale-[1.01] w-full">
                  <img
                    src={classicThumbs[activeClassicThumb]}
                    alt="Main Product"
                    className="w-full h-auto max-h-[75vh] object-cover rounded-sm shadow-md"
                  />
                </div>
              </div>

              {/* Premium Thumbnails Row */}
              <div ref={thumbnailsRef} className="flex justify-center gap-4 sm:gap-6 overflow-x-auto hide-scrollbar pb-6 px-4 shrink-0">
                {classicThumbs.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveClassicThumb(idx)}
                    className={`w-20 sm:w-28 lg:w-32 aspect-[4/5] flex-shrink-0 rounded-xl transition-all duration-300 ease-out shadow-sm border-[4px] border-[#1A1A1A] bg-[#F4EFE6] p-1.5
                      ${activeClassicThumb === idx
                        ? 'ring-2 ring-offset-2 ring-[#C69C6D] shadow-lg -translate-y-2'
                        : 'hover:-translate-y-1 hover:shadow-md opacity-70 hover:opacity-100'
                      }
                    `}
                  >
                    <img src={img} className="w-full h-full object-cover rounded-sm shadow-sm" alt={`Thumb ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Col: Product Details Card */}
            <div className="lg:col-span-5 flex flex-col h-full">
              <div className="bg-white border border-gray-200 rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.05)] p-6 sm:p-8 flex flex-col h-full">
                <h1 className="text-3xl sm:text-[64px] lg:text-[80px] font-serif font-black text-[#C69C6D] mb-2 sm:mb-4 tracking-[-0.03em] leading-none drop-shadow-sm">Divine Tunes-11</h1>
                <p className="text-[#4B5563] text-base mb-6">Pradip Sarkar</p>

                <div className="mb-6">
                  <p className="text-[#6B7280] text-sm mb-1">Price</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[#111827]">₹1,18,300</span>
                    <span className="text-[#6B7280] text-sm">($1,577.33)</span>
                  </div>
                  <p className="text-[#9CA3AF] text-xs mt-1">Tax included</p>
                </div>

                <hr className="border-gray-100 mb-6" />

                <div className="flex flex-col gap-4 mb-6">
                  <div>
                    <p className="text-[#6B7280] text-sm mb-0.5">Size (inch)</p>
                    <p className="text-[#111827] font-bold text-sm">32.00 × 30.00</p>
                  </div>
                  <div>
                    <p className="text-[#6B7280] text-sm mb-0.5">Size (cm)</p>
                    <p className="text-[#111827] font-bold text-sm">81.28 × 76.20</p>
                  </div>
                  <div>
                    <p className="text-[#6B7280] text-sm mb-0.5">Type</p>
                    <p className="text-[#111827] font-bold text-sm">Painting</p>
                  </div>
                  <div>
                    <p className="text-[#6B7280] text-sm mb-0.5">Year</p>
                    <p className="text-[#111827] font-bold text-sm">2023</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mb-8">
                  <div className="flex items-center gap-3 text-[#4B5563] text-sm">
                    <RefreshCw size={18} className="text-[#4B5563]" />
                    <span>14-Days Money Back Guarantee</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#4B5563] text-sm">
                    <Shield size={18} className="text-[#4B5563]" />
                    <span>100% Secured Payment</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#4B5563] text-sm">
                    <CheckCircle size={18} className="text-[#4B5563]" />
                    <span>Certificate of Authenticity</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#4B5563] text-sm">
                    <Truck size={18} className="text-[#4B5563]" />
                    <span>Free shipping world wide</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                  <button className="flex items-center justify-center gap-2 bg-[#C69C6D] text-white py-3 px-2 rounded-md text-sm font-bold hover:bg-[#C69C6D] transition-colors">
                    <ShoppingCart size={16} /> Add to Cart
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-white border border-[#C69C6D] text-[#C69C6D] py-3 px-2 rounded-md text-sm font-bold hover:bg-[#C69C6D]/5 transition-colors">
                    <MessageCircle size={16} /> Make an Offer
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-[#C69C6D] text-white py-3 px-2 rounded-md text-sm font-bold hover:bg-[#C69C6D] transition-colors">
                    <CreditCard size={16} /> Buy Now
                  </button>
                </div>

                <hr className="border-gray-100 mb-6" />

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 text-[#C69C6D] text-sm font-medium">
                    <RefreshCw size={18} />
                    <span>14-Days Money Back Guarantee</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C69C6D] text-sm font-medium">
                    <Shield size={18} />
                    <span>100% Secured Payment</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C69C6D] text-sm font-medium">
                    <CheckCircle size={18} />
                    <span>Certificate of Authenticity</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#C69C6D] text-sm font-medium">
                    <Truck size={18} />
                    <span>Free shipping world wide</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2.5 Product Information Tabs Section */}
      <section className="bg-[#FCFAFA] pb-8 sm:pb-32 pt-0 text-[#1A1A1A] relative z-40">
        <div className="w-full px-2 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-stretch">

            {/* Left Column: Tabbed Interface */}
            <div className="lg:col-span-7 h-full bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 p-6 sm:p-10">

              {/* Tab Navigation */}
              <div className="inline-flex border border-gray-200 rounded-xl p-1 mb-10 overflow-x-auto hide-scrollbar">
                <button
                  onClick={() => setActiveProductTab('about')}
                  className={`px-6 py-2.5 text-sm font-bold rounded-lg transition-all whitespace-nowrap ${activeProductTab === 'about' ? 'bg-[#FCFAFA] text-[#C69C6D] shadow-sm border border-gray-100' : 'text-gray-500 hover:text-[#C69C6D]'}`}
                >
                  About the Artwork
                </button>
                <button
                  onClick={() => setActiveProductTab('bio')}
                  className={`px-6 py-2.5 text-sm font-bold rounded-lg transition-all whitespace-nowrap ${activeProductTab === 'bio' ? 'bg-[#FCFAFA] text-[#C69C6D] shadow-sm border border-gray-100' : 'text-gray-500 hover:text-[#C69C6D]'}`}
                >
                  Artist Bio
                </button>
                <button
                  onClick={() => setActiveProductTab('shipping')}
                  className={`px-6 py-2.5 text-sm font-bold rounded-lg transition-all whitespace-nowrap ${activeProductTab === 'shipping' ? 'bg-[#FCFAFA] text-[#C69C6D] shadow-sm border border-gray-100' : 'text-gray-500 hover:text-[#C69C6D]'}`}
                >
                  Shipping & Returns
                </button>
              </div>

              {/* Tab Content: About */}
              {activeProductTab === 'about' && (
                <div className="animate-in fade-in duration-500">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-1 bg-[#C69C6D]"></div>
                    <h2 className="text-3xl font-serif font-bold text-[#C69C6D]">About the Artwork</h2>
                  </div>

                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-6">Divine Tunes-11 Painting series</h3>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-8 text-sm text-gray-700">
                    <p><strong className="text-[#1A1A1A] mr-1">WxH:</strong> 32.00 × 30.00 inch (81.28 × 76.20 cm)</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Style:</strong> Geometric</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Type of Artwork:</strong> Painting</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Material used:</strong> Canvas</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Shipped as:</strong> Rolled</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Medium:</strong> Acrylic</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Category:</strong> Portrait</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Year:</strong> 2018</p>
                    <p><strong className="text-[#1A1A1A] mr-1">Techniques:</strong> Acrylic</p>
                    <p className="hidden sm:block"></p>
                    <p><strong className="text-[#1A1A1A] mr-1">Size (WxH):</strong> 45.72 × 50.80 cm</p>
                    <p className="hidden sm:block"></p>
                    <p><strong className="text-[#1A1A1A] mr-1">Selling Options:</strong> Original</p>
                    <p className="hidden sm:block"></p>
                    <p><strong className="text-[#1A1A1A] mr-1">Delivery:</strong> Stretched</p>
                  </div>

                  <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                    This piece is part of the 'DIVINE TUNES' series — a saga of urge whereby depicted deeds inspire others. Love, affection, innocence, bonding and festivity are the root of the sonata that created this ambiance of expression and effect. Art in itself is the final message.
                  </p>

                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">Lady and Butterflies</h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
                    To further enhance the connection with nature, I have included three butterflies in the painting. Resplendent in darker shades of purple and pink, they flutter gracefully around the woman's face. These ethereal creatures symbolize the delicate balance of life and the interconnectedness between all living beings.
                  </p>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                    "Lady and Butterflies" belongs to the series "In Harmony with Nature." This collection explores the profound connection and interdependence between humans and the natural world. Through my art, I strive to inspire viewers to embrace compassion, appreciate the beauty of nature, and live in harmony with our surroundings.
                  </p>

                  <h3 className="text-xl font-bold text-[#C69C6D] mb-4">Capturing the Awe-Inspiring Connection</h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                    With "Lady and Butterflies", I aimed to capture the profound and awe-inspiring connection between humans and nature. The woman's gentle smile and loving gaze reflect her appreciation for the beauty that surrounds her. It is a reminder that we, too, can experience this sense of wonder and unity by embracing our role as caretakers of the earth.
                  </p>

                  <h3 className="text-xl font-bold text-[#C69C6D] mb-4">Living in Harmony with Nature</h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
                    Through this artwork, I hope to convey the importance of living in harmony with nature. Our actions, both individually and collectively, reverberate through the delicate balance of ecosystems. By fostering empathy for all creatures, we can mitigate the negative impacts of human activities and strive towards a more sustainable coexistence.
                  </p>
                  <p className="text-gray-600 text-[15px] leading-relaxed">
                    In this series, I use symmetrical forms—squares, rectangles, checks, and butterflies—to cover the human figures. These geometric shapes represent the pursuit of perfection and balance, encapsulating the aspirations and struggles we all face as individuals striving for fulfillment.
                  </p>
                </div>
              )}

              {/* Tab Content: Bio */}
              {activeProductTab === 'bio' && (
                <div className="animate-in fade-in duration-500">
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">About The Artist</h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                    PRADIP SARKAR was born in Dhanbad, Jharkhand. He is a commerce graduate from Ranchi University and holds a diploma in fine art from the British Institute, Mumbai. Pradip is a gifted artist and a well-known face in the Indian contemporary art world since 1995, with over 70 significant exhibitions.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <img src={artist1} alt="Artist at work" className="w-full h-48 object-cover rounded-xl shadow-sm" />
                    <img src={artist2} alt="Geometric artwork" className="w-full h-48 object-cover rounded-xl shadow-sm" />
                  </div>

                  <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
                    PRADIP SARKAR is an eminent artist of international repute whose geometric abstraction masterpieces adorn many corporate collections in India and abroad. His works are present in prestigious galleries like Lalit Kala Akademi.
                  </p>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                    Pradip's palette is warm, inviting and vibrant. His brush strokes speak of serenity, soothing hues and characteristic vibrancy. His work focuses on spiritual and cultural aspects of society and reflects his philosophy of life, leaning towards music and harmony.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <img src={artist3} alt="Artist studio" className="w-full h-48 object-cover rounded-xl shadow-sm" />
                    <img src={artist4} alt="Abstract painting" className="w-full h-48 object-cover rounded-xl shadow-sm" />
                  </div>

                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">Artistic Vision</h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-4">
                    His 'Divine Tunes' series represents the pinnacle of his artistic vision, where music, spirituality, and visual art converge. Pradip draws inspiration from classical Indian music, folk traditions, and the vibrant cultural tapestry of India.
                  </p>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                    Working primarily with acrylics on canvas, Pradip employs a sophisticated layering technique that gives his paintings remarkable depth and luminosity. Each artwork is meticulously crafted, with layers of acrylic carefully applied to create depth and texture.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <img src={artist5} alt="Gallery exhibition" className="w-full h-48 object-cover rounded-xl shadow-sm" />
                    <img src={artist6} alt="Art collection" className="w-full h-48 object-cover rounded-xl shadow-sm" />
                  </div>

                  <p className="text-gray-600 text-[15px] leading-relaxed">
                    Pradip says, "Art is the expression of his own life story... art is divine" — his love for music and harmony shows itself through his works. His paintings are found in collections across Germany, USA, Dubai and India, and in numerous corporate and institutional collections including Lalit Kala Akademi.
                  </p>
                </div>
              )}

              {/* Tab Content: Shipping */}
              {activeProductTab === 'shipping' && (
                <div className="animate-in fade-in duration-500">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-1 h-6 bg-[#C69C6D]"></div>
                    <h2 className="text-2xl font-bold text-[#1A1A1A]">Shipping & Returns Policy</h2>
                  </div>
                  <p className="text-gray-500 text-sm mb-8 pl-5">Worldwide delivery with care</p>

                  {/* Delivery Timeline */}
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Delivery Timeline</h3>
                  <div className="bg-[#FCFAFA] border border-gray-100 rounded-xl p-6 mb-8 space-y-4">
                    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                      <p className="font-bold text-[#1A1A1A] text-sm">Domestic Shipping</p>
                      <p className="text-gray-500 text-sm mt-1">5-7 business days</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                      <p className="font-bold text-[#1A1A1A] text-sm">International Shipping</p>
                      <p className="text-gray-500 text-sm mt-1">10-20 business days (varies by country)</p>
                    </div>
                  </div>

                  {/* Shipping Cost */}
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Shipping Cost</h3>
                  <div className="bg-[#FCFAFA] border border-gray-100 rounded-xl p-6 mb-8 space-y-4">
                    <div className="bg-white border border-green-100 rounded-lg p-4 shadow-sm">
                      <p className="text-gray-700 text-sm"><strong className="text-[#1A1A1A]">Free shipping</strong> included in artwork price</p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                      <p className="text-gray-500 text-sm">Custom duties, octroi & taxes are <strong className="text-[#1A1A1A]">customer's responsibility</strong></p>
                    </div>
                  </div>

                  {/* Returns Policy */}
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Returns Policy</h3>
                  <div className="bg-[#FCFAFA] border border-gray-100 rounded-xl p-6 mb-8 space-y-4">
                    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                      <p className="font-bold text-[#1A1A1A] text-sm">24-hour window <span className="font-normal text-gray-500">from delivery receipt</span></p>
                      <p className="text-gray-500 text-sm mt-2">Returns accepted <strong className="text-[#1A1A1A]">only if artwork is damaged</strong></p>
                    </div>
                    <div className="bg-[#FFFDF5] border border-yellow-200 rounded-lg p-4 shadow-sm">
                      <p className="text-gray-700 text-sm"><strong className="text-[#1A1A1A]">Note:</strong> Commissioned/custom orders are <strong className="text-[#C69C6D]">non-returnable</strong></p>
                    </div>
                  </div>

                  {/* Premium Packaging */}
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Premium Packaging</h3>
                  <div className="bg-[#FCFAFA] border border-gray-100 rounded-xl p-6">
                    <ul className="space-y-3 text-sm text-gray-700">
                      <li className="flex items-center gap-3"><CheckCircle size={16} className="text-green-600" /> Reinforced tube packaging</li>
                      <li className="flex items-center gap-3"><CheckCircle size={16} className="text-green-600" /> Professional framing available</li>
                      <li className="flex items-center gap-3"><CheckCircle size={16} className="text-green-600" /> Insured delivery option</li>
                      <li className="flex items-center gap-3"><CheckCircle size={16} className="text-green-600" /> Secure bubble wrap</li>
                    </ul>
                  </div>

                </div>
              )}
            </div>

            {/* Right Column: Dynamic Content Box */}
            <div className="lg:col-span-5 flex flex-col h-[calc(100%-20px)] mt-5">

              <div className="bg-white flex-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 p-8 sm:p-10 flex flex-col">

                {/* Artist Saga Section */}
                <div className="mb-12">
                  <h3 className="text-4xl font-serif font-bold text-[#C69C6D] mb-1">Artist Saga</h3>
                  <p className="text-gray-600 text-[15px] mb-8">A short overview of the artist's themes and practice</p>

                  <div className="space-y-4">
                    <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 p-6 transition-all hover:shadow-md">
                      <h4 className="text-[17px] font-bold text-[#1A1A1A] mb-2">Geometric Harmony</h4>
                      <p className="text-gray-500 text-[15px]">Compositions that reconcile order with organic texture.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 p-6 transition-all hover:shadow-md">
                      <h4 className="text-[17px] font-bold text-[#1A1A1A] mb-2">Vedic Meditation</h4>
                      <p className="text-gray-500 text-[15px]">A contemplative practice informing rhythm and form.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 p-6 transition-all hover:shadow-md">
                      <h4 className="text-[17px] font-bold text-[#1A1A1A] mb-2">Materiality</h4>
                      <p className="text-gray-500 text-[15px]">Acrylic layers reveal brushwork and tactile presence.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 p-6 transition-all hover:shadow-md">
                      <h4 className="text-[17px] font-bold text-[#1A1A1A] mb-2">Cultural Resonance</h4>
                      <p className="text-gray-500 text-[15px]">Reflecting spiritual and cultural themes of contemporary life.</p>
                    </div>
                  </div>
                </div>

                {/* Shipping & Returns Section */}
                <div className="mt-auto">
                  <div className="mb-6 flex items-start gap-3">
                    <div className="w-1.5 h-8 bg-[#C69C6D] rounded-sm shrink-0"></div>
                    <div>
                      <h3 className="text-[26px] font-bold text-[#1A1A1A] pb-2 border-b-2 border-[#C69C6D]/20 inline-block pr-10">Shipping & Returns</h3>
                    </div>
                  </div>

                  <div className="border-2 border-[#C69C6D]/40 rounded-xl p-5 sm:p-6 bg-[#FCFAFA]">
                    <div className="space-y-4">

                      <div className="bg-white rounded-lg border border-gray-100 p-5 flex flex-col sm:flex-row gap-2 sm:gap-6 items-start">
                        <span className="font-bold text-[#C69C6D] w-full sm:w-32 shrink-0">Delivery Time:</span>
                        <p className="text-gray-700 text-[15px] leading-relaxed">
                          It takes <strong className="text-[#1A1A1A]">5–7 working days</strong> for domestic shipments, <strong className="text-[#1A1A1A]">10–20 working days</strong> for international shipments depending upon the country.
                        </p>
                      </div>

                      <div className="bg-white rounded-lg border border-gray-100 p-5 flex flex-col sm:flex-row gap-2 sm:gap-6 items-start">
                        <span className="font-bold text-[#C69C6D] w-full sm:w-32 shrink-0">Delivery Cost:</span>
                        <p className="text-gray-700 text-[15px] leading-relaxed">
                          Only <strong className="text-[#22c55e]">Shipping fee is included</strong> in the price of the Artwork. Custom Duties, Octroi and Taxes will be <strong className="text-[#1A1A1A]">borne by the Customer</strong>.
                        </p>
                      </div>

                      <div className="bg-white rounded-lg border border-gray-100 p-5 flex flex-col sm:flex-row gap-2 sm:gap-6 items-start">
                        <span className="font-bold text-[#C69C6D] w-full sm:w-32 shrink-0">Returns:</span>
                        <p className="text-gray-700 text-[15px] leading-relaxed">
                          Return will be accepted within <strong className="text-red-500">24 hours</strong> of receipt of artwork, only if artwork is found <strong className="text-[#1A1A1A]">damaged</strong> (except order made on commission).
                        </p>
                      </div>

                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. The Storytelling Narrative Section */}
      <section className="relative z-30 bg-[#C69C6D] py-12 sm:py-32 px-3 sm:px-12 lg:px-20 overflow-hidden">
        {/* Subtle background texture/pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>

        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center relative z-10">

          {/* Text Content (Left Side) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 space-y-10"
          >
            <div>
              <h2 className="text-white/80 text-sm font-bold uppercase tracking-[0.3em] mb-4">The Narrative</h2>
              <h3 className="text-3xl sm:text-6xl lg:text-[72px] font-serif font-black text-white leading-[1.05] drop-shadow-lg tracking-[-0.02em]">
                A Poetic Visual Journey Where Silence Speaks.
              </h3>
            </div>

            <div className="space-y-6">
              <p className="text-[#FCFAFA] text-lg font-light leading-relaxed">
                Pradip Sarkar's masterful series transcends mere aesthetics, delving deep into the spiritual resonance of contemporary life. The canvas becomes a meditative sanctuary where precise geometric abstraction seamlessly meets human emotion.
              </p>
              <p className="text-[#FCFAFA]/90 text-base font-light leading-relaxed">
                Through a meticulous layering of vibrant acrylics, the artist captures the delicate harmony of the cosmos, inviting the viewer to pause and find genuine solace. Every brushstroke is a profound exploration of inner peace, purity, and the intricate interconnectedness of all living beings—reconciling order with beautiful, organic texture.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-y-8 gap-x-12 border-t border-white/20 pt-10">
              {artworkDetails.map((detail, idx) => (
                <div key={idx}>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold mb-1">{detail.label}</p>
                  <p className="text-sm text-white font-semibold">{detail.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Large Featured Image (Right Side) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="lg:col-span-7 relative group"
          >
            {/* Decorative elements around the image */}
            <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-xl transition-all duration-500 group-hover:bg-white/20 group-hover:blur-2xl"></div>
            <div className="absolute top-10 -left-10 w-32 h-32 bg-[#FCFAFA]/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#1A1A1A]/20 rounded-full blur-3xl"></div>

            <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20 bg-white p-2 sm:p-3">
              <div className="overflow-hidden rounded-xl bg-gray-100">
                <img
                  src={image7}
                  alt="Divine Tunes Artwork"
                  className="w-full h-[280px] sm:h-[600px] lg:h-[750px] object-cover object-center transform group-hover:scale-[1.03] transition-transform duration-1000 ease-in-out"
                />
              </div>

              <button
                onClick={() => setIsFullscreen(true)}
                className="absolute bottom-8 right-8 p-4 bg-white backdrop-blur-md rounded-full text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-2xl"
              >
                <Maximize2 size={24} />
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 4. The Artist Spotlight */}
      <section className="py-12 sm:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-12 lg:px-32 flex flex-col md:flex-row items-center gap-8 sm:gap-20">
          <motion.div
            initial={{ opacity: 0, rotate: -5 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-square bg-[#FCFAFA] rounded-full overflow-hidden border border-gray-100 flex items-center justify-center p-8 shadow-2xl shadow-black/5">
              <div className="w-full h-full rounded-full border border-[#C69C6D]/30 flex items-center justify-center relative overflow-hidden group bg-white shadow-inner">
                <div className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity duration-700 grayscale group-hover:grayscale-0" style={{ backgroundImage: `url(${pradipImg})` }}></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full md:w-1/2 space-y-8"
          >
            <div>
              <h2 className="text-[#C69C6D] text-xs font-bold uppercase tracking-[0.3em] mb-4">The Creator</h2>
              <h3 className="text-3xl sm:text-6xl lg:text-[72px] font-serif font-black text-[#1A1A1A] tracking-[-0.02em] leading-none mt-2">Pradip Sarkar</h3>
              <p className="text-gray-400 text-sm mt-4 tracking-widest uppercase font-bold">Mumbai, India</p>
            </div>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              PRADIP SARKAR is an eminent artist of international repute whose geometric abstraction masterpieces adorn many corporate houses in India and abroad and whose works are included in numerous prestigious collections such as Lalit Kala Akademi.
            </p>
            <button
              onClick={() => setShowArtistProfile(true)}
              className="flex items-center gap-4 text-[#1A1A1A] uppercase tracking-widest text-xs font-bold group hover:text-[#C69C6D] transition-colors"
            >
              <span className="border-b border-gray-300 group-hover:border-[#C69C6D] pb-1">Discover Collection</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 5. Other Artworks Section */}
      <section className="py-12 sm:py-32 bg-[#FCFAFA] overflow-hidden border-y border-gray-100">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-12 lg:px-32">
          <div className="text-center mb-10 sm:mb-24">
            <h2 className="text-[#C69C6D] text-xs font-bold uppercase tracking-[0.3em] mb-4">Collection</h2>
            <h3 className="text-2xl sm:text-6xl lg:text-[72px] font-serif font-black text-[#1A1A1A] tracking-[-0.02em] leading-[1.1]">Other Artwork's from Pradip Sarkar</h3>
          </div>

          {/* Graceful Top Images */}
          <div className="flex flex-col md:flex-row gap-6 lg:gap-16 mb-10 sm:mb-32 px-1 sm:px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-[60%] overflow-hidden rounded-[24px] h-[400px] sm:h-[500px] relative group border-[4px] border-white shadow-[0_0_0_10px_#A67B5B,0_25px_50px_15px_rgba(0,0,0,0.15)]"
            >
              <img src={other2} alt="Detail 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full md:w-[40%] overflow-hidden rounded-[24px] h-[400px] sm:h-[500px] relative group border-[4px] border-white shadow-[0_0_0_10px_#A67B5B,0_25px_50px_15px_rgba(0,0,0,0.15)]"
            >
              <img src={other3} alt="Detail 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" />
            </motion.div>
          </div>
        </div>

        {/* New Artworks Card Grid - Full Width */}
        <div className="w-full px-4 sm:px-8 mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 xl:gap-8">
            {[
              { img: other1, title: "Ethereal Dreams 10", price: "₹ 1,20,000" },
              { img: other2, title: "Divine Tunes 11", price: "₹ 95,000" },
              { img: other3, title: "Mystic Aura", price: "₹ 1,10,000" },
              { img: pan1, title: "Golden Harmony", price: "₹ 1,30,000" },
              { img: pan2, title: "Serene Reflections", price: "₹ 85,000" }
            ].map((art, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-[24px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-shadow border-2 border-[#C69C6D]/30 flex flex-col group"
              >
                {/* Image Container with Thick Frame */}
                <div className="relative mb-6">
                  <div className="bg-[#F4EFE6] p-3 rounded-2xl shadow-inner border border-gray-200">
                    <div className="border-[6px] border-[#1A1A1A] rounded-xl overflow-hidden aspect-[4/5] bg-white">
                      <img src={art.img} alt={art.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  </div>

                  {/* Price Tag */}
                  <div className="absolute -top-4 -right-4 bg-[#D4AF37] text-[#1A1A1A] font-bold px-3 py-1.5 rounded-full shadow-lg text-xs lg:text-sm z-10 border border-white/40 backdrop-blur-sm">
                    {art.price}
                  </div>
                </div>

                {/* Details & Button */}
                <div className="mt-auto flex flex-col">
                  <h4 className="text-[#C69C6D] text-lg lg:text-[22px] font-serif mb-1 truncate">{art.title}</h4>
                  <p className="text-gray-500 text-sm lg:text-[15px] mb-6">Pradip Sarkar</p>
                  <button className="bg-[#0B4D36] text-white py-2.5 rounded-xl font-bold text-sm lg:text-[15px] hover:bg-[#083a28] transition-colors shadow-md w-full px-4 self-start whitespace-nowrap">
                    Quick View
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Curated Masterpieces (Infinite Auto-Scroll) */}
      <section className="bg-[#C69C6D] py-32 pb-48 text-white overflow-hidden shadow-inner">
        <div className="w-full">
          <h2 className="text-5xl sm:text-6xl lg:text-[72px] font-serif font-black mb-20 text-center text-white drop-shadow-lg tracking-[-0.02em]">Curated Masterpieces</h2>

          <div className="relative w-full overflow-hidden group">
            <style>{`
              .marquee-content {
                display: flex;
                width: max-content;
                animation: marquee 40s linear infinite;
              }
              .group:hover .marquee-content,
              .marquee-content:active {
                animation-play-state: paused;
              }
              @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
            `}</style>

            <div className="marquee-content gap-6 px-3">
              {[
                { img: f10, title: 'Ethereal Dreams 10', price: '₹ 1,20,000' },
                { img: f9, title: 'Whispering Colors 9', price: '₹ 95,000' },
                { img: f8, title: 'Serene Reflections 8', price: '₹ 1,10,000' },
                { img: f7, title: 'Abstract Visions 7', price: '₹ 85,000' },
                { img: f6, title: 'Golden Harmony 6', price: '₹ 1,30,000' },
                { img: f5, title: 'Vibrant Journey 5', price: '₹ 90,000' },
                { img: f4, title: 'Silent Poetry 4', price: '₹ 1,05,000' },
                { img: f3, title: 'Mystic Aura 3', price: '₹ 1,15,000' },
                { img: f2, title: 'Endless Horizons 2', price: '₹ 98,000' },
                { img: f1, title: 'Divine Symphony 1', price: '₹ 1,25,000' }
              ].concat([
                { img: f10, title: 'Ethereal Dreams 10', price: '₹ 1,20,000' },
                { img: f9, title: 'Whispering Colors 9', price: '₹ 95,000' },
                { img: f8, title: 'Serene Reflections 8', price: '₹ 1,10,000' },
                { img: f7, title: 'Abstract Visions 7', price: '₹ 85,000' },
                { img: f6, title: 'Golden Harmony 6', price: '₹ 1,30,000' },
                { img: f5, title: 'Vibrant Journey 5', price: '₹ 90,000' },
                { img: f4, title: 'Silent Poetry 4', price: '₹ 1,05,000' },
                { img: f3, title: 'Mystic Aura 3', price: '₹ 1,15,000' },
                { img: f2, title: 'Endless Horizons 2', price: '₹ 98,000' },
                { img: f1, title: 'Divine Symphony 1', price: '₹ 1,25,000' }
              ]).map((prod, idx) => (
                <div key={idx} className="cursor-pointer flex flex-col bg-white p-5 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 min-w-[320px] sm:min-w-[380px] w-[320px] sm:w-[380px] flex-shrink-0 transition-all duration-500 hover:-translate-y-1">

                  {/* Image Area with Black Frame and Overlapping Price */}
                  <div className="relative mb-6 mx-2 mt-4">
                    {/* The Frame */}
                    <div className="border-[6px] border-[#1A1A1A] rounded-2xl p-2.5 bg-[#F4EFE6] w-full aspect-[4/5] shadow-inner">
                      <img src={prod.img} className="w-full h-full object-cover rounded shadow-sm" alt={prod.title} />
                    </div>

                    {/* Pill Price Tag */}
                    <div className="absolute -top-4 -right-2 sm:-right-4 bg-[#C69C6D] text-[#1A1A1A] font-bold px-4 py-1.5 rounded-full shadow-lg text-sm">
                      {prod.price}
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col flex-1 px-4 pb-2">
                    <h3 className="text-xl font-serif text-[#C69C6D] mb-1 line-clamp-1">{prod.title}</h3>
                    <p className="text-[#6B7280] text-sm mb-6 font-medium">Pradip Sarkar</p>

                    {/* Quick View Button */}
                    <div className="mt-auto">
                      <button className="bg-[#0B5C40] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#07422d] transition-colors shadow-sm">
                        Quick View
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Sleek Floating Acquisition Bar (Sticky Bottom) */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2, type: "spring", stiffness: 50 }}
        className="fixed bottom-0 left-0 w-full z-50 p-6 pointer-events-none"
      >
        <div className="max-w-[900px] mx-auto bg-white/95 backdrop-blur-xl border border-[#C69C6D]/20 rounded-2xl p-4 sm:p-5 shadow-[0_20px_60px_rgba(212,175,55,0.15)] pointer-events-auto flex flex-col sm:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-6">
            <div className="hidden sm:block w-16 h-16 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
              <img src={artMain} className="w-full h-full object-cover" alt="Thumb" />
            </div>
            <div>
              <p className="text-[#1A1A1A] font-serif text-2xl font-bold">Harmony in Bloom</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-[#C69C6D] font-bold text-lg">₹ 1,04,000/-</span>
                <span className="text-[10px] text-[#C69C6D] border border-[#C69C6D] uppercase tracking-widest bg-[#C69C6D]/5 px-2 py-0.5 rounded-full font-bold">Original</span>
              </div>
            </div>
          </div>

          <div className="flex w-full sm:w-auto items-center gap-4">
            <button 
              onClick={() => setShowOfferModal(true)}
              className="flex-1 sm:flex-none px-8 py-4 border-2 border-gray-200 hover:border-[#C69C6D] hover:text-[#C69C6D] text-gray-500 rounded-xl text-xs uppercase tracking-widest font-bold transition-all shadow-sm">
              Make Offer
            </button>
            <button 
              onClick={() => thumbnailsRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="flex-1 sm:flex-none px-8 py-4 bg-[#C69C6D] hover:bg-[#C69C6D] text-white rounded-xl text-xs uppercase tracking-widest font-bold transition-all shadow-[0_10px_20px_rgba(212,175,55,0.3)] hover:-translate-y-1">
              Acquire Now
            </button>
          </div>

        </div>
      </motion.div>

      {/* Fullscreen Image Overlay */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10"
            onClick={() => setIsFullscreen(false)}
          >
            <button
              className="absolute top-6 right-6 p-4 rounded-full bg-gray-100 hover:bg-[#C69C6D] text-gray-500 hover:text-white transition-colors"
              onClick={() => setIsFullscreen(false)}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={artThumb1}
              alt="Fullscreen Art"
              className="max-w-full max-h-full object-contain drop-shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pradip Sarkar Detailed Profile Overlay */}
      <AnimatePresence>
        {showArtistProfile && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[200] bg-[#FCFAFA] overflow-y-auto font-sans text-[#1A1A1A]"
          >
            <div className="max-w-[1200px] mx-auto px-4 py-8 sm:px-8 sm:py-12">

              {/* Back Button */}
              <button
                onClick={() => setShowArtistProfile(false)}
                className="flex items-center gap-2 bg-white border border-gray-200 px-6 py-2 rounded-lg text-sm font-bold text-gray-600 hover:text-[#C69C6D] hover:border-[#C69C6D] transition-colors mb-8 shadow-sm"
              >
                <ArrowLeft size={16} /> Back
              </button>

              {/* Header Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 flex flex-col md:flex-row gap-10 mb-12">
                {/* Image Frame */}
                <div className="md:w-1/3 flex-shrink-0">
                  <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#fbeae8] p-2 shadow-inner border border-red-100">
                    <img src={pradipImg} alt="Pradip Sarkar" className="w-full h-full object-cover rounded-lg shadow-sm" />
                  </div>
                </div>

                {/* Header Info */}
                <div className="md:w-2/3 flex flex-col justify-center">
                  <h1 className="text-5xl font-serif text-[#C69C6D] font-bold mb-4 drop-shadow-sm">Pradip Sarkar</h1>
                  <div className="flex items-center gap-2 text-gray-500 mb-6 font-medium">
                    <MapPin size={16} /> Mumbai, India
                  </div>

                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="bg-gray-50 text-gray-600 px-4 py-1.5 rounded-full text-xs font-bold border border-gray-100">Geometric Abstraction</span>
                    <span className="bg-gray-50 text-gray-600 px-4 py-1.5 rounded-full text-xs font-bold border border-gray-100">Contemporary Art</span>
                    <span className="bg-gray-50 text-gray-600 px-4 py-1.5 rounded-full text-xs font-bold border border-gray-100">70+ Exhibitions</span>
                  </div>

                  <p className="text-gray-600 leading-relaxed font-medium">
                    PRADIP was born in Dhanbad state of Jharkhand, India. He is a commerce graduate from Ranchi University and holds a diploma in fine art from the British Institute, Mumbai. Pradip is a gifted artist and a well-known face in the Indian contemporary art world since 1995, with over 70 exhibitions at significant venues.
                  </p>
                </div>
              </div>

              {/* Main Two Columns */}
              <div className="flex flex-col lg:flex-row gap-8 mb-12">

                {/* Left: Biography */}
                <div className="lg:w-2/3 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
                  <div className="flex items-center gap-3 mb-8 text-[#C69C6D]">
                    <BookOpen size={24} />
                    <h2 className="text-3xl font-serif font-bold">Biography</h2>
                  </div>

                  <div className="space-y-6 text-gray-600 leading-relaxed text-[15px]">
                    <p><strong className="text-[#1A1A1A]">PRADIP SARKAR</strong> is an eminent artist of international repute whose geometric abstraction masterpieces adorn many corporate houses in India and abroad and whose works are included in numerous prestigious collections such as Lalit Kala Akademi.</p>

                    <p>Pradip's palette is warm, inviting and vibrantly expressive; his brush strokes speak of serenity and a characteristic dynamism that reflects a frenetic pace and the multitude of life's elements. Working with themes of contemporary life, he focuses on spiritual and cultural aspects of society. His work typically reflects his philosophy of life, his learning, and his leanings towards music and harmony; observation becomes the subject of his canvases as he composes layered geometric boxed forms.</p>

                    <blockquote className="border-l-4 border-[#C69C6D] pl-6 py-2 my-8 italic font-serif text-lg text-gray-500">
                      "Art is the expression of my life story; it allows me to share what I have learned through experience and observation."
                    </blockquote>

                    <p>For him, art is divine — his love for music and harmony reveals itself in his works. He believes music is an agreeable harmony for the honour of God and a permissible delight of the soul. Mostly his work is figurative abstraction, saturated with many shades and illuminated palettes within intricate geometric boxed and paper-curving forms.</p>

                    <p>His works are in collections across Germany, the USA, Dubai and India, and in many corporate and institutional collections including Lalit Kala Akademi and IIT/ISM Dhanbad. Pradip presently lives and works in Mumbai, Maharashtra, India.</p>
                  </div>
                </div>

                {/* Right: Awards & Collections */}
                <div className="lg:w-1/3 flex flex-col gap-8">
                  {/* Awards */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-3 mb-6 text-[#C69C6D]">
                      <Award size={20} />
                      <h3 className="text-xl font-serif font-bold">Awards & Honors</h3>
                    </div>
                    <ul className="space-y-4 text-sm text-gray-600">
                      <li className="pb-4 border-b border-gray-50">Lalit Kala Akademi Recognition</li>
                      <li className="pb-4 border-b border-gray-50">International Contemporary Artist Award</li>
                      <li>Multiple prestigious titles and honors</li>
                    </ul>
                  </div>

                  {/* Collections */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-center gap-3 mb-6 text-[#C69C6D]">
                      <Award size={20} />
                      <h3 className="text-xl font-serif font-bold">Collections</h3>
                    </div>
                    <ul className="space-y-4 text-sm text-gray-600">
                      <li className="pb-4 border-b border-gray-50">Lalit Kala Akademi, India</li>
                      <li className="pb-4 border-b border-gray-50">IIT/ISM Dhanbad</li>
                      <li className="pb-4 border-b border-gray-50">Corporate Collections: Germany, USA, Dubai</li>
                      <li>Private Collections Worldwide</li>
                    </ul>
                  </div>
                </div>

              </div>

              {/* DIVINE TUNES Series */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 mb-12">
                <div className="mb-10">
                  <h2 className="text-4xl font-serif font-bold text-[#C69C6D] mb-4">DIVINE TUNES Series</h2>
                  <p className="text-gray-600 max-w-3xl leading-relaxed">
                    His recent series titled <em className="font-bold">DIVINE TUNES</em> is a saga of urgency and emotion; love, affection, innocence, bonding and festivity lie at the root of these sonatas. His imagery blends vedic meditation and precepts of self-control, connecting the individual soul with the universal spirit.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { img: f1, title: 'DIVINE TUNES-1', year: '2023', medium: 'Acrylic on Canvas', dim: '48 x 36 inches' },
                    { img: f2, title: 'DIVINE TUNES-2', year: '2023', medium: 'Mixed Media', dim: '48 x 36 inches' },
                    { img: f3, title: 'DIVINE TUNES-3', year: '2022', medium: 'Acrylic on Canvas', dim: '60 x 40 inches' },
                    { img: f4, title: 'DIVINE TUNES-4', year: '2023', medium: 'Oil on Canvas', dim: '48 x 36 inches' },
                    { img: f5, title: 'DIVINE TUNES-5', year: '2022', medium: 'Acrylic on Canvas', dim: '52 x 40 inches' },
                    { img: f6, title: 'DIVINE TUNES-6', year: '2023', medium: 'Mixed Media', dim: '48 x 36 inches' },
                    { img: f7, title: 'DIVINE TUNES-7', year: '2022', medium: 'Acrylic on Canvas', dim: '48 x 36 inches' },
                    { img: f8, title: 'DIVINE TUNES-8', year: '2023', medium: 'Oil on Canvas', dim: '60 x 48 inches' },
                  ].map((art, idx) => (
                    <div key={idx} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <div className="aspect-[4/3] bg-gray-50 overflow-hidden">
                        <img src={art.img} alt={art.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-[#1A1A1A] text-sm mb-2">{art.title}</h4>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">{art.year}</p>
                        <p className="text-xs text-gray-600">{art.medium}</p>
                        <p className="text-xs text-gray-400 italic mt-1">{art.dim}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Artist Philosophy Footer */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-16 text-center">
                <h2 className="text-3xl font-serif font-bold text-[#C69C6D] mb-8">Artist's Philosophy</h2>
                <p className="text-gray-600 leading-relaxed max-w-4xl mx-auto italic">
                  "Pradip firmly believes every human is a unique creation — the spiritual domain surrounding humanity is his source of inspiration. The voices, emotions, joys and sorrows of people drive his work and provide a continued impetus for creation. Ultimately, art itself is the final message."
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Make an Offer Modal */}
      <AnimatePresence>
        {showOfferModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setShowOfferModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#C69C6D] rounded-3xl max-w-[450px] w-full shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-[#C69C6D] px-6 sm:px-8 py-8 text-center relative">
                <button
                  onClick={() => setShowOfferModal(false)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                >
                  <X size={24} />
                </button>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-wide">MAKE AN OFFER</h2>
                <div className="w-16 h-1 bg-white/40 mx-auto mt-3"></div>
              </div>

              {/* Content */}
              <div className="bg-white px-6 sm:px-8 py-8">
                
                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-5 mb-6">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    If you think this artwork suits you, but its price is much more than your budget, you can make an offer to the artist and if accepted the artwork will be yours.
                  </p>
                </div>

                {/* Form */}
                <form className="space-y-5">
                  {/* Your Name */}
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Your Name:</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C69C6D] focus:ring-1 focus:ring-[#C69C6D] bg-white placeholder:text-gray-400 transition-colors"
                    />
                  </div>

                  {/* Mobile with Country Code */}
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Your Mobile No with Country Code:</label>
                    <input
                      type="tel"
                      placeholder="Your mobile number with Country Code"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C69C6D] focus:ring-1 focus:ring-[#C69C6D] bg-white placeholder:text-gray-400 transition-colors"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Country:</label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C69C6D] focus:ring-1 focus:ring-[#C69C6D] bg-white text-gray-500 transition-colors">
                      <option>Select Your Country</option>
                      <option>India</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>France</option>
                      <option>Other</option>
                    </select>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Your Email ID:</label>
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C69C6D] focus:ring-1 focus:ring-[#C69C6D] bg-white placeholder:text-gray-400 transition-colors"
                    />
                  </div>

                  {/* Offer Price */}
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Enter your offer price here:</label>
                    <input
                      type="text"
                      placeholder="Enter Your Offer Price here"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C69C6D] focus:ring-1 focus:ring-[#C69C6D] bg-white placeholder:text-gray-400 transition-colors"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors shadow-md hover:shadow-lg"
                    >
                      Submit
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowOfferModal(false)}
                      className="flex-1 bg-[#C69C6D] hover:bg-[#B08A5A] text-white font-bold py-3 rounded-lg transition-colors shadow-md hover:shadow-lg"
                    >
                      Close
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
