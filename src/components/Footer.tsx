export function Footer() {
  return (
    <footer className="bg-zinc-950 py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <a href="#" className="text-2xl font-bold text-white tracking-tighter">
              STUDIO<span className="text-amber-500">TECH</span>
            </a>
            <p className="text-gray-500 mt-2 text-sm">
              Treinamento exclusivo na Bela Vista, SP.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Google Maps</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Studio Tech Trainer. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
