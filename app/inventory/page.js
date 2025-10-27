"use client"
import { addItem } from '@/utils/actions'
import React from 'react'
import { useFormStatus } from 'react-dom'
const CreateInventoryForm = () => {
  const {pending} = useFormStatus();
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="max-w-lg w-full p-8 bg-white shadow-xl rounded-xl">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
          Add New Inventory Item
        </h1>
        
        <p className="text-gray-500 mb-8 text-center">Fill out the details below to Add New Items to your Inventory.</p>
        
        <form action={addItem} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Name:</label>
            <input
              id="name"
              className="w-full p-3 text-gray-700 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out shadow-sm"
              placeholder="Enter Post Title"
              name="name"
              type="text"
            />
          </div>


            <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Quantity:</label>
            <input
              id="quantity"
              type="number"
              className="w-full p-3 text-gray-700 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out shadow-sm"
              placeholder="Enter Post Title"
              name="quantity"
            />
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              id="description"
              className="w-full p-3 text-gray-700 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out shadow-sm resize-y"
              placeholder="Enter description here..."
              name="description"
              // rows={5} 
              // maxLength={5000} 
            />
          </div>

          <button
            // disabled={!pending}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-150 ease-in-out shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Add Inventory Item
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateInventoryForm