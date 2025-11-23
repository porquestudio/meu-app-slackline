import type { Profile } from '../types';
import amsLogo from '../assets/ams-logo.svg';
import wavePattern from '../assets/wave-pattern.svg';
import './AthleteCard.css';

interface AthleteCardProps {
    profile: Profile;
}

export default function AthleteCard({ profile }: AthleteCardProps) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    };

    const getModalityDisplay = () => {
        return profile.modalities
            .filter(m => m.level && m.level !== '')
            .map(m => `${m.modality}: ${m.level}`);
    };

    const modalityDisplay = getModalityDisplay();

    return (
        <div className="athlete-card">
            <div className="athlete-card-header">
                <img src={amsLogo} alt="AMS Logo" className="athlete-card-logo" />
                <div className="athlete-card-title">
                    <h3>Associação Mineira</h3>
                    <h3>de Slackline</h3>
                </div>
            </div>

            <div className="athlete-card-body">
                <div className="athlete-card-photo">
                    {profile.photo_url ? (
                        <img src={profile.photo_url} alt={profile.full_name} />
                    ) : (
                        <div className="athlete-card-photo-placeholder">
                            <span>{profile.full_name.charAt(0)}</span>
                        </div>
                    )}
                </div>

                <div className="athlete-card-info">
                    <div className="athlete-card-field">
                        <span className="athlete-card-label">Nome:</span>
                        <span className="athlete-card-value">{profile.full_name}</span>
                    </div>

                    <div className="athlete-card-field">
                        <span className="athlete-card-label">Registro:</span>
                        <span className="athlete-card-value">{profile.registration_number}</span>
                    </div>

                    <div className="athlete-card-field">
                        <span className="athlete-card-label">Nascimento:</span>
                        <span className="athlete-card-value">{formatDate(profile.birth_date)}</span>
                    </div>

                    {modalityDisplay.length > 0 && (
                        <div className="athlete-card-field">
                            <span className="athlete-card-label">Modalidades:</span>
                            <div className="athlete-card-modalities">
                                {modalityDisplay.map((mod, index) => (
                                    <span key={index} className="athlete-card-modality">
                                        {mod}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {profile.is_instructor && (
                        <div className="athlete-card-badge">
                            ⭐ Instrutor
                        </div>
                    )}
                </div>
            </div>

            <img
                src={wavePattern}
                alt=""
                className="athlete-card-wave"
                aria-hidden="true"
            />
        </div>
    );
}
