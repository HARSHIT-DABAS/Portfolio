export const Footer = () => {
  return (
    <footer className="w-full bg-[#050505] py-12 border-t border-batman-gray/30 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center z-10 relative">
        <h2 className="text-2xl font-bold tracking-widest text-white mb-4">
          HARSHIT DABAS
        </h2>
        <p className="text-gray-500 mb-6 text-sm">
          Building the future, one line of code at a time.
        </p>
        <div className="text-gray-600 text-xs tracking-wider">
          © {new Date().getFullYear()} HARSHIT DABAS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};
