import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div>
          <h3 className="text-xl mb-4 text-secondary">Contact Us</h3>
          <p className="text-gray-400 text-xl mb-2">Kakuma Refugee Camp</p>
          <p className="text-gray-400 text-xl mb-2">Email: hopeforrefugeelife@gmail.com</p>
          <p className="text-gray-400 text-xl">Phone: +254793760952</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary">Quick Links</h3>
          <ul>
            <li className="mb-2"><a href="#home" className="text-gray-400 text-xl hover:text-white transition-colors duration-300">Home</a></li>
            <li className="mb-2"><a href="#who-we-are" className="text-gray-400 text-xl hover:text-white transition-colors duration-300">Who We Are</a></li>
            <li className="mb-2"><a href="#programs" className="text-gray-400 text-xl hover:text-white transition-colors duration-300">Programs</a></li>
            <li className="mb-2"><a href="#contact" className="text-gray-400 text-xl hover:text-white transition-colors duration-300">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 text-xl hover:text-white transition-colors duration-300">
              {/* Placeholder for Social Icon (e.g., Facebook) */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.023 24 18.063 24 12.073z"/></svg>
            </a>
            <a href="#" className="text-gray-400 text-xl hover:text-white transition-colors duration-300">
              {/* Placeholder for Social Icon (e.g., Twitter) */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
            <a href="#" className="text-gray-400 text-xl hover:text-white transition-colors duration-300">
              {/* Placeholder for Social Icon (e.g., Instagram) */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.178 0 3.585.016 4.85.071 1.17.067 1.772.249 2.22.42 1.216.451 2.323.996 3.34 2.01.923.923 1.478 2.03 1.926 3.248.17.453.352 1.053.417 2.22.054 1.264.07 1.671.07 4.849 0 3.178-.016 3.584-.071 4.85-.067 1.166-.25 1.77-.42 2.22-1.217 3.24-2.324 3.784-3.342 4.802-.923.923-2.029 1.478-3.248 1.926-.453.17-1.054.352-2.22.417-1.265.054-1.671.07-4.849.07-3.178 0-3.585-.016-4.85-.071-1.17-.067-1.772-.25-2.22-.42-1.217-.451-2.324-.996-3.342-2.01-.923-.923-1.478-2.03-1.926-3.248-.17-.453-.352-1.053-.417-2.22-.054-1.264-.07-1.671-.07-4.849 0-3.178.016-3.584.071-4.85-.067-1.166.25-1.77.42-2.22 1.217-3.24 2.324-3.784 3.342-4.802.923-.923 2.029-1.478 3.248-1.926.453-.17 1.054-.352 2.22-.417 1.265-.054 1.671-.07 4.849-.07zm0 2.163c-3.15 0-3.539.014-4.79.067-1.052.048-1.624.22-1.99.365-1.052.401-1.794.848-2.595 1.649-.801.801-1.249 1.543-1.65 2.595-.145.367-.317.938-.365 1.99-.053 1.25-.066 1.64-.066 4.791 0 3.15.013 3.54.066 4.79.048 1.052.22 1.624.365 1.99.401 1.052.849 1.794 1.65 2.595.801.801 1.543 1.249 2.595 1.65.367.145.938.317 1.99.365 1.25.053 1.64.066 4.791.066 3.15 0 3.54-.013 4.79-.066 1.052-.048 1.624-.22 1.99-.365 1.052-.401 1.794-.849 2.595-1.65.801-.801 1.249-1.543 1.65-2.595.145-.367.317-.938.365-1.99.053-1.25.066-1.64.066-4.791 0-3.15-.013-3.54-.066-4.79-.048-1.052-.22-1.624-.365-1.99-.401-1.052-.849-1.794-1.65-2.595-.801-.801-1.543-1.249-2.595-1.65-.367-.145-.938-.317-1.99-.365-1.25-.053-1.64-.066-4.791-.066zm0 5.392c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6.636c-1.45 0-2.636-1.186-2.636-2.636s1.186-2.636 2.636-2.636 2.636 1.186 2.636 2.636-1.186 2.636-2.636 2.636zm7.46-10.404c-.82 0-1.484.664-1.484 1.484s.664 1.484 1.484 1.484 1.484-.664 1.484-1.484-.664-1.484-1.484-1.484z"/></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center text-gray-500 text-xl">
        &copy; Hope for Refugees. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;