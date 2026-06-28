import { useState } from "react";
import axios from "axios";

function UrlForm() {
    const [longUrl, setLongUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    const validateUrl = (url) => {
        try {
            // Check basic structure
            const parsed = new URL(url);
            return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch (_) {
            return false;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setShortUrl("");

        const trimmedUrl = longUrl.trim();
        if (!trimmedUrl) {
            setError("Please enter a URL to shorten.");
            return;
        }

        if (!validateUrl(trimmedUrl)) {
            setError("Please enter a valid URL (e.g. https://example.com).");
            return;
        }

        setIsLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/shorten",
                {
                    longUrl: trimmedUrl,
                }
            );

            setShortUrl(
                `http://localhost:5000/${response.data.shortId}`
            );
            setLongUrl("");
        } catch (err) {
            console.error(err);
            setError("Failed to shorten the URL. Please check the backend connection.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy URL:", err);
        }
    };

    return (
        <div className="container">
            <div className="logo-container">
                <div className="logo-icon">S</div>
                <span className="brand-name">Shortenly</span>
            </div>

            <h1>Shorten your links</h1>
            <p className="description">
                Create clean, memorable links in seconds. Perfect for social sharing, messaging, and emails.
            </p>

            {error && (
                <div className="error-message">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <span>{error}</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="input-wrapper">
                    <input
                        type="text"
                        placeholder="Paste your long link here..."
                        value={longUrl}
                        onChange={(e) => setLongUrl(e.target.value)}
                        disabled={isLoading}
                        autoFocus
                    />
                </div>

                <button type="submit" disabled={isLoading}>
                    {isLoading ? (
                        <>
                            <div className="spinner"></div>
                            <span>Shortening...</span>
                        </>
                    ) : (
                        "Shorten URL"
                    )}
                </button>
            </form>

            {shortUrl && (
                <div className="result-card">
                    <span className="result-label">Your Shortened URL</span>
                    <div className="result-url-container">
                        <a
                            className="short-url"
                            href={shortUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {shortUrl}
                        </a>
                        <button 
                            type="button" 
                            className="copy-btn" 
                            onClick={handleCopy}
                            title="Copy link"
                            aria-label="Copy shortened link"
                        >
                            {copied ? (
                                <>
                                    <span className="copy-tooltip">Copied!</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </>
                            ) : (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UrlForm;