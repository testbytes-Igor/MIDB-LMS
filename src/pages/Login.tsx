import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] =
    useState("");

  const [senha, setSenha] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function entrar() {
    try {
      setLoading(true);

      await login(email, senha);

      navigate("/");
    } catch (error: any) {
      alert(
        error.message ||
          "Erro ao realizar login."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">

      <div className="bg-slate-900 p-8 rounded-xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          MIDB LMS
        </h1>

        <div className="space-y-4">

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="
              w-full
              bg-slate-800
              text-white
              p-3
              rounded
            "
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) =>
              setSenha(e.target.value)
            }
            className="
              w-full
              bg-slate-800
              text-white
              p-3
              rounded
            "
          />

          <button
            onClick={entrar}
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              p-3
              rounded
              text-white
              font-semibold
            "
          >
            {loading
              ? "Entrando..."
              : "Entrar"}
          </button>

        </div>

      </div>

    </div>
  );
}