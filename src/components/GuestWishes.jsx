import { useEffect, useState } from 'react';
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

const REACTIONS = ['❤️', '🥰', '😊', '🎉'];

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

  // Local reaction state
  const [reactions, setReactions] = useState({});

  useEffect(() => {
    if (isOpen) {
      fetchWishes();
    }
  }, [isOpen]);

  const fetchWishes = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${API}/wishes`);

      if (!response.ok) {
        throw new Error('Unable to load wishes.');
      }

      const data = await response.json();
      setWishes(data.wishes || []);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) return;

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
          name: name.trim(),
          comment: comment.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to post your wish.');
      }

      setWishes(prev => [data.wish, ...prev]);
      setName('');
      setComment('');
      setSuccess('Your wish has been posted successfully!');
      setShowEmojiPicker(false);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  // Add emoji to the message
  const handleEmojiClick = emoji => {
    setComment(prev => `${prev}${emoji}`);
  };

  // Toggle a reaction on a wish
  const handleReaction = (wishId, emoji) => {
    setReactions(prev => {
      const current = prev[wishId] || {};

      return {
        ...prev,
        [wishId]: {
          ...current,
          [emoji]: current[emoji] ? 0 : 1,
        },
      };
    });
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
        <div className="wishes-overlay" onClick={() => setIsOpen(false)}>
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
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Wishes list */}
            <div className="wishes-content">
              <div className="wishes-list-heading">
                <h3>Lovely Messages</h3>
                <span>
                  {wishes.length} {wishes.length === 1 ? 'wish' : 'wishes'}
                </span>
              </div>

              {loading ? (
                <div className="wishes-empty">
                  <p>Loading wishes...</p>
                </div>
              ) : error && wishes.length === 0 ? (
                <div className="wishes-empty">
                  <p>{error}</p>

                  <button type="button" onClick={fetchWishes}>
                    Try again
                  </button>
                </div>
              ) : wishes.length > 0 ? (
                <div className="wishes-list">
                  {wishes.map(wish => {
                    const wishReactions = reactions[wish._id] || {};

                    return (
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

                          {/* Reactions */}
                          <div className="wish-reactions">
                            {REACTIONS.map(emoji => (
                              <button
                                type="button"
                                key={emoji}
                                className={`wish-reaction ${
                                  wishReactions[emoji] ? 'active' : ''
                                }`}
                                onClick={() => handleReaction(wish._id, emoji)}
                                aria-label={`React with ${emoji}`}
                                aria-pressed={Boolean(wishReactions[emoji])}
                              >
                                {emoji}
                                <span>{wishReactions[emoji] || 0}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </article>
                    );
                  })}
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
            </div>

            {/* Wish form */}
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

              {/* Emoji picker */}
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
              Made with love for Suhail & Farsana
              <Heart size={13} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
