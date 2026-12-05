/**
 * companyProfile.js
 * Centralized data and utilities for Company / Business Profile
 */

const COMPANY_PROFILE_KEY = 'posit_business_profile';

const DEFAULT_COMPANY_PROFILE = {
    name: '',
    type: '',
    address: '',
    phone: '',
    email: '',
    logo: null
};

function getCompanyProfile() {
    try {
        const saved = localStorage.getItem(COMPANY_PROFILE_KEY);
        if (saved) {
            return { ...DEFAULT_COMPANY_PROFILE, ...JSON.parse(saved) };
        }
    } catch (e) {}
    return { ...DEFAULT_COMPANY_PROFILE };
}

function saveCompanyProfile(profile) {
    try {
        localStorage.setItem(COMPANY_PROFILE_KEY, JSON.stringify(profile));
    } catch (e) {}
    updateSidebarBusiness();
}

function clearCompanyProfile() {
    try {
        localStorage.removeItem(COMPANY_PROFILE_KEY);
    } catch (e) {}
    updateSidebarBusiness();
}

function updateSidebarBusiness() {
    const profile = getCompanyProfile();

    const nameElements = document.querySelectorAll('.sidebar-business-name, #sidebarBusinessName');
    nameElements.forEach(el => {
        el.textContent = profile.name || '';
    });

    const typeElements = document.querySelectorAll('.sidebar-business-type, #sidebarBusinessType');
    typeElements.forEach(el => {
        const typeStr = profile.type ? `Usaha ${profile.type.toLowerCase()}` : '';
        el.textContent = typeStr;
    });

    const iconElements = document.querySelectorAll('.sidebar-business-icon');
    iconElements.forEach(el => {
        if (profile.logo) {
            el.innerHTML = `<img src="${profile.logo}" alt="Logo" style="width: 100%; height: 100%; border-radius: 7px; object-fit: cover;" />`;
        } else {
            el.innerHTML = `<i class="bi bi-shop"></i>`;
        }
    });
}

// Backward compatibility aliases
function loadProfile() {
    return getCompanyProfile();
}

function saveProfile(data) {
    saveCompanyProfile(data);
}

// Mobile off-canvas sidebar drawer for phone viewports
function initMobileSidebar() {
    const topbar = document.querySelector('.topbar');
    const sidebar = document.querySelector('.sidebar');
    if (!topbar || !sidebar || topbar.querySelector('.mobile-menu-btn')) return;

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.setAttribute('aria-label', 'Buka menu navigasi');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = '<i class="bi bi-list"></i>';
    topbar.insertBefore(menuBtn, topbar.firstChild);

    const backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    document.body.appendChild(backdrop);

    function setSidebarOpen(isOpen) {
        sidebar.classList.toggle('open', isOpen);
        backdrop.classList.toggle('show', isOpen);
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    }

    menuBtn.addEventListener('click', () => {
        setSidebarOpen(!sidebar.classList.contains('open'));
    });

    backdrop.addEventListener('click', () => setSidebarOpen(false));

    sidebar.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => setSidebarOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebar.classList.contains('open')) {
            setSidebarOpen(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 767 && sidebar.classList.contains('open')) {
            setSidebarOpen(false);
        }
    });
}

// Automatically update sidebar when DOM is loaded
if (typeof document !== 'undefined') {
    const initAppShell = () => {
        updateSidebarBusiness();
        initMobileSidebar();
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAppShell);
    } else {
        initAppShell();
    }
}
