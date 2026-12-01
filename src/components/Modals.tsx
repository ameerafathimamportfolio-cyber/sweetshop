import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Product } from '../../shared/products';

interface ModalsProps {
  authOpen: boolean;
  searchOpen: boolean;
  onCloseAuth: () => void;
  onCloseSearch: () => void;
  products: Product[];
}

type AuthMode = 'login' | 'register';

function Modals({ authOpen, searchOpen, onCloseAuth, onCloseSearch, products }: ModalsProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [feedback, setFeedback] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>(products);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (authOpen) {
      setMode('login');
      setFeedback('');
    }
  }, [authOpen]);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setResults(products);
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchOpen, products]);

  useEffect(() => {
    if (!searchOpen) return;

    const controller = new AbortController();
    const normalizedQuery = query.trim().toLowerCase();

    const loadResults = async () => {
      try {
        const response = await fetch(`/api/products?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error('Search unavailable');

        setResults((await response.json()) as Product[]);
      } catch {
        if (controller.signal.aborted) return;

        setResults(products.filter((product) => product.name.toLowerCase().includes(normalizedQuery)));
      }
    };

    void loadResults();

    return () => controller.abort();
  }, [query, searchOpen, products]);

  useEffect(() => {
    if (!authOpen && !searchOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseAuth();
        onCloseSearch();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [authOpen, searchOpen, onCloseAuth, onCloseSearch]);

  const handleAuthSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch(`/api/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(formData.get('name') ?? '').trim(),
          email: String(formData.get('email') ?? '').trim(),
          password: String(formData.get('password') ?? ''),
        }),
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to continue right now.');
      }

      setFeedback(payload.message || 'Success!');
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Unable to continue right now.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  return (
    <>
      {authOpen && (
        <div
          className="modal-backdrop"
          id="authModal"
          onClick={(event) => {
            if (event.target === event.currentTarget) onCloseAuth();
          }}
        >
          <div className="auth-panel" role="dialog" aria-modal="true" aria-labelledby="authTabLogin">
            <button className="modal-close-btn" id="closeAuthBtn" type="button" aria-label="Close" onClick={onCloseAuth}>
              <img src="/assets/icon_close.svg" alt="Close" width="15" height="15" />
            </button>
            <div className="auth-tabs">
              <button
                className={`auth-tab${mode === 'login' ? ' active' : ''}`}
                id="authTabLogin"
                type="button"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setFeedback('');
                }}
              >
                Log in
              </button>
              <button
                className={`auth-tab${mode === 'register' ? ' active' : ''}`}
                id="authTabRegister"
                type="button"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setFeedback('');
                }}
              >
                Register
              </button>
            </div>
            <form className="auth-form" id="authForm" onSubmit={handleAuthSubmit}>
              <input
                type="text"
                id="authName"
                name="name"
                className="auth-input"
                placeholder="Full Name"
                hidden={mode === 'login'}
                required={mode === 'register'}
              />
              <input type="email" id="authEmail" name="email" className="auth-input" placeholder="Email" required />
              <input
                type="password"
                id="authPassword"
                name="password"
                className="auth-input"
                placeholder="Password"
                required
                minLength={mode === 'register' ? 6 : undefined}
              />
              <a href="#enquiry" className="auth-forgot" id="forgotLink" hidden={mode === 'register'} onClick={onCloseAuth}>
                Forgot your password?
              </a>
              <button type="submit" className="btn-gradient auth-submit" id="authSubmitBtn" disabled={authSubmitting}>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
              <p className="auth-feedback" id="authFeedback" role="status" aria-live="polite">
                {feedback}
              </p>
            </form>
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="modal-backdrop"
          id="searchModal"
          onClick={(event) => {
            if (event.target === event.currentTarget) onCloseSearch();
          }}
        >
          <div className="search-panel" role="dialog" aria-modal="true" aria-label="Search sweets">
            <div className="search-header">
              <input
                type="search"
                id="searchInput"
                className="auth-input"
                placeholder="Search sweets, gift boxes, mixtures..."
                ref={searchInputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button
                className="modal-close-btn static-close"
                id="closeSearchBtn"
                type="button"
                aria-label="Close search"
                onClick={onCloseSearch}
              >
                <img src="/assets/icon_close.svg" alt="Close" width="15" height="15" />
              </button>
            </div>
            <div className="search-results" id="searchResults">
              {results.map((product) => (
                <div className="search-result-card" key={product.name}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <strong>{product.name}</strong>
                  <span>
                    <span className="search-result-price">{product.price}</span>{' '}
                    <small className="search-result-weight">{product.weight}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Modals;
