import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Tools.css';

function Tools() {
  const navigate = useNavigate();

  const handleOpen = (path) => {
    navigate(path);
  };

  return (
    <div className="tools-page">
      <h1 className="tools-heading">Uluka Tools</h1>
      <p className="tools-tagline">Smart helpers to prepare your exam files perfectly.</p>

      <div className="tools-grid">
        <div
          className="tool-card"
          onClick={() => handleOpen('/tools/image')}
        >
          <div className="tool-icon-wrap tool-icon-image">🖼️</div>
          <h2 className="tool-title">Image Tool</h2>
          <p className="tool-desc">
            Compress and resize your photo to the exact exam size.
          </p>
          <span className="tool-chip">Photo</span>
        </div>

        <div
          className="tool-card"
          onClick={() => handleOpen('/tools/document')}
        >
          <div className="tool-icon-wrap tool-icon-doc">📄</div>
          <h2 className="tool-title">Document Tool</h2>
          <p className="tool-desc">
            Merge, convert and clean your documents for upload.
          </p>
          <span className="tool-chip">Documents</span>
        </div>

        <div
          className="tool-card"
          onClick={() => handleOpen('/tools/signature')}
        >
          <div className="tool-icon-wrap tool-icon-sign">✍️</div>
          <h2 className="tool-title">Signature Tool</h2>
          <p className="tool-desc">
            Prepare a clear, crisp signature image under size limits.
          </p>
          <span className="tool-chip">Signature</span>
        </div>
      </div>
    </div>
  );
}

export default Tools;
