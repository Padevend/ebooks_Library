import React, { useState, useMemo, useCallback } from 'react';
import { Search, Book, Download, HardDrive, Sparkles, Zap, Star } from 'lucide-react';
import Ebooks1 from "../data/01.json"
import Ebooks2 from "../data/02.json"

interface Ebook {
  name: string;
  link: string;
  size: number | null;
  index: number;
}

const ebooks: Ebook[] = [...Ebooks1, ...Ebooks2]

const EbookLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const itemsPerPage: number = 18;

  const formatFileSize = useCallback((bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }, []);

  const filteredEbooks = useMemo<Ebook[]>(() => {
    const searchLower = searchTerm.toLowerCase().trim();
    if (!searchLower) return ebooks;
    
    return ebooks.filter((ebook: Ebook) => 
      ebook.name.toLowerCase().includes(searchLower)
    );
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredEbooks.length / itemsPerPage);
  
  const paginatedEbooks = useMemo<Ebook[]>(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredEbooks.slice(startIndex, endIndex);
  }, [filteredEbooks, currentPage, itemsPerPage]);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  }, []);

  const handlePageChange = useCallback((page: number): void => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const getPageNumbers = useMemo<number[]>(() => {
    const pages: number[] = [];
    const maxVisible = 7;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }, [currentPage, totalPages]);

  const gradients = [
    'from-purple-600 via-pink-600 to-red-600',
    'from-blue-600 via-cyan-600 to-teal-600',
    'from-indigo-600 via-purple-600 to-pink-600',
    'from-green-600 via-emerald-600 to-teal-600',
    'from-orange-600 via-red-600 to-pink-600',
    'from-cyan-600 via-blue-600 to-indigo-600',
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-black/80 backdrop-blur-xl border-b border-purple-500/20 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Title Section */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur-lg opacity-50"></div>
                <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Digital Library
                </h1>
                <p className="text-sm text-gray-400 mt-1">Explorez votre collection</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 px-6 py-3 rounded-full border border-purple-500/30">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-lg font-semibold text-white">
                {filteredEbooks.length.toLocaleString()}
              </span>
              <span className="text-gray-400">ebooks</span>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-purple-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Recherchez parmi des milliers d'ebooks..."
                className="w-full pl-16 pr-6 py-5 bg-gray-900/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-white placeholder-gray-500 text-lg"
              />
              <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
                <Star className="w-5 h-5 text-yellow-400 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-12">
        {paginatedEbooks.length === 0 ? (
          <div className="text-center py-32">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-purple-600/20 rounded-full blur-2xl"></div>
              <Book className="relative w-24 h-24 text-purple-400 mx-auto mb-6" />
            </div>
            <p className="text-gray-400 text-2xl font-light">Aucun ebook trouvé</p>
            <p className="text-gray-600 mt-2">Essayez une autre recherche</p>
          </div>
        ) : (
          <>
            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 mb-16">
              {paginatedEbooks.map((ebook: Ebook, idx: number) => (
                <a
                  key={ebook.index}
                  href={ebook.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredIndex(ebook.index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="group relative"
                >
                  {/* Glow Effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${gradients[idx % gradients.length]} rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-all duration-500`}></div>
                  
                  {/* Card */}
                  <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700/50 group-hover:border-purple-500/50 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-2">
                    {/* Cover */}
                    <div className={`relative h-64 bg-gradient-to-br  flex items-center justify-center overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/20"></div>
                      <Book className="relative w-20 h-20 text-white/90 group-hover:scale-125 transition-transform duration-500" />
                      
                      {/* Overlay on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <Download className="w-6 h-6 text-white mb-2 animate-bounce" />
                        </div>
                      </div>

                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                    </div>
                    
                    {/* Info */}
                    <div className="p-4 bg-gradient-to-b from-gray-900 to-black">
                      <h3 className="font-semibold text-white text-sm mb-3 line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all min-h-[2.5rem]">
                        {ebook.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-xs">
                          <div className="p-1.5 bg-purple-600/20 rounded-lg border border-purple-500/30">
                            <HardDrive className="w-3.5 h-3.5 text-purple-400" />
                          </div>
                          <span className="text-gray-400 font-medium">{formatFileSize(ebook.size || 0)}</span>
                        </div>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
                      </div>
                    </div>

                    {/* Index Badge */}
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-purple-500/30">
                      <span className="text-xs font-bold text-purple-400">#{ebook.index}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-3">
                <button
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-500 hover:to-pink-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg shadow-purple-500/30"
                >
                  Précédent
                </button>
                
                {getPageNumbers[0] > 1 && (
                  <>
                    <button
                      onClick={() => handlePageChange(1)}
                      className="px-4 py-3 rounded-xl bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 text-gray-300 font-semibold hover:bg-gray-700 hover:border-purple-500/50 transition-all transform hover:scale-105"
                    >
                      1
                    </button>
                    {getPageNumbers[0] > 2 && <span className="text-gray-600 text-2xl">...</span>}
                  </>
                )}
                
                {getPageNumbers.map((page: number) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-4 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                      currentPage === page
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-110'
                        : 'bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 text-gray-300 hover:bg-gray-700 hover:border-purple-500/50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                
                {getPageNumbers[getPageNumbers.length - 1] < totalPages && (
                  <>
                    {getPageNumbers[getPageNumbers.length - 1] < totalPages - 1 && (
                      <span className="text-gray-600 text-2xl">...</span>
                    )}
                    <button
                      onClick={() => handlePageChange(totalPages)}
                      className="px-4 py-3 rounded-xl bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 text-gray-300 font-semibold hover:bg-gray-700 hover:border-purple-500/50 transition-all transform hover:scale-105"
                    >
                      {totalPages}
                    </button>
                  </>
                )}
                
                <button
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-500 hover:to-pink-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg shadow-purple-500/30"
                >
                  Suivant
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-black/80 backdrop-blur-xl border-t border-purple-500/20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <div className="relative">
                <div className="relative px-8 py-6 rounded-2xl">
                  <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    MBAH-NDAM Pavel
                  </p>
                  <div className="flex items-center justify-center space-x-2 text-gray-400">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <p className="text-lg">+237 659 155 723</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-gray-400">
                Développé avec <span className="text-pink-400">React</span> & <span className="text-blue-400">TailwindCSS</span>
              </p>
              <p className="text-gray-600 text-sm">
                © {new Date().getFullYear()} Tous droits réservés • Propulsé par la technologie moderne
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EbookLibrary;