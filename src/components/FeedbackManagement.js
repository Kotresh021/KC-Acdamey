import React, { useState, useEffect } from 'react';

function FeedbackManagement({ API_BASE }) {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedFeedback, setSelectedFeedback] = useState(null);
    const [replyMessage, setReplyMessage] = useState('');

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    const fetchFeedbacks = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/feedback`);
            const data = await response.json();

            if (data.success) {
                setFeedbacks(data.feedbacks);
            }
        } catch (error) {
            console.error('Error fetching feedbacks:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateFeedbackStatus = async (id, status, reply_message = '') => {
        try {
            const response = await fetch(`${API_BASE}/api/feedback/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status, reply_message }),
            });

            const data = await response.json();

            if (data.success) {
                alert('Feedback updated successfully');
                fetchFeedbacks();
                setSelectedFeedback(null);
                setReplyMessage('');
            } else {
                alert('Error updating feedback: ' + data.error);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    const deleteFeedback = async (id) => {
        if (!window.confirm('Are you sure you want to delete this feedback?')) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/api/feedback/${id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (data.success) {
                alert('Feedback deleted successfully');
                fetchFeedbacks();
            } else {
                alert('Error deleting feedback: ' + data.error);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            unread: { class: 'status-pending', text: 'Unread' },
            read: { class: 'status-approved', text: 'Read' },
            replied: { class: 'status-replied', text: 'Replied' }
        };

        const config = statusConfig[status] || statusConfig.unread;
        return <span className={`status-badge ${config.class}`}>{config.text}</span>;
    };

    if (loading) return <div className="loading">Loading feedbacks...</div>;

    return (
        <div className="feedback-management">
            <h3>User Feedback Management</h3>

            <div className="feedback-stats">
                <p>Total Feedbacks: {feedbacks.length}</p>
                <button onClick={fetchFeedbacks} className="btn btn-secondary">
                    Refresh
                </button>
            </div>

            {feedbacks.length === 0 ? (
                <div className="no-data">No feedbacks found</div>
            ) : (
                <div className="feedbacks-list">
                    {feedbacks.map(feedback => (
                        <div key={feedback._id} className={`feedback-item ${feedback.status}`}>
                            <div className="feedback-header">
                                <div className="feedback-meta">
                                    <strong>{feedback.name}</strong> ({feedback.email})
                                    <span className="feedback-date">
                                        {new Date(feedback.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <div className="feedback-actions">
                                    {getStatusBadge(feedback.status)}
                                    <button
                                        onClick={() => setSelectedFeedback(feedback)}
                                        className="btn btn-sm btn-primary"
                                    >
                                        View/Reply
                                    </button>
                                    <button
                                        onClick={() => deleteFeedback(feedback._id)}
                                        className="btn btn-sm btn-danger"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>

                            <div className="feedback-message">
                                {feedback.message}
                            </div>

                            {feedback.reply_message && (
                                <div className="feedback-reply">
                                    <strong>Admin Reply:</strong> {feedback.reply_message}
                                    <br />
                                    <small>Replied on: {new Date(feedback.replied_at).toLocaleDateString()}</small>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Reply Modal */}
            {selectedFeedback && (
                <div className="modal-overlay">
                    <div className="modal">
                        <div className="modal-header">
                            <h4>Reply to Feedback</h4>
                            <button onClick={() => setSelectedFeedback(null)}>×</button>
                        </div>

                        <div className="modal-body">
                            <div className="original-feedback">
                                <strong>From:</strong> {selectedFeedback.name} ({selectedFeedback.email})<br />
                                <strong>Message:</strong> {selectedFeedback.message}
                            </div>

                            <div className="form-group">
                                <label>Reply Message:</label>
                                <textarea
                                    value={replyMessage}
                                    onChange={(e) => setReplyMessage(e.target.value)}
                                    rows="4"
                                    placeholder="Type your reply here..."
                                />
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button
                                onClick={() => updateFeedbackStatus(selectedFeedback._id, 'read')}
                                className="btn btn-secondary"
                            >
                                Mark as Read
                            </button>
                            <button
                                onClick={() => updateFeedbackStatus(selectedFeedback._id, 'replied', replyMessage)}
                                disabled={!replyMessage.trim()}
                                className="btn btn-primary"
                            >
                                Send Reply
                            </button>
                            <button
                                onClick={() => setSelectedFeedback(null)}
                                className="btn btn-outline"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default FeedbackManagement;