import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trophy, LogOut } from 'lucide-react';
import { authHelpers, profileHelpers, championshipHelpers } from '../lib/supabase';
import AthleteCard from '../components/AthleteCard';
import PodiumStats from '../components/PodiumStats';
import type { Profile } from '../types';

export default function ProfilePage() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [podiumStats, setPodiumStats] = useState({ gold: 0, silver: 0, bronze: 0, total: 0 });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const user = await authHelpers.getCurrentUser();
            if (!user) {
                navigate('/login');
                return;
            }

            const profileData = await profileHelpers.getProfile(user.id);
            if (profileData) {
                setProfile(profileData);
                const stats = await championshipHelpers.getPodiumStats(user.id);
                setPodiumStats(stats);
            }
        } catch (error) {
            console.error('Error loading profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await authHelpers.signOut();
            navigate('/login');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    if (loading) {
        return (
            <div className="page flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="page">
                <div className="container text-center">
                    <h2>Perfil não encontrado</h2>
                    <button onClick={() => navigate('/login')} className="btn btn-primary mt-lg">
                        Voltar ao Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="container">
                <div className="flex justify-between items-center mb-xl">
                    <h1 className="gradient-text">Meu Perfil</h1>
                    <button onClick={handleLogout} className="btn btn-secondary">
                        <LogOut size={20} />
                        Sair
                    </button>
                </div>

                <div className="fade-in">
                    <AthleteCard profile={profile} />
                </div>

                <div className="flex gap-md mt-xl" style={{ justifyContent: 'center' }}>
                    <button
                        onClick={() => navigate('/edit-profile')}
                        className="btn btn-primary"
                    >
                        <Edit size={20} />
                        Editar Perfil
                    </button>
                    <button
                        onClick={() => navigate('/championships')}
                        className="btn btn-outline"
                    >
                        <Trophy size={20} />
                        Campeonatos
                    </button>
                </div>

                <div className="mt-xl">
                    <PodiumStats stats={podiumStats} />
                </div>
            </div>
        </div>
    );
}
