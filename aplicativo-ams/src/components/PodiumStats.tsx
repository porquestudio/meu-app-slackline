import { Medal } from 'lucide-react';
import './PodiumStats.css';

interface PodiumStatsProps {
    stats: {
        gold: number;
        silver: number;
        bronze: number;
        total: number;
    };
}

export default function PodiumStats({ stats }: PodiumStatsProps) {
    return (
        <div className="podium-stats card-dark">
            <h3 className="podium-stats-title">
                <Medal size={24} />
                Estatísticas de Pódio
            </h3>

            <div className="podium-stats-grid">
                <div className="podium-stat podium-stat-gold">
                    <div className="podium-stat-icon">🥇</div>
                    <div className="podium-stat-value">{stats.gold}</div>
                    <div className="podium-stat-label">Ouro</div>
                </div>

                <div className="podium-stat podium-stat-silver">
                    <div className="podium-stat-icon">🥈</div>
                    <div className="podium-stat-value">{stats.silver}</div>
                    <div className="podium-stat-label">Prata</div>
                </div>

                <div className="podium-stat podium-stat-bronze">
                    <div className="podium-stat-icon">🥉</div>
                    <div className="podium-stat-value">{stats.bronze}</div>
                    <div className="podium-stat-label">Bronze</div>
                </div>

                <div className="podium-stat podium-stat-total">
                    <div className="podium-stat-icon">🏆</div>
                    <div className="podium-stat-value">{stats.total}</div>
                    <div className="podium-stat-label">Total</div>
                </div>
            </div>
        </div>
    );
}
