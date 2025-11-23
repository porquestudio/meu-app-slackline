import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { authHelpers } from '../lib/supabase';

export default function RegisterPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        fullName: '',
        registrationNumber: '',
        birthDate: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }

        if (formData.password.length < 6) {
            setError('A senha deve ter pelo menos 6 caracteres');
            return;
        }

        setLoading(true);

        try {
            await authHelpers.signUp(
                formData.email,
                formData.password,
                formData.fullName,
                formData.registrationNumber,
                formData.birthDate
            );
            navigate('/profile');
        } catch (err: any) {
            setError(err.message || 'Erro ao criar conta');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page">
            <div className="container-sm">
                <div className="card fade-in">
                    <div className="text-center mb-xl">
                        <h1 className="gradient-text">Cadastro</h1>
                        <p className="text-secondary">Crie sua conta AMS</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="fullName">
                                Nome Completo
                            </label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                className="form-input"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="registrationNumber">
                                Número de Registro
                            </label>
                            <input
                                id="registrationNumber"
                                name="registrationNumber"
                                type="text"
                                className="form-input"
                                value={formData.registrationNumber}
                                onChange={handleChange}
                                required
                                placeholder="Ex: AMS-2024-001"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="birthDate">
                                Data de Nascimento
                            </label>
                            <input
                                id="birthDate"
                                name="birthDate"
                                type="date"
                                className="form-input"
                                value={formData.birthDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="email">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="form-input"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="password">
                                Senha
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                className="form-input"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                autoComplete="new-password"
                                minLength={6}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="confirmPassword">
                                Confirmar Senha
                            </label>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                className="form-input"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                autoComplete="new-password"
                            />
                        </div>

                        {error && (
                            <div className="form-error mb-md">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                            style={{ width: '100%' }}
                        >
                            {loading ? (
                                <span className="spinner" style={{ width: '20px', height: '20px' }}></span>
                            ) : (
                                <>
                                    <UserPlus size={20} />
                                    Criar Conta
                                </>
                            )}
                        </button>
                    </form>

                    <div className="text-center mt-lg">
                        <p style={{ color: 'var(--color-text-dark)' }}>
                            Já tem uma conta?{' '}
                            <Link to="/login" style={{ color: 'var(--color-primary)' }}>
                                Faça login
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
