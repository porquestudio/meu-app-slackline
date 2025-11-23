import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { authHelpers, championshipHelpers } from '../lib/supabase';
import ChampionshipForm from '../components/ChampionshipForm.tsx';
import type { Championship } from '../types';
import './ChampionshipsPage.css';

export default function ChampionshipsPage() {
    const navigate = useNavigate();
    const [championships, setChampionships] = useState<Championship[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingChampionship, setEditingChampionship] = useState<Championship | null>(null);

    useEffect(() => {
        loadChampionships();
    }, []);

    const loadChampionships = async () => {
        try {
            const user = await authHelpers.getCurrentUser();
            if (!user) {
                navigate('/login');
                return;
            }

            const data = await championshipHelpers.getChampionships(user.id);
            setChampionships(data);
        } catch (error) {
            console.error('Error loading championships:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir este campeonato?')) return;

        try {
            await championshipHelpers.deleteChampionship(id);
            setChampionships(championships.filter(c => c.id !== id));
        } catch (error) {
            console.error('Error deleting championship:', error);
            alert('Erro ao excluir campeonato');
        }
    };

    const handleEdit = (championship: Championship) => {
        setEditingChampionship(championship);
        setShowForm(true);
    };

    const handleFormClose = () => {
        setShowForm(false);
        setEditingChampionship(null);
        loadChampionships();
    };

    const getMedalIcon = (placement: number) => {
        if (placement === 1) return '🥇';
        if (placement === 2) return '🥈';
        if (placement === 3) return '🥉';
        return `${placement}º`;
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    };

    if (loading) {
        return (
            <div className="page flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="container">
                <button onClick={() => navigate('/profile')} className="btn btn-secondary mb-lg">
                    <ArrowLeft size={20} />
                    Voltar
                </button>

                <div className="flex justify-between items-center mb-xl">
                    <h1 className="gradient-text">Meus Campeonatos</h1>
                    <button onClick={() => setShowForm(true)} className="btn btn-primary">
                        <Plus size={20} />
                        Adicionar
                    </button>
                </div>

                {championships.length === 0 ? (
                    <div className="card-dark text-center" style={{ padding: 'var(--spacing-2xl)' }}>
                        <p style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-lg)' }}>
                            Nenhum campeonato cadastrado ainda
                        </p>
                        <button onClick={() => setShowForm(true)} className="btn btn-primary">
                            <Plus size={20} />
                            Adicionar Primeiro Campeonato
                        </button>
                    </div>
                ) : (
                    <div className="championships-grid">
                        {championships.map((championship) => (
                            <div key={championship.id} className="championship-card card-dark fade-in">
                                <div className="championship-medal">
                                    {getMedalIcon(championship.placement)}
                                </div>
                                <h3 className="championship-name">{championship.event_name}</h3>
                                <div className="championship-details">
                                    <p><strong>Data:</strong> {formatDate(championship.event_date)}</p>
                                    <p><strong>Categoria:</strong> {championship.category}</p>
                                    <p><strong>Colocação:</strong> {championship.placement}º lugar</p>
                                </div>
                                <div className="championship-actions">
                                    <button
                                        onClick={() => handleEdit(championship)}
                                        className="btn btn-secondary"
                                        style={{ flex: 1 }}
                                    >
                                        <Edit size={16} />
                                        Editar
                                    </button>
                                    <button
                                        onClick={() => handleDelete(championship.id)}
                                        className="btn btn-outline"
                                        style={{ flex: 1, borderColor: 'var(--color-error)', color: 'var(--color-error)' }}
                                    >
                                        <Trash2 size={16} />
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {showForm && (
                    <ChampionshipForm
                        championship={editingChampionship}
                        onClose={handleFormClose}
                    />
                )}
            </div>
        </div>
    );
}
