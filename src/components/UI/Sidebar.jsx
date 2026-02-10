import { Search, MapPin, Calendar, Building2, Pencil, Trash2 } from 'lucide-react'

export default function Sidebar({
    locations = [],
    onSelectLocation,
    selectedLocationId,
    searchTerm,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    onAddLocationClick,
    onEditLocationClick,
    onDeleteLocationClick
}) {

    const formatDate = (dateString) => {
        if (!dateString) return null
        const d = new Date(dateString)
        if (Number.isNaN(d.getTime())) return null
        return d.toLocaleDateString('es-AR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-geo-success';
            case 'warning': return 'bg-geo-warning';
            case 'critical': return 'bg-geo-danger';
            default: return 'bg-gray-400';
        }
    };

    return (
        <div className="flex flex-col h-full bg-geo-dark/95 backdrop-blur-md border-r border-white/10 w-80 md:w-96 shrink-0 z-10 transition-all duration-300">
            {/* Header */}
            <div className="p-4 border-b border-white/10 space-y-3">
                <h2 className="text-xl font-bold text-white">Ubicaciones ({locations.length})</h2>

                {/* Search */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Buscar por nombre, dirección..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-geo-accent"
                    />
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>

                {/* Filters */}
                <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                    <button
                        onClick={() => onStatusFilterChange('all')}
                        className={`px-3 py-1 text-xs rounded-full border transition-colors whitespace-nowrap ${statusFilter === 'all' ? 'bg-white text-geo-dark border-white' : 'bg-transparent text-gray-300 border-gray-600 hover:border-white'}`}
                    >
                        Todos
                    </button>
                    <button
                        onClick={() => onStatusFilterChange('active')}
                        className={`px-3 py-1 text-xs rounded-full border transition-colors whitespace-nowrap ${statusFilter === 'active' ? 'bg-geo-success text-white border-geo-success' : 'bg-transparent text-gray-300 border-gray-600 hover:border-geo-success'}`}
                    >
                        Activos
                    </button>
                    <button
                        onClick={() => onStatusFilterChange('warning')}
                        className={`px-3 py-1 text-xs rounded-full border transition-colors whitespace-nowrap ${statusFilter === 'warning' ? 'bg-geo-warning text-white border-geo-warning' : 'bg-transparent text-gray-300 border-gray-600 hover:border-geo-warning'}`}
                    >
                        Por Vencer
                    </button>
                    <button
                        onClick={() => onStatusFilterChange('critical')}
                        className={`px-3 py-1 text-xs rounded-full border transition-colors whitespace-nowrap ${statusFilter === 'critical' ? 'bg-geo-danger text-white border-geo-danger' : 'bg-transparent text-gray-300 border-gray-600 hover:border-geo-danger'}`}
                    >
                        Críticos
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {locations.length === 0 ? (
                    <div className="text-center py-8 text-gray-400 text-sm">
                        No se encontraron ubicaciones.
                    </div>
                ) : (
                    locations.map(loc => (
                        <div
                            key={loc.id}
                            onClick={() => onSelectLocation && onSelectLocation(loc.id)}
                            className={`
                p-3 rounded-lg border cursor-pointer transition-all duration-200 group
                ${selectedLocationId === loc.id
                                    ? 'bg-geo-accent/10 border-geo-accent'
                                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'}
              `}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-semibold text-white text-sm group-hover:text-geo-accent transition-colors truncate">{loc.name}</h3>
                                </div>

                                <div className="flex items-center gap-2 ml-2">
                                    <span className={`w-2 h-2 rounded-full ${getStatusColor(loc.status)}`} title={loc.status} />
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            e.stopPropagation()
                                            onEditLocationClick && onEditLocationClick(loc.id)
                                        }}
                                        className="p-1.5 rounded-md border border-white/10 text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                        aria-label={`Editar ${loc.name}`}
                                    >
                                        <Pencil className="w-3.5 h-3.5" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            e.stopPropagation()
                                            const ok = window.confirm(`¿Eliminar "${loc.name}"? Esta acción no se puede deshacer.`)
                                            if (!ok) return
                                            onDeleteLocationClick && onDeleteLocationClick(loc.id)
                                        }}
                                        className="p-1.5 rounded-md border border-white/10 text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                        aria-label={`Eliminar ${loc.name}`}
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center text-xs text-gray-400 mb-1">
                                <MapPin className="w-3 h-3 mr-1" />
                                <span className="truncate">{loc.address}</span>
                            </div>

                            <div className="flex justify-between items-center mt-2">
                                <div className="flex items-center text-xs text-gray-300 bg-white/5 px-2 py-1 rounded">
                                    <Building2 className="w-3 h-3 mr-1" />
                                    <span>{loc.provider || 'Desconocido'}</span>
                                </div>

                                <div className="flex items-center text-xs text-geo-warning/80">
                                    <Calendar className="w-3 h-3 mr-1" />
                                    <span>{formatDate(loc.contractEndDate) || 'Desconocido'}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-white/10 bg-black/20">
                <button
                    onClick={onAddLocationClick}
                    className="w-full bg-geo-accent hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-geo-accent/20"
                >
                    <MapPin className="w-4 h-4" />
                    Nueva Ubicación
                </button>
            </div>
        </div>
    )
}
