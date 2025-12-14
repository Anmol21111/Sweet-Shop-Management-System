import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useSweet } from '../contexts/SweetContext'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaUser, FaCandyCane, FaSearch } from 'react-icons/fa'

const Dashboard = () => {
  const { user } = useAuth()
  const { sweets, searchSweets } = useSweet()
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredSweets, setFilteredSweets] = useState([])

  useEffect(() => {
    setFilteredSweets(sweets)
  }, [sweets])

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    searchSweets(e.target.value).then(setFilteredSweets)
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {user?.username}!</h1>
            <p className="text-primary-100 mt-2">Your sweet adventure awaits</p>
          </div>
          <FaUser className="text-5xl opacity-80" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-primary-100 rounded-lg">
              <FaCandyCane className="text-2xl text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Total Sweets</p>
              <p className="text-2xl font-bold">{sweets.length}</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <FaShoppingCart className="text-2xl text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">In Stock</p>
              <p className="text-2xl font-bold">
                {sweets.reduce((sum, sweet) => sum + sweet.quantity, 0)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FaUser className="text-2xl text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Your Role</p>
              <p className="text-2xl font-bold capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Quick Actions */}
      <div className="card">
        <div className="flex items-center mb-6">
          <FaSearch className="text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search for sweets..."
            value={searchTerm}
            onChange={handleSearch}
            className="input-field"
          />
        </div>

        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/sweets"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
          >
            <FaCandyCane className="text-3xl text-primary-600 mx-auto mb-2" />
            <p className="font-semibold">Browse All Sweets</p>
          </Link>
          
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
            >
              <FaUser className="text-3xl text-primary-600 mx-auto mb-2" />
              <p className="font-semibold">Admin Panel</p>
            </Link>
          )}
        </div>
      </div>

      {/* Recent Sweets */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Recently Added</h2>
          <Link to="/sweets" className="text-primary-600 hover:text-primary-700 font-medium">
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredSweets.slice(0, 3).map((sweet) => (
            <div key={sweet.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{sweet.name}</h3>
                  <p className="text-sm text-gray-500">{sweet.category}</p>
                </div>
                <span className="font-bold text-primary-600">${sweet.price}</span>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-sm">
                  <span>Stock: {sweet.quantity}</span>
                  <Link 
                    to={`/sweets/${sweet.id}`}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard