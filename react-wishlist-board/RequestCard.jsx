import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

function RequestCard({ request, isOffered, onOffer, onDelete }) {
  const navigate = useNavigate();
  const { currentUser } = useOutletContext();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const isOwner = currentUser && request.requesterId && currentUser.uid === request.requesterId;

  const handleContact = (e) => {
    e.preventDefault();
    if (!currentUser) {
      window.dispatchEvent(new Event('open-otp-modal'));
      return;
    }
    if (onOffer) onOffer(request.id);
    navigate(`/messenger?request=${request.id}`);
  };

  const handleConfirmDelete = async () => {
    if (!onDelete) return;
    setDeleteError('');
    setIsDeleting(true);
    try {
      await onDelete(request.id);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Failed to delete wishlist request', err);
      setDeleteError('Failed to delete this request. Please try again.');
      setIsDeleting(false);
      setConfirmingDelete(false);
    }
    // on success, the request disappears once the parent's list updates —
    // no need to reset local state, this card will simply unmount
  };

  return (
    <article className="wishlist-card">
      <h3>{request.title}</h3>
      <p>{request.details}</p>
      <button onClick={handleContact} className="contact-btn" type="button">
        Offer Help / Message Student
      </button>
      {isOffered && <p className="field-hint">You already offered to help with this.</p>}

      {isOwner && (
        confirmingDelete ? (
          <div className="request-delete-confirm">
            <span>Delete this request?</span>
            <button type="button" className="btn-husky--secondary" onClick={handleConfirmDelete} disabled={isDeleting}>
              {isDeleting ? 'Deleting…' : 'Yes, delete'}
            </button>
            <button type="button" className="btn-husky--secondary" onClick={() => setConfirmingDelete(false)} disabled={isDeleting}>
              Cancel
            </button>
          </div>
        ) : (
          <button type="button" className="btn-husky--secondary" onClick={() => setConfirmingDelete(true)}>
            Delete request
          </button>
        )
      )}
      {deleteError && <p className="field-hint field-hint--error" role="alert">{deleteError}</p>}
    </article>
  );
}

export default RequestCard;
