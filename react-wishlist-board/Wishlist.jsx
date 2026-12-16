import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import RequestCard from '../components/RequestCard';

const OFFERED_STORAGE_KEY = 'wishlistOfferedIds';

function Wishlist({ requests, addNewRequest, removeRequest }) {
  const { currentUser } = useOutletContext();
  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('textbooks');
  const [detailsInput, setDetailsInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // track which requests the current browser already offered to help with,
  // so the button can reflect that instead of looking like nothing happened
  const [offeredIds, setOfferedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(OFFERED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  const markOffered = (requestId) => {
    setOfferedIds((prev) => {
      if (prev.includes(requestId)) return prev;
      const next = [...prev, requestId];
      try { localStorage.setItem(OFFERED_STORAGE_KEY, JSON.stringify(next)); } catch (e) {}
      return next;
    });
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();

    // require sign-in to post a wishlist request
    if (!currentUser) {
      // open the OTP modal
      window.dispatchEvent(new Event('open-otp-modal'));
      return;
    }

    const newRequest = {
      id: `req-${Date.now()}`,
      category: categoryInput,
      title: titleInput,
      details: detailsInput,
      requesterId: currentUser.uid,
      requesterName: currentUser.displayName || currentUser.email.split('@')[0]
    };

    setSubmitError('');
    setIsSubmitting(true);
    try {
      await addNewRequest(newRequest);
      setTitleInput('');
      setCategoryInput('textbooks');
      setDetailsInput('');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to post wishlist request', err);
      setSubmitError('Failed to post your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const requestsToShow = requests || [];
  const requestCards = requestsToShow.map(request => (
    <RequestCard
      key={request.id}
      request={request}
      isOffered={offeredIds.includes(request.id)}
      onOffer={markOffered}
      onDelete={removeRequest}
    />
  ));

  return (
    <div>
      <div className="wishlist-header">
        <h1>Husky Wishlist Board</h1>
        <p>
          Post what you're looking for and let fellow Huskies offer to help. Browse current
          requests from students across campus and lend a hand if you can.
        </p>
      </div>

      <div className="wishlist-layout">
        <section className="wishlist-form-zone" aria-label="Post a new wishlist request">
          <div className="request-form-card">
            <h2>Post a Request</h2>
            <form id="wishlist-request-form" onSubmit={handleRequestSubmit}>
              <div className="request-form-field">
                <label htmlFor="request-title">What do you need?</label>
                <input
                  type="text"
                  id="request-title"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  required
                />
              </div>

              <div className="request-form-field">
                <label htmlFor="request-category">Category</label>
                <select
                  id="request-category"
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value)}
                >
                  <option value="textbooks">Textbooks</option>
                  <option value="furniture">Furniture</option>
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                  <option value="supplies">Supplies</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="request-form-field">
                <label htmlFor="request-details">Details</label>
                <textarea
                  id="request-details"
                  value={detailsInput}
                  onChange={(e) => setDetailsInput(e.target.value)}
                  required
                ></textarea>
              </div>

              <button type="submit" className="request-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Posting…' : currentUser ? 'Post Request' : 'Sign in to post'}
              </button>
              {submitError && (
                <p className="field-hint field-hint--error" role="alert">{submitError}</p>
              )}
            </form>
          </div>
        </section>

        <section className="wishlist-requests-zone" aria-label="Current student requests">
          <h2>Student Requests</h2>
          <div className="wishlist-grid">
            {requestCards}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Wishlist;
