// auth-header.js - Complete Standalone Login Popup & Header Manager
(function () {
    // 1. Inject Clean CSS for Header Button & Glassmorphism Modal
    const style = document.createElement('style');
    style.innerHTML = `
        #ssa-auth-widget {
            display: inline-flex;
            align-items: center;
            margin-left: 12px;
            font-family: system-ui, -apple-system, sans-serif;
        }
        .ssa-btn-signin {
            background: linear-gradient(135deg, #0d6efd, #0a58ca);
            color: #fff !important;
            border: none;
            padding: 8px 18px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(13, 110, 253, 0.25);
            transition: transform 0.2s, box-shadow 0.2s;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }
        .ssa-btn-signin:hover {
            transform: translateY(-1px);
            box-shadow: 0 6px 16px rgba(13, 110, 253, 0.35);
        }
        .ssa-btn-profile {
            background: #10233f;
            color: #fff !important;
            border: 1.5px solid #e0a541;
            padding: 6px 14px 6px 8px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            text-decoration: none;
            transition: background 0.2s;
        }
        .ssa-btn-profile:hover {
            background: #1a365d;
        }
        .ssa-avatar-circle {
            width: 26px;
            height: 26px;
            border-radius: 50%;
            background: #e2672b;
            color: #fff;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: 700;
            text-transform: uppercase;
        }
        /* Modal Overlay */
        #ssa-modal-overlay {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(16, 35, 63, 0.65);
            backdrop-filter: blur(6px);
            z-index: 99999;
            align-items: center;
            justify-content: center;
            padding: 16px;
        }
        #ssa-modal-overlay.active {
            display: flex;
        }
        .ssa-modal-card {
            background: #ffffff;
            width: 100%;
            max-width: 400px;
            border-radius: 20px;
            padding: 28px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.25);
            position: relative;
            animation: ssaPop 0.25s ease-out;
        }
        @keyframes ssaPop {
            from { opacity: 0; transform: scale(0.94); }
            to { opacity: 1; transform: scale(1); }
        }
        .ssa-close-btn {
            position: absolute;
            top: 16px;
            right: 18px;
            background: #f1f5f9;
            border: none;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            font-size: 18px;
            cursor: pointer;
            color: #334155;
        }
        .ssa-modal-title {
            margin: 0 0 6px;
            font-size: 22px;
            font-weight: 700;
            color: #10233f;
        }
        .ssa-modal-sub {
            margin: 0 0 20px;
            font-size: 13.5px;
            color: #64748b;
        }
        .ssa-field {
            margin-bottom: 14px;
            text-align: left;
        }
        .ssa-field label {
            display: block;
            font-size: 12.5px;
            font-weight: 600;
            color: #334155;
            margin-bottom: 5px;
        }
        .ssa-field input {
            width: 100%;
            padding: 10px 14px;
            border: 1.5px solid #cbd5e1;
            border-radius: 10px;
            font-size: 14px;
            box-sizing: border-box;
            outline: none;
        }
        .ssa-field input:focus {
            border-color: #0d6efd;
        }
        .ssa-submit-btn {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #10233f, #1e3a8a);
            color: #fff;
            border: none;
            border-radius: 10px;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            margin-top: 6px;
        }
    `;
    document.head.appendChild(style);

    // 2. Create Modal HTML once DOM is ready
    function initAuth() {
        if (!document.getElementById('ssa-modal-overlay')) {
            const modalHTML = `
                <div id="ssa-modal-overlay">
                    <div class="ssa-modal-card">
                        <button class="ssa-close-btn" id="ssa-close-modal">&times;</button>
                        <h3 class="ssa-modal-title">Welcome to Shree Shyam Avenue</h3>
                        <p class="ssa-modal-sub">Sign in to manage your trips, bookings & profile.</p>
                        <form id="ssa-login-form">
                            <div class="ssa-field">
                                <label>Full Name *</label>
                                <input type="text" id="ssa-inp-name" placeholder="e.g. Rahul Sharma" required>
                            </div>
                            <div class="ssa-field">
                                <label>Mobile Number *</label>
                                <input type="tel" id="ssa-inp-phone" placeholder="e.g. 9850158460" required>
                            </div>
                            <div class="ssa-field">
                                <label>Email Address</label>
                                <input type="email" id="ssa-inp-email" placeholder="rahul@example.com">
                            </div>
                            <button type="submit" class="ssa-submit-btn">Continue to Account</button>
                        </form>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        }

        const overlay = document.getElementById('ssa-modal-overlay');
        const closeBtn = document.getElementById('ssa-close-modal');
        const form = document.getElementById('ssa-login-form');

        // Global function so any button/page can open the login popup
        window.openLoginModal = function () {
            overlay.classList.add('active');
        };
        window.closeLoginModal = function () {
            overlay.classList.remove('active');
        };

        closeBtn.onclick = window.closeLoginModal;
        overlay.onclick = function (e) {
            if (e.target === overlay) window.closeLoginModal();
        };

        form.onsubmit = function (e) {
            e.preventDefault();
            const userData = {
                name: document.getElementById('ssa-inp-name').value.trim(),
                phone: document.getElementById('ssa-inp-phone').value.trim(),
                email: document.getElementById('ssa-inp-email').value.trim() || 'Not provided',
                city: 'Jalgaon, Maharashtra',
                joined: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
            };
            localStorage.setItem('ssa_user', JSON.stringify(userData));
            window.closeLoginModal();
            renderHeaderAuth();
            // If currently on profile.html, reload to show fresh data
            if (window.location.pathname.includes('profile.html')) {
                window.location.reload();
            }
        };

        renderHeaderAuth();
    }

    // 3. Inject Sign In / Profile Pill into Header automatically
    function renderHeaderAuth() {
        const user = JSON.parse(localStorage.getItem('ssa_user'));
        let container = document.getElementById('ssa-auth-widget');

        if (!container) {
            container = document.createElement('div');
            container.id = 'ssa-auth-widget';
            // Find navbar / header right area
            const navTarget = document.querySelector('header nav, .navbar, header .container, header');
            if (navTarget) {
                navTarget.appendChild(container);
            }
        }

        if (!container) return;

        if (user && user.name) {
            const initial = user.name.charAt(0).toUpperCase();
            container.innerHTML = `
                <a href="profile.html" class="ssa-btn-profile" title="Open My Profile">
                    <span class="ssa-avatar-circle">${initial}</span>
                    <span>${user.name.split(' ')[0]}</span>
                </a>
            `;
        } else {
            container.innerHTML = `
                <button type="button" class="ssa-btn-signin" onclick="openLoginModal()">
                    Sign In
                </button>
            `;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAuth);
    } else {
        initAuth();
    }
})();
