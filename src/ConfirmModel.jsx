import React from 'react';


export default function ConfirmModal({ visible, onConfirm, onCancel }) {
if (!visible) return null;
return (
<div className="modal-overlay visible" role="dialog" aria-modal="true">
<div className="modal-box">
<h2 className="modal-title">Confirm Action</h2>
<p className="modal-message">Are you sure you want to clear all fields?</p>
<div className="modal-buttons">
<button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
<button className="btn btn-danger" onClick={onConfirm}>OK</button>
</div>
</div>
</div>
);
}