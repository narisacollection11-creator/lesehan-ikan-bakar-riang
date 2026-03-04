import { motion } from 'motion/react';
import { Utensils, MapPin, Phone, Clock, Star, Instagram } from 'lucide-react';
import { useState } from 'react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-stone-50/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <Utensils className="h-8 w-8 text-orange-600" />
            <span className="font-serif text-2xl font-bold text-stone-900">Ikan Bakar Riang</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {['Beranda', 'Tentang', 'Menu', 'Galeri', 'Kontak'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-stone-600 hover:text-orange-600 font-medium transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#kontak"
              className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-medium transition-colors shadow-md"
            >
              Reservasi
            </a>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-600 hover:text-stone-900 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-stone-50 border-b border-stone-200"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Beranda', 'Tentang', 'Menu', 'Galeri', 'Kontak'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-2 text-stone-600 hover:text-orange-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="beranda" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/grill/1920/1080?blur=2"
          alt="Grilled Fish Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-orange-600/90 text-white text-sm font-medium tracking-wider mb-6">
            EST. 2015
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Cita Rasa Asli <br /> <span className="text-orange-400 italic">Ikan Bakar</span> Nusantara
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
            Nikmati sensasi makan lesehan yang nyaman dengan bumbu rempah pilihan yang meresap hingga ke tulang.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#menu"
              className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-medium transition-all transform hover:scale-105 shadow-lg"
            >
              Lihat Menu Kami
            </a>
            <a 
              href="#kontak"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-full font-medium transition-all"
            >
              Reservasi Tempat
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Star className="w-6 h-6" />, title: "Bahan Segar", desc: "Ikan hidup yang diolah langsung saat dipesan." },
    { icon: <Utensils className="w-6 h-6" />, title: "Resep Warisan", desc: "Bumbu rempah rahasia keluarga turun temurun." },
    { icon: <MapPin className="w-6 h-6" />, title: "Suasana Nyaman", desc: "Tempat lesehan luas cocok untuk keluarga." },
  ];

  return (
    <section id="tentang" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow border border-stone-100"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-orange-600 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-3">{feature.title}</h3>
              <p className="text-stone-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('Ikan & Cumi');
   const categories = ['Ikan & Cumi', 'Ayam & Udang', 'Pelengkap', 'Minuman'];

  const menuItems = {
    'Ikan & Cumi': [
      { name: "Ikan Bakar", desc: "Ikan segar pilihan yang dibakar dengan bumbu khas rempah Nusantara, disajikan hangat dengan sambal dan lalapan.", popular: true, image: "/Gambar/Ikan Bakar.jpg" },
      { name: "Ikan Goreng Tepung", desc: "Fillet ikan segar dilapisi tepung krispi spesial, digoreng hingga garing di luar dan lembut di dalam, cocok dinikmati bersama saus dan sambal favorit.", popular: false, image: "/Gambar/Ikan Goreng.jpg" },
      { name: "Cumi Asam Manis", desc: "Cumi segar dimasak dengan saus asam manis spesial yang seimbang antara rasa manis, asam, dan gurih.", popular: false, image: "/Gambar/Cumi Asam Manis.jpg" },
      { name: "Sup Ikan", desc: "Sup ikan segar dengan kuah bening yang kaya rempah, disajikan hangat dengan potongan sayuran segar dan perasan jeruk nipis.", popular: true, image: "/Gambar/Sup Ikan.jpg" },
    ],
    'Ayam & Udang': [
      { name: "Ayam Betutu", desc: "Ayam khas Bali dimasak dengan bumbu betutu rempah lengkap, meresap hingga ke dalam dan menghadirkan cita rasa pedas gurih yang autentik.", popular: true, image: "/Gambar/Ayam Betutu.jpg" },
      { name: "Ayam Bakar", desc: "Ayam pilihan dibakar dengan olesan bumbu khas hingga harum dan sedikit karamelisasi, disajikan dengan sambal dan lalapan segar.", popular: true, image: "/Gambar/Ayam Bakar.jpg" },
      { name: "Ayam Goreng", desc: "Ayam berbumbu tradisional digoreng hingga keemasan, renyah di luar dan juicy di dalam.", popular: true, image: "/Gambar/Ayam Goreng.jpg" },
      { name: "Udang Goreng", desc: "Udang segar dibumbui dengan rempah pilihan lalu digoreng hingga keemasan, menghasilkan rasa gurih dengan tekstur renyah di luar dan lembut di dalam.", popular: true, image: "/Gambar/Udang Goreng.jpg" },
      { name: "Udang Goreng Tepung", desc: "Udang segar dibalut tepung krispi dan digoreng hingga garing, menghadirkan tekstur renyah dengan rasa gurih yang lezat.", popular: false, image: "/Gambar/Udang Goreng Tepung.jpg" },
      { name: "Udang Goreng Tepung Asam Manis", desc: "Udang goreng tepung disiram saus asam manis spesial dengan perpaduan rasa segar, manis, dan sedikit asam yang menggugah selera.", popular: false, image: "/Gambar/Udang Goreng Tepung Asam Manis.jpg" },
    ],
    'Pelengkap': [
      { name: "Nasi Putih", desc: "Nasi putih hangat dan pulen yang menjadi pelengkap sempurna untuk berbagai pilihan lauk favorit Anda.", popular: false, image: "/Gambar/Nasi Putih.jpg" },
      { name: "Nasi Campur", desc: "Nasi putih dengan aneka lauk pilihan, sayuran, dan sambal khas yang menghadirkan perpaduan rasa lengkap dalam satu porsi.", popular: false, image: "/Gambar/Nasi Campur Baru.jpg" },
      { name: "Nasi Goreng", desc: "Nasi digoreng dengan bumbu spesial dan campuran sayuran serta telur, menghasilkan rasa gurih yang nikmat dan mengenyangkan.", popular: false, image: "/Gambar/Nasi Goreng.jpg" },
      { name: "Mie Goreng", desc: "Mie goreng dengan bumbu khas yang lezat, dipadukan dengan sayuran segar dan taburan bawang goreng.", popular: false, image: "/Gambar/Mie Goreng 2.jpg" },
      { name: "Pelecing Kangkung", desc: "Kangkung segar disajikan dengan sambal pelecing pedas khas Bali yang segar dan menggugah selera.", popular: true, image: "/Gambar/Plecing Kangkung.jpg" },
    ],
    'Minuman': [
      { name: "Es Teh Manis", desc: "Teh pilihan yang disajikan dingin dengan rasa manis yang pas dalam ukuran jumbo, menyegarkan dan cocok menemani hidangan favorit Anda.", popular: false, image: "/Gambar/Es Teh Manis.jpg" },
      { name: "Es Jeruk", desc: "Perasan jeruk segar dengan rasa manis dan sedikit asam alami, disajikan dingin untuk kesegaran maksimal.", popular: false, image: "/Gambar/Es Jeruk.jpg" },
      { name: "Es Kelapa Muda", desc: "Kelapa muda segar dengan air kelapa alami yang manis dan menyegarkan, pilihan sempurna untuk melepas dahaga.", popular: false, image: "/Gambar/Es Kelapa Muda.jpg" },
      { name: "Aneka minuman Segar", desc: "Pilihan berbagai minuman segar yang menyegarkan dan cocok untuk melengkapi santapan anda", popular: false, image: "/Gambar/Aneka Minuman Dingin.jpg" }
    ]
  };

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-medium tracking-widest uppercase text-sm">Menu Favorit</span>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-6">Hidangan Spesial Kami</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Kami menyajikan masakan dengan bahan-bahan pilihan terbaik untuk memberikan pengalaman kuliner yang tak terlupakan.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-stone-900 text-white shadow-lg'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="flex gap-4 items-start border-b border-stone-100 pb-6 group"
            >
              {item.image && (
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-stone-100">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="flex-grow flex justify-between items-start">
                <div className="pr-4">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-xl font-serif font-bold text-stone-900 group-hover:text-orange-600 transition-colors">
                      {item.name}
                    </h4>
                    {item.popular && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-orange-500 px-2 py-0.5 rounded-full">
                        Favorit
                      </span>
                    )}
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "/galeri/Gallery 1.jpg",
    "/galeri/Gallery 2.jpg",
    "/galeri/Gallery 3.jpg",
    "/galeri/Gallery 4.jpg",
    "/galeri/Gallery 5.jpg",
  ];

  return (
    <section id="galeri" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">Galeri Suasana</h2>
          <p className="text-stone-600">Intip kenyamanan dan kelezatan di Lesehan Ikan Bakar Riang.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`relative overflow-hidden rounded-2xl group ${idx === 2 ? 'md:row-span-2 md:h-full' : 'h-full'}`}
            >
              <img
                src={src}
                alt={`Gallery ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="kontak" className="bg-stone-900 text-stone-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Utensils className="h-6 w-6 text-orange-500" />
              <span className="font-serif text-2xl font-bold text-white">Ikan Bakar Riang</span>
            </div>
            <p className="mb-6 leading-relaxed">
              Menghadirkan kehangatan keluarga melalui hidangan ikan bakar istimewa dengan resep tradisional yang otentik.
            </p>

          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Kontak & Lokasi</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span>Jln seririt gilimanuk km 8 desa kalisade kec seririt Kalisada Kota buleleng, Kabupaten Buleleng, Bali 81155</span>
              </li>
             <li className="flex items-center gap-3">
  <a 
    href="https://wa.me/6282340631521" 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center gap-3 hover:text-green-600 transition"
  >
    <Phone className="w-5 h-5 text-green-500 flex-shrink-0" />
    <span>0823-4063-1521</span>
  </a>
</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Jam Operasional</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="text-white">Senin - Jumat</p>
                  <p className="text-sm">08:00 - 21:00 WITA</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="text-white">Sabtu - Minggu</p>
                  <p className="text-sm">08:00 - 21:00 WITA</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
  <a
    href="https://www.instagram.com/explore/locations/177856619449434/lesehan-ikan-bakar-riang?igsh=MWs1MXhwcnA3a284cQ=="
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-3 hover:text-pink-500 transition"
  >
    <Instagram className="w-5 h-5 text-pink-500 flex-shrink-0" />
    <span> lesehan ikan bakar riang</span>
  </a>
</li>

            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Lesehan Ikan Bakar Riang. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <MenuSection />
      <Gallery />
      <Footer />
    </div>
  );
}
