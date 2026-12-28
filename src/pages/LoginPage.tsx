import { useState, type FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth, type AuthErrorKind } from "../store/auth";
import { useT } from "../store/lang";
import { LangSwitch } from "../components/LangSwitch";

/** Lỗi/thông báo giữ dạng khóa, để đổi ngôn ngữ thì câu đang hiện cũng đổi theo. */
type LoginError = AuthErrorKind | "emailRequired";

/** F12 — ログイン (Firebase Authentication). */
export function LoginPage() {
  const t = useT();
  const user = useAuth((s) => s.user);
  const login = useAuth((s) => s.login);
  const resetPassword = useAuth((s) => s.resetPassword);
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<LoginError | null>(null);
  const [resetSent, setResetSent] = useState(false);
  const [pending, setPending] = useState(false);

  const from = (location.state as { from?: string } | null)?.from ?? "/";
  if (user) return <Navigate to={from} replace />;

  const signIn = async (address: string, secret: string) => {
    setResetSent(false);
    setError(null);
    setPending(true);
    const failure = await login(address, secret);
    setPending(false);
    if (failure) setError(failure);
    else navigate(from, { replace: true });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void signIn(email, password);
  };

  const requestReset = async () => {
    setError(null);
    setResetSent(false);
    if (!email.trim()) {
      setError("emailRequired");
      return;
    }
    const failure = await resetPassword(email);
    // Không tiết lộ email có tồn tại hay không: chỉ báo lỗi mạng / quá số lần.
    if (failure === "network" || failure === "tooManyRequests") setError(failure);
    else setResetSent(true);
  };

  const input = "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-ink";
  return (
    <main className="relative flex min-h-full items-center justify-center px-4 py-10">
      <div className="absolute top-4 right-4">
        <LangSwitch />
      </div>
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-panel p-8 shadow-sm" noValidate>
        <p className="text-center text-xl font-bold tracking-[0.2em]">VITAL BELT</p>
        <p className="mt-1 text-center text-xs text-muted">{t.app.subtitle}</p>
        <label className="mt-8 block text-xs font-medium">
          {t.login.email}
          <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        </label>
        <label className="mt-4 block text-xs font-medium">
          {t.login.password}
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        </label>
        {error && <p role="alert" className="mt-3 text-xs text-priority">{t.login.errors[error]}</p>}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-md bg-ink py-2.5 text-sm font-medium text-white hover:brightness-125 disabled:opacity-60"
        >
          {pending ? t.login.pending : t.login.submit}
        </button>
        {__DEV_LOGIN__ && (
          <button
            type="button"
            disabled={pending}
            onClick={() => __DEV_LOGIN__ && void signIn(__DEV_LOGIN__.email, __DEV_LOGIN__.password)}
            className="mt-2 w-full rounded-md border border-dashed border-line py-2 text-xs text-muted hover:bg-subtle disabled:opacity-60"
            title={__DEV_LOGIN__.email}
          >
            {/* Đăng nhập nhanh bằng tài khoản demo — chỉ hiện ở môi trường dev */}
            {t.login.demo}
          </button>
        )}
        <button type="button" onClick={requestReset} className="mt-3 block w-full text-center text-[11px] text-muted hover:underline">
          {t.login.forgot}
        </button>
        {resetSent && <p role="status" className="mt-2 text-center text-[11px] text-muted">{t.login.resetSent}</p>}
      </form>
    </main>
  );
}
