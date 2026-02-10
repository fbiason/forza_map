import { useState, useEffect } from 'react'
import { X, Save, MapPin } from 'lucide-react'

export default function AddLocationForm({ position, onClose, onSave }) {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        provider: '',
        contractEndDate: '',
        notes: '',
        status: 'active'
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave({
            ...formData,
            position: [position.lat, position.lng],
            id: Date.now().toString()
        })
    }

    return (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-geo-dark border border-white/20 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <MapPin className="text-geo-accent" size={20} />
                        Nueva Ubicación
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm text-blue-200 mb-4">
                        Coordenadas seleccionadas: <br />
                        <span className="font-mono text-xs text-blue-300">
                            {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
                        </span>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Nombre del Edificio / Cliente</label>
                        <input
                            required
                            type="text"
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Ej. Torre Central"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Dirección</label>
                        <input
                            required
                            type="text"
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                            value={formData.address}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                            placeholder="Ej. Av. San Martín 123"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">Proveedor</label>
                            <input
                                required
                                type="text"
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                                value={formData.provider}
                                onChange={e => setFormData({ ...formData, provider: e.target.value })}
                                placeholder="Ej. Otis"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">Fin de Contrato</label>
                            <input
                                required
                                type="date"
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                                value={formData.contractEndDate}
                                onChange={e => setFormData({ ...formData, contractEndDate: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Estado</label>
                        <select
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                            value={formData.status}
                            onChange={e => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="active">Activo (Normal)</option>
                            <option value="warning">Por Vencer (Atención)</option>
                            <option value="critical">Crítico (Problemas)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Observaciones</label>
                        <textarea
                            rows={3}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none resize-none"
                            value={formData.notes}
                            onChange={e => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="Detalles adicionales..."
                        />
                    </div>

                    <div className="pt-2 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors text-sm"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 rounded-lg bg-geo-accent text-white hover:bg-blue-600 transition-colors text-sm font-medium flex justify-center items-center gap-2"
                        >
                            <Save size={16} />
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
