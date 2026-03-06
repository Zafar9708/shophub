import React, { useState } from 'react'
import { ShoppingCart } from 'lucide-react'

const CartIcon = () => {
  const [itemCount] = useState(3)

  return (
    <div className="relative">
      <ShoppingCart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-primary" />
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {itemCount}
        </span>
      )}
    </div>
  )
}

export default CartIcon