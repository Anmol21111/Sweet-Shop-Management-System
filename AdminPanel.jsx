import { useState, useEffect } from 'react'
import { useSweet } from '../contexts/SweetContext'
import { FaPlus, FaEdit, FaTrash, FaBoxOpen } from 'react-icons/fa'
import toast from 'react-hot-toast'

const AdminPanel = () => {
  const { sweets, createSweet, updateSweet, deleteSweet, restockSweet } = useSweet()
  const [showModal, setShowModal] = useState(false)
  const [editingSweet, setEditingSweet] = useState(null)
  const [restockSweetId, setRestockSweetId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    description: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingSweet) {
        await updateSweet(editingSweet.id, formData)
        toast.success('Sweet updated successfully!')
      } else {
        await createSweet(formData)
        toast.success('Sweet added successfully!')
      }
      setShowModal(false)
      resetForm()
    } catch (error) {
      toast.error('Failed to save sweet')
    }
  }

  const handleEdit = (sweet) => {
    setEditingSweet(sweet)
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity,
      description: sweet.description || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        await deleteSweet(id)
        toast.success('Sweet deleted successfully!')
      } catch (error) {
        toast.error('Failed to delete sweet')
      }
    }
  }

  const handleRestock = async (sweetId, quantity) => {
    try {
      await restockSweet(sweetId, parseInt(quantity))
      toast.success('Sweet restocked successfully!')
      setRestockSweetId(null)
    } catch (error) {
      toast.error('Failed to restock sweet')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      price: '',
      quantity: '',
      description: ''
    })
    setEditingSweet(null)
  }

  const categories = [...new Set(sweets.map(sweet => sweet.category))]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        <button
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <FaPlus />
          <span>Add New Sweet</span>
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="text-sm text-gray-500">Total Sweets</div>
          <div className="text-2xl font-bold">{sweets.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Total Stock</div>
          <div className="text-2xl font-bold">
            {sweets.reduce((sum, sweet) => sum + sweet.quantity, 0)}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Low Stock (< 10)</div>
          <div className="text-2xl font-bold text-red-600">
            {sweets.filter(s => s.quantity < 10).length}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Categories</div>
          <div className="text-2xl font-bold">{categories.length}</div>
        </div>
      </div>

      {/* Sweets Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Name</th>
                <th className="text-left py-3 px-4">Category</th>
                <th className="text-left py-3 px-4">Price</th>
                <th className="text-left py-3 px-4">Stock</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sweets.map((sweet) => (
                <tr key={sweet.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium">{sweet.name}</div>
                      <div className="text-sm text-gray-500 truncate max-w-xs">
                        {sweet.description}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-800">
                      {sweet.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold">${sweet.price}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className={sweet.quantity < 10 ? 'text-red-600 font-bold' : ''}>
                        {sweet.quantity}
                      </span>
                      {sweet.quantity < 10 && (
                        <span className="text-xs text-red-500">Low!</span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(sweet)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        title="Edit"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => setRestockSweetId(sweet.id)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded"
                        title="Restock"
                      >
                        <FaBoxOpen />
                      </button>
                      <button
                        onClick={() => handleDelete(sweet.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">
                {editingSweet ? 'Edit Sweet' : 'Add New Sweet'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="input-field"
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Price *
                    </label>
                    <input
                      type="number"
                      name="price"
                      step="0.01"
                      min="0"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Quantity *
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      min="0"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="input-field"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false)
                      resetForm()
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingSweet ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Restock Modal */}
      {restockSweetId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Restock Sweet</h2>
              <form onSubmit={(e) => {
                e.preventDefault()
                const quantity = e.target.quantity.value
                handleRestock(restockSweetId, quantity)
              }}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity to Add *
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    required
                    className="input-field"
                    placeholder="Enter quantity"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setRestockSweetId(null)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Restock
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel