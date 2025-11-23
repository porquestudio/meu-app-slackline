import { useState, FormEvent, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { authHelpers, championshipHelpers } from '../lib/supabase';
import type { Championship } from '../types';
import './ChampionshipForm.css';

interface ChampionshipFormProps {
    championship?: Championship | null;
    onClose: () => void;
}

export default function ChampionshipForm({ championship, onClose }: ChampionshipFormProps) {
    const [formData, setFormData] = useState({
        event_name: '',
        event_date: '',
        category: '',
        placement: 1,
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (championship) {
            setFormData({
                event_name: championship.event_name,
                event_date: championship.event_date,
                category: championship.category,
                placement: championship.placement,
            });
        }
    }, [championship]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        try {
            const user = await authHelpers.getCurrentUser();
            if (!user) throw new Error('User not found');

            if (championship) {
                // Update existing
                await championshipHelpers.updateChampionship(championship.id, formData);
            } else {
                // Create new
                await championshipHelpers.createChampionship({
                    ...formData,
                    user_id: user.id,
                });
            }

            onClose();
        } catch (err: any) {
            setError(err.message || 'Erro ao salvar campeonato');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{championship ? 'Editar Campeonato' : 'Novo Campeonato'}</h2>
                    <button onClick={onClose} className="modal-close">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="event_name">Nome do Evento</label>
                        <input
                            id="event_name"
                            type="text"
                            className="form-input"
                            value={formData.event_name}
                            onChange={(e) => setFormData({ ...formData, event_name: e.target.value })}
                            required
                            placeholder="Ex: Campeonato Brasileiro de Slackline 2024"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="event_date">Data do Evento</label>
                        <input
                            id="event_date"
                            type="date"
                            className="form-input"
                            value={formData.event_date}
                            onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="category">Categoria</label>
                        <input
                            id="category"
                            type="text"
                            className="form-input"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            required
                            placeholder="Ex: Highline Masculino"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="placement">Colocação</label>
                        <input
                            id="placement"
                            type="number"
                            className="form-input"
                            value={formData.placement}
                            onChange={(e) => setFormData({ ...formData, placement: parseInt(e.target.value) })}
                            required
                            min="1"
                        />
                    </div>

                    {error && (
                        <div className="form-error mb-md">{error}</div>
                    )}

                    <div className="flex gap-md">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn btn-secondary"
                            style={{ flex: 1 }}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving}
                            style={{ flex: 1 }}
                        >
                            {saving ? (
                                <span className="spinner" style={{ width: '20px', height: '20px' }}></span>
                            ) : (
                                <>
                                    <Save size={20} />
                                    Salvar
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
