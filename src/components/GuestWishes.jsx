import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Heart,
  MessageSquareHeart,
} from 'lucide-react';

import API from '../services/api';
import './GuestWishes.css';

const EMOJIS = ['❤️', '💕', '🥰', '😍', '😊', '🎉', '💐', '✨'];

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

export default function GuestWishes() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [wishes, setWishes] = useState([]);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const hasLoaded = useRef(false);
  const fetchPromise = useRef(null);

  // Fetch wishes with automatic retries
  const fetchWishes = useCallback(async () => {
    if (hasLoaded.current) return;

    if (fetchPromise.current) {
      return fetchPromise.current;
    }

    const request = (async () => {
      setLoading(true);
      setError('');

      try {
        let lastError;

        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const response = await fetch(`${API}/wishes`);

            if (!response.ok) {
              throw new Error('Unable to load wishes.');
            }

            const data = await response.json();

            setWishes(data.wishes || []);
            hasLoaded.current = true;

            return;
          } catch (err) {
            lastError = err;

            if (attempt < 2) {
              await delay(2500);
            }
          }
        }

        throw lastError;
      } catch {
        setError(
          'Our messages are taking a little longer than expected. Please try again.'
        );
      } finally {
        setLoading(false);
        fetchPromise.current = null;
      }
    })();

    fetchPromise.current = request;

    return request;
  }, []);

  // Wake Render and preload wishes
  useEffect(() => {
    let cancelled = false;

    const initializeWishes = async () => {
      try {
        await fetch(`${API}/health`);
      } catch {
        // The wishes request will retry automatically.
      }

      if (!cancelled) {
        await fetchWishes();
      }
    };

    initializeWishes();

    return () => {
      cancelled = true;
    };
  }, [fetchWishes]);

  // Retry if the modal opens before wishes are loaded
  useEffect(() => {
    if (isOpen && !hasLoaded.current) {
      fetchWishes();
    }
  }, [isOpen, fetchWishes]);

  // Submit a new wish
  const handleSubmit = async e => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName || !trimmedComment || submitting) return;

    try {
      setSubmitting(true);
      setError('');
      setSuccess('');

      const response = await fetch(`${API}/wishes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          comment: trimmedComment,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to post your wish.');
      }

      setWishes(prev => [data.wish, ...prev]);
      hasLoaded.current = true;

      setName('');
      setComment('');
      setShowEmojiPicker(false);

      setSuccess('Your wish has been posted successfully!');
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  // Add emoji to message
  const handleEmojiClick = emoji => {
    setComment(prev => {
      if (prev.length + emoji.length > 500) return prev;
      return `${prev}${emoji}`;
    });
  };

  // Close modal
  const closeModal = () => {
    setIsOpen(false);
    setError('');
    setSuccess('');
    setShowEmojiPicker(false);
  };

  return (
    <>
      <button
        className="guest-wishes-trigger"
        onClick={() => setIsOpen(true)}
        aria-label="Open guest wishes"
      >
        <MessageCircle size={19} />
        <span>Guest Wishes</span>
      </button>

      {isOpen && (
        <div className="wishes-overlay" onClick={closeModal}>
          <div className="wishes-modal" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="wishes-header">
              <div>
                <span className="wishes-eyebrow">A LITTLE LOVE</span>
                <h2>Guest Wishes</h2>
                <p>Leave your blessings for Suhail & Farsana.</p>
              </div>

              <button
                className="wishes-close"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Wishes List */}
            <div className="wishes-content">
              <div className="wishes-list-heading">
                <h3>Lovely Messages</h3>
                <span>
                  {wishes.length} {wishes.length === 1 ? 'wish' : 'wishes'}
                </span>
              </div>

              {loading && wishes.length === 0 ? (
                <div className="wishes-empty">
                  <Heart size={30} />
                  <h3>Preparing your lovely messages...</h3>
                  <p>
                    Our wishes are taking a little moment to arrive. Thank you
                    for waiting! ❤️
                  </p>
                  <span>Loading...</span>
                </div>
              ) : error && wishes.length === 0 ? (
                <div className="wishes-empty">
                  <MessageSquareHeart size={35} />
                  <p>{error}</p>

                  <button
                    type="button"
                    onClick={fetchWishes}
                    disabled={loading}
                  >
                    {loading ? 'Loading...' : 'Try again'}
                  </button>
                </div>
              ) : wishes.length > 0 ? (
                <div className="wishes-list">
                  {wishes.map(wish => (
                    <article className="wish-card" key={wish._id}>
                      <div className="wish-avatar">
                        {wish.name.charAt(0).toUpperCase()}
                      </div>

                      <div className="wish-details">
                        <div className="wish-meta">
                          <h4 className="wish-name">
                            {wish.name}
                            <span className="wish-name-heart">❤️</span>
                          </h4>

                          <span>
                            {new Date(wish.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <p className="wish-message">{wish.comment}</p>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="wishes-empty">
                  <MessageSquareHeart size={35} />
                  <h3>Be the first to leave a wish!</h3>
                  <p>
                    Your kind words will make their special day even more
                    memorable.
                  </p>
                </div>
              )}

              {error && wishes.length > 0 && (
                <p className="wishes-error">{error}</p>
              )}
            </div>

            {/* Wish Form */}
            <form className="wishes-form" onSubmit={handleSubmit}>
              <h3>Leave Your Wishes</h3>

              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
                maxLength={50}
                required
              />

              <textarea
                placeholder="Write your lovely message..."
                value={comment}
                onChange={e => setComment(e.target.value)}
                maxLength={500}
                rows={3}
                required
              />

              {/* Emoji Picker */}
              <div className="emoji-picker-section">
                <button
                  type="button"
                  className="emoji-picker-toggle"
                  onClick={() => setShowEmojiPicker(prev => !prev)}
                >
                  😊 Add an emoji
                </button>

                {showEmojiPicker && (
                  <div className="emoji-picker">
                    {EMOJIS.map(emoji => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => handleEmojiClick(emoji)}
                        aria-label={`Add ${emoji}`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Form Footer */}
              <div className="wishes-form-footer">
                <span>{comment.length}/500</span>

                <button type="submit" disabled={submitting}>
                  <Send size={16} />
                  {submitting ? 'Posting...' : 'Post Wish'}
                </button>
              </div>

              {error && <p className="wishes-error">{error}</p>}
              {success && <p className="wishes-success">{success}</p>}
            </form>

            {/* Footer */}
            <div className="wishes-footer">
              Suhail & Farsana
              <Heart size={13} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
