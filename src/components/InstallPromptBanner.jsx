import React, { useState } from 'react';
import { X, Download, Share, PlusSquare, Smartphone, CheckCircle2 } from 'lucide-react';

export default function InstallPromptBanner({
  isOpen,
  onClose,
  canNativeInstall,
  isIOS,
  onTriggerNativeInstall
}) {
  const [showManualSteps, setShowManualSteps] = useState(false);

  if (!isOpen) return null;

  const handlePrimaryInstall = async () => {
    if (canNativeInstall) {
      await onTriggerNativeInstall();
    } else {
      setShowManualSteps(true);
    }
  };

  return (
    <div className="install-banner-wrap" role="dialog" aria-label="Add to Home Screen">
      <div className="install-banner-card">
        <button
          type="button"
          className="install-close-btn"
          onClick={onClose}
          aria-label="Dismiss install prompt"
        >
          <X size={15} />
        </button>

        <div className="install-banner-top">
          <img
            src="/icons/icon-192.png"
            alt="HabitOS Icon"
            className="install-app-icon"
          />
          <div className="install-banner-copy">
            <span className="install-eyebrow">INSTALL APP</span>
            <h4>Add HabitOS to Home Screen</h4>
            <p>
              Launch in full screen with 1 tap, track streaks offline, and feel like a native app.
            </p>
          </div>
        </div>

        {(showManualSteps || isIOS) && !canNativeInstall && (
          <div className="install-steps-box">
            {isIOS ? (
              <>
                <div className="install-step-row">
                  <span className="install-step-num">1</span>
                  <span>
                    Tap the <Share size={13} style={{ verticalAlign: 'middle', color: '#b4f469' }} />{' '}
                    <strong>Share</strong> button in Safari&apos;s toolbar
                  </span>
                </div>
                <div className="install-step-row">
                  <span className="install-step-num">2</span>
                  <span>
                    Tap <PlusSquare size={13} style={{ verticalAlign: 'middle', color: '#ff9533' }} />{' '}
                    <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="install-step-row">
                  <span className="install-step-num">1</span>
                  <span>
                    Open your browser menu (<strong>⋮</strong> in Chrome or <strong>Share</strong>)
                  </span>
                </div>
                <div className="install-step-row">
                  <span className="install-step-num">2</span>
                  <span>
                    Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>
                  </span>
                </div>
              </>
            )}
          </div>
        )}

        <div className="install-banner-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Maybe Later
          </button>

          {canNativeInstall ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={handlePrimaryInstall}>
              <Download size={14} /> Add to Home Screen
            </button>
          ) : isIOS || showManualSteps ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
              <CheckCircle2 size={14} /> Got It
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={handlePrimaryInstall}>
              <Smartphone size={14} /> How to Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
