import React from 'react';
import { LogoIcon, GoogleIcon } from './icons/Icons';

interface LoginViewProps {
  onLoginSuccess: (user: any) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  // In a real application, you would initialize the Google Identity Services client here
  // and use its API to render the button and handle the callback.
  // For this simulation, we'll just use a regular button.

  const handleLoginClick = () => {
    // This simulates a successful login callback
    onLoginSuccess({
      /* mock user data would be passed from the Google callback */
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-brand-bg">
      <div className="w-full max-w-md p-8 space-y-8 bg-brand-surface rounded-xl shadow-lg text-center">
        <div className="flex flex-col items-center">
          <LogoIcon />
          <h1 className="mt-4 text-3xl font-bold text-brand-accent">Greg Sillva</h1>
          <p className="mt-2 text-brand-muted">Direção Criativa Estratégica & Visual</p>
        </div>
        
        <div>
          <h2 className="text-xl font-semibold text-brand-text">Bem-vindo(a)</h2>
          <p className="mt-2 text-sm text-brand-muted">
            Conecte sua conta Google para salvar seus projetos na nuvem,
            integrar sua agenda e desbloquear todo o potencial da ferramenta.
          </p>
        </div>

        <div className="mt-8">
           {/* This button simulates the Google Sign-In button */}
          <button
            onClick={handleLoginClick}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 font-semibold text-brand-bg bg-white rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-white"
          >
            <GoogleIcon />
            Conectar com Google
          </button>
        </div>

        <p className="text-xs text-brand-muted/70">
          Ao continuar, você concorda em permitir que este aplicativo acesse
          informações básicas do seu perfil e crie arquivos no seu Google Drive.
        </p>
      </div>
    </div>
  );
};

export default LoginView;