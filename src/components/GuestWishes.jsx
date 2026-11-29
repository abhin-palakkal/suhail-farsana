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

export default function GuestWishes() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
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

            <div className="wishes-content">
              <div className="wishes-list-heading">
                <h3>Lovely Messages</h3>
                <span>{wishes.length} wishes</span>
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
                  {wishes.map(wish => (
                    <article className="wish-card" key={wish._id}>
                      <div className="wish-avatar">
                        {wish.name.charAt(0).toUpperCase()}
                      </div>

                      <div className="wish-details">
                        <div className="wish-meta">
                          <h4>{wish.name}</h4>
                          <span>
                            {new Date(wish.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <p>{wish.comment}</p>
                        <Heart size={14} className="wish-heart" />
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
            </div>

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

              <div className="wishes-form-footer">
                <span>{comment.length}/500</span>

                <button type="submit" disabled={submitting}>
                  <Send size={16} />
                  {submitting ? 'Posting...' : 'Post Wish'}
                </button>
              </div>

              {error && wishes.length > 0 && (
                <p className="wishes-error">{error}</p>
              )}

              {success && <p className="wishes-success">{success}</p>}
            </form>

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
