export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-navy-dark text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          &copy; 2026 Evidence AI. Built in Sydney for Australian SIL providers.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-sm hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
