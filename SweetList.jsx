import { useState, useEffect } from 'react'
import { useSweet } from '../contexts/SweetContext'
import SweetCard from '../components/SweetCard'
import SearchFilters from '../components/SearchFilters'
import { FaFilter, FaSort } from 'react-icons/fa'

const SweetList = () => {
  const { sweets, loading, searchSweets } = useSweet()
  const [filteredSweets, setFilteredSweets] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: ''
  })

  useEffect(() => {
    setFilteredSweets(sweets)
  }, [sweets])

  const applyFilters = () => {
    let results = [...sweets]


    if (searchTerm) {
      results = results.filter(sweet =>
        sweet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sweet.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filters.category) {
      results = results.filter(sweet => sweet.category === filters.category)
    }

    if (filters.minPrice) {
      results = results.filter(sweet => sweet.price >= parseFloat(filters.minPrice))
    }
    if (filters.maxPrice) {
      results = results.filter(sweet => sweet.price <= parseFloat(filters.maxPrice))
    }

  
    results.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'quantity':
          return b.quantity - a.quantity
        case 'name':
        default:
          return a.name.localeCompare(b.name)
      }
    })

    setFilteredSweets(results)
  }

  useEffect(() => {
    applyFilters()
  }, [searchTerm, filters, sortBy, sweets])

  const categories = [...new Set(sweets.map(sweet => sweet.category))]

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Our Sweet Collection</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <FaFilter />
            <span>Filters</span>
          </button>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="quantity">Stock: High to Low</option>
          </select>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search for sweets by name or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
      </div>

      {/* Filters */}
      {showFilters && (
        <SearchFilters
          filters={filters}
          setFilters={setFilters}
          categories={categories}
          onApply={applyFilters}
          onReset={() => {
            setFilters({ category: '', minPrice: '', maxPrice: '' })
            setSearchTerm('')
          }}
        />
      )}

      {/* Results Count */}
      <div className="text-gray-600">
        Showing {filteredSweets.length} of {sweets.length} sweets
      </div>

      {/* Sweets Grid */}
      {filteredSweets.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🍬</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No sweets found</h3>
          <p className="text-gray-500">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSweets.map((sweet) => (
            <SweetCard key={sweet.id} sweet={sweet} />
          ))}
        </div>
      )}
    </div>
  )
}

export default SweetList