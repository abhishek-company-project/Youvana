import React from 'react'

function Footer() {
  return (
     <footer className="bg-gray-900 text-gray-300 py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-3">YUVANA</h3>
            <p className="text-sm">Clean beauty crafted with care & science.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Products</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Follow Us</h4>
            <p className="text-sm">Instagram • Facebook • Twitter</p>
          </div>
        </div>
        <p className="text-center text-xs text-gray-500 mt-10">© 2026 YUVANA. All rights reserved.</p>
      </footer>
  )
}

export default Footer