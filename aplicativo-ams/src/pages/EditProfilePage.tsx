import { useState, useEffect } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Upload } from 'lucide-react';
import { authHelpers, profileHelpers } from '../lib/supabase';
import type { Profile, ModalityLevel } from '../types';

export default function EditProfilePage() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    const modalities: ModalityLevel['modality'][] = ['Highline', 'Longline', 'Trickline', 'Waterline'];
    const levels: ModalityLevel['level'][] = ['', 'Iniciante', 'Intermediário', 'Avançado', 'Profissional'];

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
                setPhotoPreview(profileData.photo_url);
            }
        } catch (error) {
            console.error('Error loading profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPhotoFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleModalityChange = (modality: ModalityLevel['modality'], level: ModalityLevel['level']) => {
        if (!profile) return;

        const existingIndex = profile.modalities.findIndex(m => m.modality === modality);
        const newModalities = [...profile.modalities];

        if (existingIndex >= 0) {
            newModalities[existingIndex] = { modality, level };
        } else {
            newModalities.push({ modality, level });
        }

        setProfile({ ...profile, modalities: newModalities });
    };

    const getModalityLevel = (modality: ModalityLevel['modality']): ModalityLevel['level'] => {
        const found = profile?.modalities.find(m => m.modality === modality);
        return found?.level || '';
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!profile) return;

        setError('');
        setSaving(true);

        try {
            const user = await authHelpers.getCurrentUser();
            if (!user) throw new Error('User not found');

            let photoUrl = profile.photo_url;

            // Upload photo if changed
            if (photoFile) {
                setUploading(true);
                photoUrl = await profileHelpers.uploadAvatar(user.id, photoFile);
                setUploading(false);
            }

            // Update profile
            await profileHelpers.updateProfile(user.id, {
                full_name: profile.full_name,
                birth_date: profile.birth_date,
                registration_number: profile.registration_number,
                modalities: profile.modalities,
                is_instructor: profile.is_instructor,
                photo_url: photoUrl,
            });

            navigate('/profile');
        } catch (err: any) {
            setError(err.message || 'Erro ao salvar perfil');
            setUploading(false);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="page flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="page">
            <div className="container-sm">
                <button onClick={() => navigate('/profile')} className="btn btn-secondary mb-lg">
                    <ArrowLeft size={20} />
                    Voltar
                </button>

                <div className="card fade-in">
                    <h1 className="gradient-text text-center mb-xl">Editar Perfil</h1>

                    <form onSubmit={handleSubmit}>
                        {/* Photo Upload */}
                        <div className="form-group">
                            <label className="form-label">Foto</label>
                            <div className="flex flex-col items-center gap-md">
                                {photoPreview && (
                                    <img
                                        src={photoPreview}
                                        alt="Preview"
                                        style={{
                                            width: '150px',
                                            height: '180px',
                                            objectFit: 'cover',
                                            borderRadius: 'var(--radius-lg)',
                                            border: '3px solid var(--color-primary)'
                                        }}
                                    />
                                )}
                                <label htmlFor="photo-upload" className="btn btn-outline" style={{ cursor: 'pointer' }}>
                                    <Upload size={20} />
                                    {uploading ? 'Enviando...' : 'Escolher Foto'}
                                </label>
                                <input
                                    id="photo-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                    style={{ display: 'none' }}
                                />
                            </div>
                        </div>

                        {/* Personal Info */}
                        <div className="form-group">
                            <label className="form-label" htmlFor="fullName">Nome Completo</label>
                            <input
                                id="fullName"
                                type="text"
                                className="form-input"
                                value={profile.full_name}
                                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="registrationNumber">Número de Registro</label>
                            <input
                                id="registrationNumber"
                                type="text"
                                className="form-input"
                                value={profile.registration_number}
                                onChange={(e) => setProfile({ ...profile, registration_number: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="birthDate">Data de Nascimento</label>
                            <input
                                id="birthDate"
                                type="date"
                                className="form-input"
                                value={profile.birth_date}
                                onChange={(e) => setProfile({ ...profile, birth_date: e.target.value })}
                                required
                            />
                        </div>

                        {/* Modalities */}
                        <div className="form-group">
                            <label className="form-label">Modalidades e Níveis</label>
                            {modalities.map((modality) => (
                                <div key={modality} className="mb-md">
                                    <label className="form-label" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>
                                        {modality}
                                    </label>
                                    <select
                                        className="form-select"
                                        value={getModalityLevel(modality)}
                                        onChange={(e) => handleModalityChange(modality, e.target.value as ModalityLevel['level'])}
                                    >
                                        {levels.map((level) => (
                                            <option key={level} value={level}>
                                                {level || 'Não pratica'}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ))}
                        </div>

                        {/* Instructor */}
                        <div className="form-group">
                            <label className="flex items-center gap-sm" style={{ cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={profile.is_instructor}
                                    onChange={(e) => setProfile({ ...profile, is_instructor: e.target.checked })}
                                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                />
                                <span className="form-label" style={{ marginBottom: 0 }}>Sou Instrutor</span>
                            </label>
                        </div>

                        {error && (
                            <div className="form-error mb-md">{error}</div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving || uploading}
                            style={{ width: '100%' }}
                        >
                            {saving ? (
                                <span className="spinner" style={{ width: '20px', height: '20px' }}></span>
                            ) : (
                                <>
                                    <Save size={20} />
                                    Salvar Alterações
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
