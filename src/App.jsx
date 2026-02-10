import { useState } from 'react'
import Sidebar from './components/UI/Sidebar'
import MapView from './components/Map/MapView'
import AddLocationForm from './components/UI/AddLocationForm'
import { Menu, Plus } from 'lucide-react'
import { MOCK_LOCATIONS } from './data/mockData'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [locations, setLocations] = useState(MOCK_LOCATIONS)
  const [selectedLocationId, setSelectedLocationId] = useState(null)

  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Add Location State
  const [isAddingLocation, setIsAddingLocation] = useState(false)
  const [newLocationPos, setNewLocationPos] = useState(null)

  // Edit Location State
  const [isEditingLocation, setIsEditingLocation] = useState(false)
  const [editingLocationId, setEditingLocationId] = useState(null)

  // Filtered locations
  const filteredLocations = locations.filter(loc => {
    const q = searchTerm.toLowerCase()
    const matchesSearch = (loc.name || '').toLowerCase().includes(q) ||
      (loc.address || '').toLowerCase().includes(q) ||
      (loc.provider || '').toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'all' || loc.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Mobile toggle logic
  const toggle = () => setIsOpen(!isOpen)

  // Handle location selection
  const handleLocationSelect = (id) => {
    setSelectedLocationId(id)
    if (window.innerWidth < 768) {
      setIsOpen(false)
    }
  }

  // Add Location Logic
  const handleStartAddLocation = () => {
    setIsAddingLocation(true)
    setNewLocationPos(null)
    // Close sidebar on mobile to show map
    if (window.innerWidth < 768) {
      setIsOpen(false)
    }
  }

  const handleMapClick = (latlng) => {
    setNewLocationPos(latlng)
  }

  const handleSaveLocation = (newLocationData) => {
    setLocations([...locations, newLocationData])
    setIsAddingLocation(false)
    setNewLocationPos(null)
    // Select the new location
    setSelectedLocationId(newLocationData.id)
  }

  const handleStartEditLocation = (id) => {
    setEditingLocationId(id)
    setIsEditingLocation(true)
    setSelectedLocationId(id)
    if (window.innerWidth < 768) {
      setIsOpen(false)
    }
  }

  const handleCancelEditLocation = () => {
    setIsEditingLocation(false)
    setEditingLocationId(null)
  }

  const handleUpdateLocation = (updatedLocation) => {
    setLocations(prev => prev.map(loc => (loc.id === updatedLocation.id ? { ...loc, ...updatedLocation } : loc)))
    setIsEditingLocation(false)
    setEditingLocationId(null)
  }

  const handleDeleteLocation = (id) => {
    setLocations(prev => prev.filter(loc => loc.id !== id))
    if (selectedLocationId === id) {
      setSelectedLocationId(null)
    }
    if (editingLocationId === id) {
      setIsEditingLocation(false)
      setEditingLocationId(null)
    }
  }

  const handleCancelAddLocation = () => {
    setIsAddingLocation(false)
    setNewLocationPos(null)
  }

  return (
    <div className="flex h-screen w-full bg-geo-dark overflow-hidden relative">
      {/* Add Location Banner */}
      {isAddingLocation && !newLocationPos && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] bg-geo-accent text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
          <Plus className="animate-pulse" />
          <span className="font-medium">Haga clic en el mapa para ubicar el punto</span>
          <button
            onClick={handleCancelAddLocation}
            className="ml-2 bg-black/20 hover:bg-black/30 rounded-full p-1 transition-colors"
          >
            Esc
          </button>
        </div>
      )}

      {/* Mobile Toggle Button */}
      <button
        className="absolute top-4 left-4 z-[999] md:hidden p-2 bg-geo-dark/80 text-white rounded-md backdrop-blur-sm shadow-lg border border-white/10"
        onClick={toggle}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar Container */}
      <div
        className={`fixed md:relative z-[998] h-full shadow-2xl transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <Sidebar
          locations={filteredLocations}
          onSelectLocation={handleLocationSelect}
          selectedLocationId={selectedLocationId}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onAddLocationClick={handleStartAddLocation}
          onEditLocationClick={handleStartEditLocation}
          onDeleteLocationClick={handleDeleteLocation}
          className="h-full"
        />
      </div>

      {/* Main Content (Map) */}
      <main className="flex-1 relative h-full w-full z-0">
        <MapView
          locations={filteredLocations}
          selectedLocationId={selectedLocationId}
          onSelectLocation={handleLocationSelect}
          isAddingLocation={isAddingLocation}
          onMapClick={handleMapClick}
        />
      </main>

      {/* Add Location Modal */}
      {isAddingLocation && newLocationPos && (
        <AddLocationForm
          position={newLocationPos}
          onClose={handleCancelAddLocation}
          onSave={handleSaveLocation}
        />
      )}

      {/* Edit Location Modal */}
      {isEditingLocation && editingLocationId && (
        <AddLocationForm
          mode="edit"
          location={locations.find(l => l.id === editingLocationId)}
          onClose={handleCancelEditLocation}
          onSave={handleUpdateLocation}
        />
      )}
    </div>
  )
}

export default App
