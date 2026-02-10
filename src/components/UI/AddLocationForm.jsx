import { useState, useEffect, useRef } from 'react'
import { X, Save, MapPin } from 'lucide-react'

export default function AddLocationForm({
    mode = 'add',
    position,
    location,
    onClose,
    onSave
}) {
    const prevKnownValuesRef = useRef(null)
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        provider: '',
        contractEndDate: '',
        notes: '',
        status: 'active'
    })

    const [unknownDetails, setUnknownDetails] = useState(false)

    useEffect(() => {
        if (mode === 'edit' && location) {
            const nextFormData = {
                name: location.name || '',
                address: location.address || '',
                provider: location.provider || '',
                contractEndDate: location.contractEndDate || '',
                notes: location.notes || '',
                status: location.status || 'active'
            }
            setFormData(nextFormData)

            const isUnknown = (nextFormData.provider === 'Desconocido') && !nextFormData.contractEndDate && nextFormData.status === 'unknown'
            setUnknownDetails(isUnknown)
            prevKnownValuesRef.current = null
        }
    }, [mode, location])

    const handleToggleUnknownDetails = () => {
        setUnknownDetails(prev => {
            const next = !prev

            if (next) {
                prevKnownValuesRef.current = {
                    provider: formData.provider,
                    contractEndDate: formData.contractEndDate,
                    status: formData.status
                }
                setFormData(curr => ({
                    ...curr,
                    provider: 'Desconocido',
                    contractEndDate: '',
                    status: 'unknown'
                }))
            } else {
                const restore = prevKnownValuesRef.current
                setFormData(curr => ({
                    ...curr,
                    provider: restore?.provider ?? '',
                    contractEndDate: restore?.contractEndDate ?? '',
                    status: restore?.status ?? 'active'
                }))
                prevKnownValuesRef.current = null
            }

            return next
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (mode === 'edit') {
            onSave({
                ...location,
                ...formData,
                id: location?.id
            })
            return
        }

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
                        {mode === 'edit' ? 'Editar Ubicación' : 'Nueva Ubicación'}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    {position && (
                        <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm text-blue-200 mb-4">
                            Coordenadas seleccionadas: <br />
                            <span className="font-mono text-xs text-blue-300">
                                {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
                            </span>
                        </div>
                    )}

                    {mode === 'edit' && (
                        <button
                            type="button"
                            onClick={handleToggleUnknownDetails}
                            className="w-full flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10 transition-colors"
                        >
                            <span className="text-gray-200">Marcar datos como desconocidos</span>
                            <span
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${unknownDetails ? 'bg-geo-accent' : 'bg-white/20'}`}
                            >
                                <span
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${unknownDetails ? 'translate-x-5' : 'translate-x-1'}`}
                                />
                            </span>
                        </button>
                    )}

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
                                required={mode !== 'edit'}
                                type="text"
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                                value={formData.provider}
                                onChange={e => setFormData({ ...formData, provider: e.target.value })}
                                placeholder="Ej. Otis"
                                disabled={mode === 'edit' && unknownDetails}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">Fin de Contrato</label>
                            {(mode === 'edit' && unknownDetails) ? (
                                <div className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300">
                                    Desconocido
                                </div>
                            ) : (
                                <input
                                    required={mode !== 'edit'}
                                    type="date"
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                                    value={formData.contractEndDate}
                                    onChange={e => setFormData({ ...formData, contractEndDate: e.target.value })}
                                />
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-400 mb-1">Estado</label>
                        <select
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-geo-accent focus:border-geo-accent outline-none"
                            value={formData.status}
                            onChange={e => setFormData({ ...formData, status: e.target.value })}
                            disabled={mode === 'edit' && unknownDetails}
                        >
                            <option value="active">Activo (Normal)</option>
                            <option value="warning">Por Vencer (Atención)</option>
                            <option value="critical">Crítico (Problemas)</option>
                            <option value="unknown">Desconocido</option>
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
