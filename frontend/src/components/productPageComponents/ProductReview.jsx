import React from 'react'
import { Avatar, Rating } from '@mui/material'

const ProductReview = () => {
  return (
    <div className="flex gap-4 p-4 mb-4 border border-gray-100 rounded-xl bg-white shadow-sm">
        <div className="flex-shrink-0">
             <Avatar className="text-white" sx={{width: 44, height: 44, bgcolor:"#4f46e5"} }>K</Avatar>
        </div>

        <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
                <div>
                    <p className="font-semibold text-gray-900">Kushagra</p>
                    <p className="text-xs text-gray-500">June 1, 2026</p>
                </div>
            </div>

            <Rating value={4.5} name="half-rating" precision={0.5} readOnly size="small" className="mb-2" />
            
            <p className="text-gray-700 text-sm">
                Nice Product. The fabric is very comfortable and the color is exactly as shown in the pictures.
            </p>
        </div>
    </div>
  )
}

export default ProductReview