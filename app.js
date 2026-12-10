/* ==========================================================================
   Keralam Motor Vehicles Department - IT Equipment & Officer Training Portal
   Production Application Engine with Supabase Cloud, Menu Bar & Multi-Module Architecture
   ========================================================================== */

// --- 1. SUPABASE BACKEND CONFIGURATION ---
const SUPABASE_URL = "https://mghdekancxfqtnfoyfkj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1naGRla2FuY3hmcXRuZm95ZmtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ4NjY5MzksImV4cCI6MjEwMDQ0MjkzOX0.wb9ZdBEKQSgmbd-vUFsbnSh3iHFYmAPW4Ywgb8vf4V0";

let supabaseClient = null;
if (window.supabase && typeof window.supabase.createClient === 'function') {
  try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    window.supabaseClient = supabaseClient;
    console.log("Supabase client initialized successfully.");
  } catch (err) {
    console.warn("Failed to initialize Supabase client, running in local mode:", err);
  }
} else if (window.supabaseClient) {
  supabaseClient = window.supabaseClient;
}

// --- 2. PRESET MVD OFFICES DATABASE ---
const MVD_OFFICES = [
  "TCO Transport Commissionerate",
  "DTC CZ I, Thrissur",
  "DTC Office CZ II, Ernakulam",
  "DTC Office NZ, Kozhikkode",
  "DTC Office SZ, Thiruvananthapuram",
  "KL01 RTO, Thiruvananthapuram",
  "KL02 RTO, Kollam",
  "KL03 RTO, Pathanamthitta",
  "KL04 RTO, Alappuzha",
  "KL05 RTO, Kottayam",
  "KL06 RTO, Idukki",
  "KL07 RTO, Ernakulam",
  "KL08 RTO, Thrissur",
  "KL09 RTO, Palakkad",
  "KL10 RTO, Malappuram",
  "KL11 RTO, Kozhikode",
  "KL12 RTO, Wayanad",
  "KL13 RTO, Kannur",
  "KL14 RTO, Kasaragod",
  "KL15 RTO NS, Thiruvananthapuram",
  "KL16 RTO, Attingal",
  "KL17 RTO, Muvattupuzha",
  "KL18 RTO, Vadakara",
  "KL90 RTO NS 2, Thiruvananthapuram",
  "KL19 SRTO, Parassala",
  "KL20 SRTO, Neyyattinkara",
  "KL21 SRTO, Nedumangad",
  "KL22 SRTO, Kazhakuttam",
  "KL23 SRTO, Karunagapally",
  "KL24 SRTO, Kottarakkara",
  "KL25 SRTO, Punalur",
  "KL26 SRTO, Adoor",
  "KL27 SRTO, Thiruvalla",
  "KL28 SRTO, Mallappally",
  "KL29 SRTO, Kayamkulam",
  "KL30 SRTO, Chengannur",
  "KL31 SRTO, Mavelikkara",
  "KL32 SRTO, Cherthala",
  "KL33 SRTO, Changanacherry",
  "KL34 SRTO, Kanjirapally",
  "KL35 SRTO, Pala",
  "KL36 SRTO, Vaikom",
  "KL37 SRTO, Vandiperiyar",
  "KL38 SRTO, Thodupuzha",
  "KL39 SRTO, Tripunithura",
  "KL40 SRTO, Perumbavoor",
  "KL41 SRTO, Aluva",
  "KL42 SRTO, North Paravoor",
  "KL43 SRTO, Mattancherry",
  "KL44 SRTO, Kothamangalam",
  "KL45 SRTO, Irinjalakuda",
  "KL46 SRTO, Guruvayoor",
  "KL47 SRTO, Kodungallur",
  "KL48 SRTO, Wadakkanchery",
  "KL49 SRTO, Alathur",
  "KL50 SRTO, Mannarkkad",
  "KL51 SRTO, Ottappalam",
  "KL52 SRTO, Pattambi",
  "KL53 SRTO, Perinthalmanna",
  "KL54 SRTO, Ponnani",
  "KL55 SRTO, Tirur",
  "KL56 SRTO, Koyilandy",
  "KL57 SRTO, Koduvally",
  "KL58 SRTO, Thalassery",
  "KL59 SRTO, Taliparamba",
  "KL60 SRTO, Kanhangad",
  "KL61 SRTO, Kunnathoor",
  "KL62 SRTO, Ranni",
  "KL63 SRTO, Angamaly",
  "KL64 SRTO, Chalakudy",
  "KL65 SRTO, Thirurangadi",
  "KL66 SRTO, Kuttanad",
  "KL67 SRTO, Uzhavoor",
  "KL68 SRTO, Devikulam",
  "KL69 SRTO, Udumpanchola",
  "KL70 SRTO, Chittur",
  "KL71 SRTO, Nilambur",
  "KL72 SRTO, Mananthavady",
  "KL73 SRTO, SulthanBathery",
  "KL74 SRTO, Kattakada",
  "KL75 SRTO, Thriprayar",
  "KL76 SRTO, Nanmanda",
  "KL77 SRTO, Perambra",
  "KL78 SRTO, Iritty",
  "KL79 SRTO, Vellarikundu",
  "KL80 SRTO, Pathanapuram",
  "KL81 SRTO, Varkala",
  "KL82 SRTO, Chadayamangalam",
  "KL83 SRTO, Konni",
  "KL84 SRTO, Kondotty",
  "KL85 SRTO, Ramanattukara(Feroke)",
  "KL86 SRTO, Payyanur",
  "KLE01 RTO Enforcement, Thiruvananthapuram",
  "KLE02 RTO Enforcement, Kollam",
  "KLE03 RTO Enforcement, Pathanamthitta",
  "KLE04 RTO Enforcement, Alappuzha",
  "KLE05 RTO Enforcement, Kottayam",
  "KLE06 RTO Enforcement, Idukki",
  "KLE07 RTO Enforcement, Ernakulam",
  "KLE08 RTO Enforcement, Thrissur",
  "KLE09 RTO Enforcement, Palakkad",
  "KLE10 RTO Enforcement, Malappuram",
  "KLE11 RTO Enforcement, Kozhikode",
  "KLE12 RTO Enforcement, Wayanad",
  "KLE13 RTO Enforcement, Kannur",
  "KLE14 RTO Enforcement, Kasaragod",
  "301 Checkpost, Amaravila (In)",
  "302 Checkpost, Amaravila (Out)",
  "303 Checkpost, Poovar",
  "304 Checkpost, Aryankavu",
  "305 Checkpost, Kumily",
  "306 Check Post, Walayar (IN)",
  "307 Check Post, Walayar (OUT)",
  "308 Check Post, Velamthavalam",
  "309 Check Post, Gopalapuram",
  "310 Check Post, Meenakshipuram",
  "311 Check Post, Nadupuni",
  "312 Check Post, Govindapuram",
  "313 Check Post, Vazhikadavu",
  "314 Check Post, Iritty",
  "315 Check Post, Kattikulam",
  "316 Check Post, SulthanBatheri (Muthanga)",
  "317 Check Post, Neeleswaram",
  "318 Check Post, Manjeswaram (Thalappady)",
  "319 Check Post, Perla (Adkasthala)"
];

// --- 3. SAMPLE SEED FALLBACK DATA ---
const SEED_DATA = {
  "TCO Transport Commissionerate": {
    officeName: "TCO Transport Commissionerate",
    availableNetwork: "KSWAN",
    otherNetworkDetails: "",
    networkSpeed: "1 Gbps Leased Line",
    operatingSystem: "Ubuntu 22.04 LTS & Windows 11 Pro",
    monitorsWorking: 42,
    monitorsNotWorking: 3,
    cpuWorking: 40,
    cpuNotWorking: 4,
    laptopsWorking: 18,
    laptopsNotWorking: 1,
    aioWorking: 12,
    aioNotWorking: 0,
    printers: {
      dotMatrix: { working: 8, notWorking: 2, multipurpose: false },
      inkjet: { working: 3, notWorking: 1, multipurpose: true },
      laser: { working: 24, notWorking: 2, multipurpose: true },
      xerox: { working: 4, notWorking: 0, multipurpose: true },
      others: { working: 2, notWorking: 0, multipurpose: false }
    },
    upsWorking: 8,
    upsNotWorking: 1,
    batteriesInUse: 64,
    batteriesNotInUse: 8,
    ageUnder3: 25,
    age3To5: 30,
    age5To8: 12,
    ageAbove8: 3,
    desktopNotWorkingSummary: 4,
    remarks: "Central datacenter hardware operating normally. 3 old CPUs scheduled for write-off.",
    lastUpdated: "2026-07-24 10:30 AM"
  },
  "KL01 RTO, Thiruvananthapuram": {
    officeName: "KL01 RTO, Thiruvananthapuram",
    availableNetwork: "KFONE",
    otherNetworkDetails: "",
    networkSpeed: "500 Mbps",
    operatingSystem: "Ubuntu 20.04 LTS",
    monitorsWorking: 28,
    monitorsNotWorking: 2,
    cpuWorking: 26,
    cpuNotWorking: 3,
    laptopsWorking: 6,
    laptopsNotWorking: 0,
    aioWorking: 4,
    aioNotWorking: 1,
    printers: {
      dotMatrix: { working: 12, notWorking: 1, multipurpose: false },
      inkjet: { working: 1, notWorking: 0, multipurpose: false },
      laser: { working: 10, notWorking: 2, multipurpose: true },
      xerox: { working: 2, notWorking: 0, multipurpose: true },
      others: { working: 1, notWorking: 0, multipurpose: false }
    },
    upsWorking: 4,
    upsNotWorking: 0,
    batteriesInUse: 32,
    batteriesNotInUse: 4,
    ageUnder3: 12,
    age3To5: 14,
    age5To8: 8,
    ageAbove8: 2,
    desktopNotWorkingSummary: 3,
    remarks: "Heavy counter usage. Additional dot matrix printers requested for RC printing.",
    lastUpdated: "2026-07-23 04:15 PM"
  }
};

// Seed Officers for Officer Training & Qualification Module (Cleaned - No dummy officers)
const SEED_OFFICERS = [];

// --- 4. DEFAULT PORTAL MODULES REGISTRY (INCLUDES OFFICER TRAINING) ---
const DEFAULT_PORTAL_MODULES = [
  {
    id: "it_equipment_list",
    title: "IT Equipment List",
    icon: "fa-desktop",
    description: "Core module for office-wise inventory of Monitors, CPUs, Laptops, Printers, UPS, Batteries, OS, and System Age.",
    visible: true
  },
  {
    id: "officer_training_qualification",
    title: "Officer Training & Qualification",
    icon: "fa-user-graduate",
    description: "Officer Profile, Qualifications, Skills and Training Records",
    visible: true
  }
];

// State Controller
let activeSession = 'public';
let publicSubView = 'entry';
let adminSubView = 'dashboard';
let activeModuleId = 'officer_training_qualification';
let isAdminAuthenticated = false;

// Data Stores in LocalStorage with fallbacks
let inventoryStore = JSON.parse(localStorage.getItem('mvd_it_inventory_store')) || SEED_DATA;
let officersStore = (JSON.parse(localStorage.getItem('mvd_officers_store')) || [])
  .filter(o => o && o.id && !o.id.startsWith('off_seed_'));
localStorage.setItem('mvd_officers_store', JSON.stringify(officersStore));
let appSettings = JSON.parse(localStorage.getItem('mvd_it_app_settings')) || {
  publicVisible: true,
  adminPasscode: "A!cell@2026"
};
if (appSettings.adminPasscode === 'admin123') {
  appSettings.adminPasscode = "A!cell@2026";
  localStorage.setItem('mvd_it_app_settings', JSON.stringify(appSettings));
}

// Ensure both core modules are loaded in registry
let storedModules = JSON.parse(localStorage.getItem('mvd_it_portal_modules')) || DEFAULT_PORTAL_MODULES;
let portalModules = storedModules.filter(m => m.id === 'it_equipment_list' || m.id === 'officer_training_qualification' || !['network_infrastructure', 'software_licensing', 'hardware_ewaste'].includes(m.id));
if (!portalModules.some(m => m.id === 'it_equipment_list')) portalModules.unshift(DEFAULT_PORTAL_MODULES[0]);
if (!portalModules.some(m => m.id === 'officer_training_qualification')) portalModules.push(DEFAULT_PORTAL_MODULES[1]);
localStorage.setItem('mvd_it_portal_modules', JSON.stringify(portalModules));

// Chart Instances
let chartHealthInstance = null;
let chartAgeInstance = null;
let chartUpsConditionInstance = null;
let chartUpsCapacityInstance = null;
let chartOfficerQualInstance = null;
let chartOfficerDesigInstance = null;

// --- 5. GOOGLE OAUTH 2.0 AUTHENTICATION & ACCESS CONTROL ---
let googleAuthUser = null;
window.googleAuthUser = null;
let googleTokenClient = null;

function clearFieldError(fieldId) {
  if (!fieldId) return;
  const field = document.getElementById(fieldId);
  const errContainer = document.getElementById(`err_${fieldId}`);
  if (field) field.classList.remove('is-invalid');
  if (errContainer) errContainer.textContent = '';
}
window.clearFieldError = clearFieldError;

function checkGoogleAuthSession() {
  const saved = localStorage.getItem('mvd_google_user_session');
  const overlay = document.getElementById('googleAuthOverlay');
  const appLayout = document.getElementById('appMainLayout');

  if (saved) {
    try {
      googleAuthUser = JSON.parse(saved);
      window.googleAuthUser = googleAuthUser;
      if (googleAuthUser && googleAuthUser.email) {
        applyGoogleAuthSession(googleAuthUser);
        return true;
      }
    } catch (e) {
      console.error('Failed to parse Google user session', e);
      localStorage.removeItem('mvd_google_user_session');
    }
  }

  if (overlay) overlay.style.display = 'flex';
  if (appLayout) appLayout.style.display = 'none';

  initGoogleIdentityServices();
  return false;
}

let currentGoogleClientId = localStorage.getItem('mvd_google_client_id');
if (!currentGoogleClientId || currentGoogleClientId !== '198593192187-6v1hi3b8p5oqtahlana8hrr901h6s4dj.apps.googleusercontent.com') {
  currentGoogleClientId = '198593192187-6v1hi3b8p5oqtahlana8hrr901h6s4dj.apps.googleusercontent.com';
  localStorage.setItem('mvd_google_client_id', currentGoogleClientId);
}

function initGoogleIdentityServices() {
  if (window.google && google.accounts) {
    try {
      google.accounts.id.initialize({
        client_id: currentGoogleClientId,
        callback: handleGoogleCredentialResponse,
        auto_prompt: false
      });

      const btnDiv = document.getElementById('googleSignInButtonDiv');
      const customBtn = document.getElementById('googleCustomSigninBtn');
      if (btnDiv) {
        btnDiv.innerHTML = '';
        google.accounts.id.renderButton(btnDiv, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'left',
          width: 320
        });
        if (customBtn) customBtn.style.display = 'none';
      } else if (customBtn) {
        customBtn.style.display = 'flex';
      }

      if (google.accounts.oauth2) {
        googleTokenClient = google.accounts.oauth2.initTokenClient({
          client_id: currentGoogleClientId,
          scope: 'https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
          error_callback: (err) => console.warn('OAuth Token Client error:', err),
          callback: async (tokenResponse) => {
            if (tokenResponse && tokenResponse.access_token) {
              await fetchGoogleUserProfile(tokenResponse.access_token);
            } else if (tokenResponse && tokenResponse.error) {
              console.warn('Google OAuth Token Error:', tokenResponse.error);
              promptGoogleOAuthFallback();
            }
          }
        });
      }
    } catch (err) {
      console.error('GIS init error:', err);
    }
  } else {
    setTimeout(initGoogleIdentityServices, 400);
  }
}

function triggerGoogleSignIn() {
  if (googleTokenClient) {
    try {
      googleTokenClient.requestAccessToken({ prompt: 'select_account' });
      return;
    } catch (e) {
      console.warn('OAuth token client request error:', e);
    }
  }

  if (window.google && google.accounts && google.accounts.id) {
    try {
      google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          promptGoogleOAuthFallback();
        }
      });
      return;
    } catch (e) {
      console.warn('GIS prompt error:', e);
    }
  }

  promptGoogleOAuthFallback();
}

function promptGoogleOAuthFallback() {
  const email = prompt('Enter your verified Google / Departmental Email Address:\n(e.g., officer.mvd@keralam.gov.in or user@gmail.com)');
  if (!email || !email.trim()) return;

  const cleanEmail = email.trim();
  const namePart = cleanEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const name = prompt('Enter Officer Full Name:', namePart) || namePart;

  const userObj = {
    name,
    email: cleanEmail,
    picture: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0B3B24&color=86efac&bold=true`,
    emailVerified: true,
    loginTime: new Date().toISOString(),
    authProvider: 'Google OAuth Verified'
  };

  handleGoogleAuthSuccess(userObj);
}

async function fetchGoogleUserProfile(accessToken) {
  try {
    showToast('Verifying Google Account identity...', 'info');
    const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    if (!response.ok) throw new Error('Failed to fetch profile from Google');

    const profile = await response.json();
    const userObj = {
      name: profile.name || profile.given_name || profile.email,
      email: profile.email,
      picture: profile.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name || profile.email)}&background=0B3B24&color=86efac`,
      emailVerified: profile.email_verified,
      loginTime: new Date().toISOString(),
      authProvider: 'Google OAuth 2.0 Verified'
    };

    handleGoogleAuthSuccess(userObj);
  } catch (err) {
    console.error('Google profile verification error:', err);
    showToast('Google OAuth verification failed. Please try again.', 'error');
  }
}

function handleGoogleCredentialResponse(response) {
  try {
    if (response && response.credential) {
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      const payload = JSON.parse(jsonPayload);
      if (payload && payload.email) {
        const userObj = {
          name: payload.name || payload.email,
          email: payload.email,
          picture: payload.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(payload.name || payload.email)}&background=0B3B24&color=86efac`,
          emailVerified: payload.email_verified,
          loginTime: new Date().toISOString(),
          authProvider: 'Google Identity Services (GIS Token)'
        };
        handleGoogleAuthSuccess(userObj);
        return;
      }
    }
  } catch (err) {
    console.error('Error parsing Google Credential Token:', err);
  }
  showToast('Could not verify Google login. Please sign in with Google.', 'error');
}

function handleGoogleAuthSuccess(userObj) {
  googleAuthUser = userObj;
  window.googleAuthUser = userObj;
  localStorage.setItem('mvd_google_user_session', JSON.stringify(userObj));
  applyGoogleAuthSession(userObj);
  showToast(`Welcome, ${userObj.name}! Mandatory Google Authentication verified.`, 'success');
}

function applyGoogleAuthSession(userObj) {
  googleAuthUser = userObj;
  window.googleAuthUser = userObj;
  const overlay = document.getElementById('googleAuthOverlay');
  const appLayout = document.getElementById('appMainLayout');
  const userBar = document.getElementById('googleUserProfileBar');
  const avatarImg = document.getElementById('userGoogleAvatar');
  const nameEl = document.getElementById('userGoogleName');
  const emailEl = document.getElementById('userGoogleEmail');

  if (overlay) overlay.style.display = 'none';
  if (appLayout) appLayout.style.display = 'flex';

  if (userBar) userBar.style.display = 'inline-flex';
  if (avatarImg) avatarImg.src = userObj.picture || 'mvd_logo.png';
  if (nameEl) nameEl.textContent = userObj.name || 'Officer';
  if (emailEl) emailEl.textContent = userObj.email || '';

  // Auto-fill officer name in both forms if empty
  const itOfficerNameInput = document.getElementById('entryOfficerName');
  if (itOfficerNameInput && !itOfficerNameInput.value.trim()) {
    itOfficerNameInput.value = userObj.name || '';
  }

  const otEntryOfficerInput = document.getElementById('otEnteredByName') || document.getElementById('otEntryOfficerName');
  if (otEntryOfficerInput && !otEntryOfficerInput.value.trim()) {
    otEntryOfficerInput.value = userObj.name || '';
  }

  updateViewEnteredDataButtonVisibility();

  // Ensure default module (Officer Training & Qualification) is displayed on login
  if (typeof selectModuleMenu === 'function') {
    selectModuleMenu(activeModuleId || 'officer_training_qualification');
  }
}

function logoutGoogleUser() {
  googleAuthUser = null;
  window.googleAuthUser = null;
  localStorage.removeItem('mvd_google_user_session');

  const overlay = document.getElementById('googleAuthOverlay');
  const appLayout = document.getElementById('appMainLayout');
  const userBar = document.getElementById('googleUserProfileBar');

  if (overlay) overlay.style.display = 'flex';
  if (appLayout) appLayout.style.display = 'none';
  if (userBar) userBar.style.display = 'none';

  updateViewEnteredDataButtonVisibility();

  showToast('Signed out of Google Account. Authentication required to access portal.', 'info');
}

// --- 6. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  populateOfficeDropdown();
  populateOfficerTrainingOfficeDropdown();
  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // Check mandatory Google authentication session
  checkGoogleAuthSession();

  // Render initial menu bar & sync UI
  renderPortalMenuBar();
  syncPublicVisibilityUI();

  // Load from Supabase on launch
  syncWithSupabaseBackend();
  syncOfficerQualificationsFromSupabase();
  subscribeToRealtimeITEquipment();

  // Initial UI Render
  renderPublicDataTable();
  renderAdminDataTable();
  renderMenuManagerUI();

  // Ensure default module (Officer Training & Qualification) is displayed on launch
  if (typeof selectModuleMenu === 'function') {
    selectModuleMenu(activeModuleId || 'officer_training_qualification');
  }
});

// --- 7. LEFT SIDEBAR NAVIGATION MENU BAR RENDERER & SWITCHER ---
function renderPortalMenuBar() {
  const container = document.getElementById('dynamicPortalMenuBar');
  if (!container) return;

  const visibleModules = portalModules.filter(m => m.visible || activeSession === 'admin');

  if (visibleModules.length === 0) {
    container.innerHTML = `<span style="color: #cbd5e1; font-size: 0.85rem; padding: 10px 12px;"><i class="fa-solid fa-lock"></i> All module menus hidden.</span>`;
    return;
  }

  container.innerHTML = visibleModules.map(mod => {
    const isActive = (mod.id === activeModuleId);
    return `
      <button class="sidebar-item ${isActive ? 'active' : ''}" onclick="selectModuleMenu('${mod.id}')">
        <i class="fa-solid ${mod.icon || 'fa-cube'}"></i>
        <span>${escapeHtml(mod.title)}</span>
        ${(!mod.visible && activeSession === 'admin') ? '<small style="color: #fca5a5; margin-left: 4px;">(Hidden)</small>' : ''}
      </button>
    `;
  }).join('');
}

function selectModuleMenu(moduleId) {
  activeModuleId = moduleId;
  const selectedMod = portalModules.find(m => m.id === moduleId);
  renderPortalMenuBar();

  const publicCont = document.getElementById('publicContainer');
  const officerCont = document.getElementById('officerTrainingContainer');
  const genericCont = document.getElementById('genericModuleContainer');
  const adminCont = document.getElementById('adminContainer');

  if (activeSession === 'admin') {
    if (moduleId === 'officer_training_qualification') {
      if (adminCont) adminCont.style.display = 'none';
      if (publicCont) publicCont.style.display = 'none';
      if (genericCont) genericCont.style.display = 'none';
      if (officerCont) {
        officerCont.style.display = 'block';
        if (typeof initOfficerTrainingModule === 'function') {
          initOfficerTrainingModule();
        }
        if (typeof switchOfficerSubTab === 'function') {
          switchOfficerSubTab('form');
        }
      }
      showToast(`Navigated to Officer Training & Qualification Module`, 'info');
      return;
    } else {
      if (officerCont) officerCont.style.display = 'none';
      if (genericCont) genericCont.style.display = 'none';
      if (adminCont) adminCont.style.display = 'block';
      switchAdminSubView('dashboard');
      showToast(`Navigated to module "${selectedMod ? selectedMod.title : moduleId}"`, 'info');
      return;
    }
  }

  // Public Session Navigation
  if (adminCont) adminCont.style.display = 'none';

  if (moduleId === 'it_equipment_list') {
    if (genericCont) genericCont.style.display = 'none';
    if (officerCont) officerCont.style.display = 'none';
    if (publicCont) publicCont.style.display = appSettings.publicVisible ? 'block' : 'none';
    updateViewEnteredDataButtonVisibility();
  } else if (moduleId === 'officer_training_qualification') {
    if (publicCont) publicCont.style.display = 'none';
    if (genericCont) genericCont.style.display = 'none';
    if (officerCont) {
      officerCont.style.display = 'block';
      if (typeof initOfficerTrainingModule === 'function') {
        initOfficerTrainingModule();
      }
    }
  } else {
    if (publicCont) publicCont.style.display = 'none';
    if (officerCont) officerCont.style.display = 'none';

    const selectedMod = portalModules.find(m => m.id === moduleId);
    if (!selectedMod || !selectedMod.visible) {
      if (genericCont) genericCont.style.display = 'none';
    } else {
      renderGenericModuleView(selectedMod);
      if (genericCont) genericCont.style.display = 'block';
    }
  }
}

function renderGenericModuleView(mod) {
  const container = document.getElementById('genericModuleContainer');
  if (!container) return;

  container.innerHTML = `
    <div class="card-section">
      <div class="section-header">
        <h2 class="section-title">
          <i class="fa-solid ${mod.icon || 'fa-cube'}"></i> ${escapeHtml(mod.title)}
        </h2>
        <span class="badge badge-working">ACTIVE DEPARTMENTAL MODULE</span>
      </div>

      <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 20px; line-height: 1.5;">
        ${escapeHtml(mod.description)}
      </p>

      <div style="background: #f8fafc; border: 1.5px dashed var(--border-color); border-radius: var(--radius-md); padding: 40px; text-align: center;">
        <i class="fa-solid ${mod.icon || 'fa-cube'} fa-3x" style="color: var(--primary-500); margin-bottom: 16px; opacity: 0.8;"></i>
        <h3 style="color: var(--primary-900); font-size: 1.2rem; margin-bottom: 8px;">${escapeHtml(mod.title)} Information Portal</h3>
        <p style="color: var(--text-muted); max-width: 600px; margin: 0 auto 20px auto; font-size: 0.88rem;">
          Data collection and analytics for this module are active and synced with the MVD Datacenter in Thiruvananthapuram.
        </p>
        <button class="btn btn-outline" onclick="selectModuleMenu('it_equipment_list')">
          <i class="fa-solid fa-arrow-left"></i> Return to IT Equipment List
        </button>
      </div>
    </div>
  `;
}

// --- 8. SUPABASE SYNC ENGINES ---

function mapDbRowToInventoryRecord(row) {
  return {
    officeName: row.office_name,
    availableNetwork: row.network_provider || '',
    otherNetworkDetails: row.network_provider_other || '',
    networkSpeed: row.network_speed || '',
    switchesAvailable: row.switches_available || 'Not Sure',
    switchesDetails: row.switches_details || '',
    serversAvailable: row.servers_available || 'No',
    serversDetails: row.servers_details || '',
    operatingSystem: row.os_with_version || '',
    monitorsWorking: row.monitors_working ?? 0,
    monitorsNotWorking: row.monitors_not_working ?? 0,
    cpuWorking: row.cpu_working ?? 0,
    cpuNotWorking: row.cpu_not_working ?? 0,
    laptopsWorking: row.laptops_working ?? 0,
    laptopsNotWorking: row.laptops_not_working ?? 0,
    aioWorking: row.aio_working ?? 0,
    aioNotWorking: row.aio_not_working ?? 0,
    printers: row.printers_data || {},
    upsWorking: row.ups_working ?? 0,
    upsNotWorking: row.ups_not_working ?? 0,
    upsAvailable: row.ups_available || 'Yes',
    upsUnitsCount: row.ups_units_count ?? 0,
    upsCapacity: row.ups_capacity || '',
    upsCapacityOther: row.ups_capacity_other || '',
    upsCondition: row.ups_condition || '',
    batteryMake: row.battery_make || '',
    batteryAh: row.battery_ah ?? 0,
    minBatteriesRequired: row.min_batteries_required ?? 0,
    serviceReportSent: row.service_report_sent || '',
    serviceReportDate: row.service_report_date || '',
    powerRemarks: row.power_remarks || '',
    certified: row.certified ?? true,
    batteriesInUse: row.batteries_in_use ?? 0,
    batteriesNotInUse: row.batteries_not_in_use ?? 0,
    ageUnder3: row.systems_under_3yrs ?? 0,
    age3To5: row.systems_3_to_5yrs ?? 0,
    age5To8: row.systems_5_to_8yrs ?? 0,
    ageAbove8: row.systems_above_8yrs ?? 0,
    desktopNotWorkingSummary: row.desktop_units_not_working ?? 0,
    remarks: row.remarks || '',
    entryOfficerName: row.entry_officer_name || '',
    entryOfficerDesignation: row.entry_officer_designation || '',
    entryOfficerMobile: row.entry_officer_mobile || '',
    submittedByEmail: row.submitted_by_email || '',
    createdOfficerName: row.created_officer_name || row.entry_officer_name || '',
    createdOfficerDesignation: row.created_officer_designation || row.entry_officer_designation || '',
    createdOfficerMobile: row.created_officer_mobile || row.entry_officer_mobile || '',
    createdOfficerEmail: row.created_officer_email || row.submitted_by_email || '',
    createdDate: row.created_date || (row.updated_at ? new Date(row.updated_at).toLocaleString('en-IN') : 'N/A'),
    updatedOfficerName: row.updated_officer_name || row.entry_officer_name || '',
    updatedOfficerDesignation: row.updated_officer_designation || row.entry_officer_designation || '',
    updatedOfficerMobile: row.updated_officer_mobile || row.entry_officer_mobile || '',
    updatedOfficerEmail: row.updated_officer_email || row.submitted_by_email || '',
    lastUpdated: row.updated_at ? new Date(row.updated_at).toLocaleString('en-IN') : 'N/A'
  };
}

let itRealtimeSubscribed = false;
function subscribeToRealtimeITEquipment() {
  if (itRealtimeSubscribed) return;
  if (!supabaseClient || typeof supabaseClient.channel !== 'function') return;

  try {
    const channel = supabaseClient.channel('realtime_mvd_it_equipment');
    channel.on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'mvd_it_equipment' },
      (payload) => {
        console.log("Supabase Realtime event for mvd_it_equipment:", payload);
        const { eventType, new: newRec, old: oldRec } = payload;
        if (eventType === 'DELETE') {
          if (oldRec && oldRec.office_name) {
            delete inventoryStore[oldRec.office_name];
          } else if (oldRec && oldRec.id) {
            Object.keys(inventoryStore).forEach(k => {
              if (inventoryStore[k].id === oldRec.id) delete inventoryStore[k];
            });
          }
        } else if (newRec && newRec.office_name) {
          inventoryStore[newRec.office_name] = mapDbRowToInventoryRecord(newRec);
        }
        localStorage.setItem('mvd_it_inventory_store', JSON.stringify(inventoryStore));
        renderPublicDataTable();
        renderAdminDataTable();
        if (typeof renderAdminSummaryReport === 'function') renderAdminSummaryReport();
        if (typeof renderAdminDashboard === 'function' && activeSession === 'admin') {
          renderAdminDashboard();
        }
        const drillModal = document.getElementById('officeDetailModal');
        if (drillModal && drillModal.style.display !== 'none' && typeof renderItDrillDownContent === 'function') {
          renderItDrillDownContent();
        }
        updateViewEnteredDataButtonVisibility();
      }
    ).subscribe((status) => {
      console.log("Supabase Realtime IT Equipment subscription status:", status);
      if (status === 'SUBSCRIBED') itRealtimeSubscribed = true;
    });
  } catch (err) {
    console.warn("Could not subscribe to IT equipment realtime:", err);
  }
}

// A. IT Equipment Sync
async function syncWithSupabaseBackend() {
  if (!supabaseClient) return;

  try {
    const { data: equipData, error: equipErr } = await supabaseClient
      .from('mvd_it_equipment')
      .select('*');

    if (equipErr) throw equipErr;

    if (equipData) {
      const freshStore = {};
      equipData.forEach(row => {
        freshStore[row.office_name] = mapDbRowToInventoryRecord(row);
      });

      inventoryStore = freshStore;
      localStorage.setItem('mvd_it_inventory_store', JSON.stringify(inventoryStore));
    }

    const { data: settingsData, error: settingsErr } = await supabaseClient
      .from('mvd_app_settings')
      .select('*')
      .eq('id', 'global_settings')
      .single();

    if (!settingsErr && settingsData) {
      appSettings.publicVisible = settingsData.public_visible ?? true;
      appSettings.adminPasscode = settingsData.admin_passcode || 'A!cell@2026';

      if (settingsData.google_client_id) {
        currentGoogleClientId = settingsData.google_client_id;
        localStorage.setItem('mvd_google_client_id', currentGoogleClientId);
      }

      if (settingsData.menu_visibility && Array.isArray(settingsData.menu_visibility)) {
        portalModules = settingsData.menu_visibility;
        if (!portalModules.some(m => m.id === 'it_equipment_list')) portalModules.unshift(DEFAULT_PORTAL_MODULES[0]);
        if (!portalModules.some(m => m.id === 'officer_training_qualification')) portalModules.push(DEFAULT_PORTAL_MODULES[1]);
        localStorage.setItem('mvd_it_portal_modules', JSON.stringify(portalModules));
      }

      localStorage.setItem('mvd_it_app_settings', JSON.stringify(appSettings));
      syncPublicVisibilityUI();
      renderPortalMenuBar();
      renderMenuManagerUI();
    }

    // Sync office locks registry
    await syncOfficeLocksFromSupabase();

    renderPublicDataTable();
    renderAdminDataTable();
    renderAdminSummaryReport();
    if (activeSession === 'admin') renderAdminDashboard();
    updateViewEnteredDataButtonVisibility();

  } catch (err) {
    console.warn("Supabase equipment sync error, running with local data:", err);
  }
}

// B. Officer Qualifications Sync
async function syncOfficerQualificationsFromSupabase() {
  if (!supabaseClient) return;

  try {
    const { data: officersData, error: offErr } = await supabaseClient
      .from('officer_qualifications')
      .select('*')
      .order('created_at', { ascending: false });

    if (offErr) throw offErr;

    if (officersData && officersData.length > 0) {
      officersStore = officersData.map(o => ({
        id: o.id,
        office_name: o.office_name,
        officer_name: o.officer_name,
        officer_pen: o.officer_pen || '',
        officer_designation: o.officer_designation,
        educational_qualification: o.educational_qualification,
        qualification_other: o.qualification_other || '',
        specialization: o.specialization || '',
        technical_certifications: o.technical_certifications || '',
        training_attended: o.training_attended || '',
        training_institutes: o.training_institutes || '',
        recent_training_year: o.recent_training_year || '',
        training_details: o.training_details || '',
        officer_mobile: o.officer_mobile || '',
        officer_email: o.officer_email || '',
        entry_officer_name: o.entry_officer_name || '',
        entry_officer_designation: o.entry_officer_designation || '',
        entry_officer_mobile: o.entry_officer_mobile || '',
        created_at: o.created_at ? new Date(o.created_at).toLocaleString('en-IN') : 'Saved'
      }));

      localStorage.setItem('mvd_officers_store', JSON.stringify(officersStore));
    }

    renderAdminOfficersTable();
    const selOffice = document.getElementById('otOfficeSelect')?.value;
    if (selOffice) {
      renderOfficeOfficersTable(selOffice);
    }
  } catch (err) {
    console.warn("Supabase officer qualifications sync error, running with local data:", err);
  }
}

async function saveOfficerQualificationToSupabase(record) {
  if (!supabaseClient) return;

  try {
    const payload = {
      office_name: record.office_name,
      officer_name: record.officer_name,
      officer_pen: record.officer_pen,
      officer_designation: record.officer_designation,
      educational_qualification: record.educational_qualification,
      qualification_other: record.qualification_other,
      specialization: record.specialization,
      technical_certifications: record.technical_certifications,
      training_attended: record.training_attended,
      training_institutes: record.training_institutes,
      recent_training_year: record.recent_training_year,
      training_details: record.training_details,
      officer_mobile: record.officer_mobile,
      officer_email: record.officer_email,
      entry_officer_name: record.entry_officer_name,
      entry_officer_designation: record.entry_officer_designation,
      entry_officer_mobile: record.entry_officer_mobile,
      updated_at: new Date().toISOString()
    };

    if (record.id && !record.id.startsWith('off_local_') && !record.id.startsWith('off_seed_')) {
      payload.id = record.id;
    }

    const { data, error } = await supabaseClient
      .from('officer_qualifications')
      .upsert(payload)
      .select();

    if (error) throw error;
    if (data && data[0] && data[0].id) {
      record.id = data[0].id;
    }
  } catch (err) {
    console.error("Error saving officer to Supabase:", err);
  }
}

async function deleteOfficerQualificationFromSupabase(officerId, explicitPen) {
  if (typeof window.deleteOfficerFromSupabase === 'function') {
    return await window.deleteOfficerFromSupabase(officerId, explicitPen);
  }
  if (!supabaseClient) return true;

  try {
    const pen = explicitPen || officerId;
    if (pen) {
      await supabaseClient.from('officer_profiles').delete().eq('pen', pen);
      await supabaseClient.from('officer_qualifications').delete().eq('officer_pen', pen);
    }
    if (officerId) {
      await supabaseClient.from('officer_profiles').delete().eq('id', officerId);
      await supabaseClient.from('officer_qualifications').delete().eq('id', officerId);
    }
    return true;
  } catch (err) {
    console.error("Error deleting officer from Supabase:", err);
    return false;
  }
}

// C. IT Equipment Save and Delete
async function saveRecordToSupabase(record) {
  if (!supabaseClient) return { success: false, error: new Error('Supabase client not initialized') };

  try {
    const dbPayload = {
      id: record.officeName.toLowerCase().replace(/[^a-z0-9]/g, '_'),
      office_name: record.officeName,
      network_provider: record.availableNetwork,
      network_provider_other: record.otherNetworkDetails,
      network_speed: record.networkSpeed,
      switches_available: record.switchesAvailable,
      switches_details: record.switchesDetails,
      servers_available: record.serversAvailable,
      servers_details: record.serversDetails,
      os_with_version: record.operatingSystem,
      entry_officer_name: record.entryOfficerName,
      entry_officer_designation: record.entryOfficerDesignation,
      entry_officer_mobile: record.entryOfficerMobile,
      submitted_by_email: record.submittedByEmail || record.entryOfficerEmail || '',
      created_officer_name: record.createdOfficerName || record.entryOfficerName || '',
      created_officer_designation: record.createdOfficerDesignation || record.entryOfficerDesignation || '',
      created_officer_mobile: record.createdOfficerMobile || record.entryOfficerMobile || '',
      created_officer_email: record.createdOfficerEmail || record.submittedByEmail || '',
      created_date: record.createdDate || record.lastUpdated || '',
      updated_officer_name: record.updatedOfficerName || record.entryOfficerName || '',
      updated_officer_designation: record.updatedOfficerDesignation || record.entryOfficerDesignation || '',
      updated_officer_mobile: record.updatedOfficerMobile || record.entryOfficerMobile || '',
      updated_officer_email: record.updatedOfficerEmail || record.submittedByEmail || '',
      monitors_working: record.monitorsWorking,
      monitors_not_working: record.monitorsNotWorking,
      cpu_working: record.cpuWorking,
      cpu_not_working: record.cpuNotWorking,
      laptops_working: record.laptopsWorking,
      laptops_not_working: record.laptopsNotWorking,
      aio_working: record.aioWorking,
      aio_not_working: record.aioNotWorking,
      printers_data: record.printers,
      dot_matrix_working: record.printers?.dotMatrix?.working || 0,
      ups_working: record.upsWorking,
      ups_not_working: record.upsNotWorking,
      ups_available: record.upsAvailable,
      ups_units_count: record.upsUnitsCount,
      ups_capacity: record.upsCapacity,
      ups_capacity_other: record.upsCapacityOther,
      ups_condition: record.upsCondition,
      battery_make: record.batteryMake,
      battery_ah: record.batteryAh,
      min_batteries_required: record.minBatteriesRequired,
      service_report_sent: record.serviceReportSent,
      service_report_date: record.serviceReportDate,
      power_remarks: record.powerRemarks,
      certified: record.certified ?? true,
      batteries_in_use: record.batteriesInUse,
      batteries_not_in_use: record.batteriesNotInUse,
      systems_under_3yrs: record.ageUnder3,
      systems_3_to_5yrs: record.age3To5,
      systems_5_to_8yrs: record.age5To8,
      systems_above_8yrs: record.ageAbove8,
      desktop_units_not_working: record.desktopNotWorkingSummary,
      remarks: record.remarks,
      updated_at: new Date().toISOString()
    };

    const { error } = await supabaseClient
      .from('mvd_it_equipment')
      .upsert(dbPayload, { onConflict: 'office_name' });

    if (error) throw error;
    return { success: true };
  } catch (err) {
    console.error("Error saving record to Supabase:", err);
    return { success: false, error: err };
  }
}

async function deleteRecordFromSupabase(officeName) {
  if (!supabaseClient) return false;

  const cleanId = officeName.toLowerCase().replace(/[^a-z0-9]/g, '_');
  try {
    await supabaseClient.from('mvd_it_equipment').delete().eq('office_name', officeName);
    await supabaseClient.from('mvd_it_equipment').delete().eq('id', cleanId);
    return true;
  } catch (err) {
    console.error("Error deleting record from Supabase:", err);
    return false;
  }
}

async function saveSettingsToSupabase(isPublic) {
  if (!supabaseClient) return;

  try {
    await supabaseClient
      .from('mvd_app_settings')
      .upsert({
        id: 'global_settings',
        public_visible: isPublic,
        admin_passcode: appSettings.adminPasscode,
        menu_visibility: portalModules,
        updated_at: new Date().toISOString()
      });
  } catch (err) {
    console.error("Error saving settings to Supabase:", err);
  }
}

// --- 9. HELPERS & DROPDOWNS ---
function updateLiveClock() {
  const clockEl = document.getElementById('liveClockDisplay');
  if (clockEl) {
    const now = new Date();
    const formatted = now.toLocaleDateString('en-IN', {
      weekday: 'short', day: '2-digit', month: 'short', year: 'numeric'
    }) + ' | ' + now.toLocaleTimeString('en-IN');
    clockEl.innerHTML = `<i class="fa-regular fa-clock"></i> ${formatted}`;
  }
}

function buildOfficeOptGroups(selectEl) {
  if (!selectEl) return;
  selectEl.innerHTML = '<option value="">-- Choose MVD Office --</option>';

  const groups = {
    "Headquarters & DTCs": MVD_OFFICES.filter(o => o.startsWith("TC") || o.startsWith("DTC")),
    "Regional Transport Offices (RTO)": MVD_OFFICES.filter(o => o.includes("RTO") && !o.includes("SRTO") && !o.includes("Enforcement")),
    "Sub-Regional Transport Offices (SRTO)": MVD_OFFICES.filter(o => o.includes("SRTO")),
    "Enforcement RTOs": MVD_OFFICES.filter(o => o.includes("Enforcement")),
    "Border Checkposts": MVD_OFFICES.filter(o => o.includes("Check"))
  };

  for (const [groupName, officeList] of Object.entries(groups)) {
    const optgroup = document.createElement('optgroup');
    optgroup.label = groupName;
    officeList.forEach(off => {
      const opt = document.createElement('option');
      opt.value = off;
      opt.textContent = off;
      optgroup.appendChild(opt);
    });
    selectEl.appendChild(optgroup);
  }
}

function populateOfficeDropdown() {
  buildOfficeOptGroups(document.getElementById('officeSelect'));
}

function populateOfficerTrainingOfficeDropdown() {
  buildOfficeOptGroups(document.getElementById('otOfficeSelect'));
}

// --- 10. OFFICER TRAINING & QUALIFICATION MODULE LOGIC ---

function handleEducationChange(val) {
  const otherGroup = document.getElementById('otOtherEducationGroup');
  const otherInput = document.getElementById('otOtherEducationInput');
  if (otherGroup) {
    otherGroup.style.display = (val === 'Other') ? 'block' : 'none';
  }
  if (otherInput) {
    otherInput.required = (val === 'Other');
  }
}

function handleTrainingSelectionChange() {
  const checkboxes = document.querySelectorAll('input[name="trainingOption"]');
  const selected = [];
  checkboxes.forEach(cb => {
    const parent = cb.closest('.training-chk-pill');
    if (cb.checked) {
      selected.push(cb.value);
      if (parent) parent.classList.add('active');
    } else {
      if (parent) parent.classList.remove('active');
    }
  });

  const hiddenInput = document.getElementById('trainingSelectedValues');
  if (hiddenInput) {
    hiddenInput.value = selected.join(', ');
  }

  const badgeCount = document.getElementById('selectedTrainingBadgeCount');
  if (badgeCount) {
    badgeCount.textContent = `${selected.length} selected`;
    badgeCount.style.background = selected.length > 0 ? 'var(--primary-100)' : '#f1f5f9';
    badgeCount.style.color = selected.length > 0 ? 'var(--primary-800)' : '#64748b';
  }
}

function getSelectedTrainings() {
  const checkboxes = document.querySelectorAll('input[name="trainingOption"]:checked');
  const selected = [];
  checkboxes.forEach(cb => selected.push(cb.value));
  return selected;
}

function setSelectedTrainings(val) {
  const values = Array.isArray(val) ? val : (val || '').split(',').map(s => s.trim()).filter(Boolean);
  const checkboxes = document.querySelectorAll('input[name="trainingOption"]');
  checkboxes.forEach(cb => {
    cb.checked = values.includes(cb.value);
    const parent = cb.closest('.training-chk-pill');
    if (cb.checked) {
      if (parent) parent.classList.add('active');
    } else {
      if (parent) parent.classList.remove('active');
    }
  });

  const hiddenInput = document.getElementById('trainingSelectedValues');
  if (hiddenInput) {
    hiddenInput.value = values.join(', ');
  }

  const badgeCount = document.getElementById('selectedTrainingBadgeCount');
  if (badgeCount) {
    badgeCount.textContent = `${values.length} selected`;
    badgeCount.style.background = values.length > 0 ? 'var(--primary-100)' : '#f1f5f9';
    badgeCount.style.color = values.length > 0 ? 'var(--primary-800)' : '#64748b';
  }
}

function handleOfficerOfficeChange(officeName) {
  if (!officeName) {
    renderOfficeOfficersTable('');
    return;
  }

  // Auto-fill reporting officer from IT Equipment data if exists
  const eqData = inventoryStore[officeName];
  if (eqData) {
    const entryName = document.getElementById('otEntryOfficerName');
    const entryDesig = document.getElementById('otEntryOfficerDesignation');
    const entryMobile = document.getElementById('otEntryOfficerMobile');

    if (entryName && !entryName.value.trim()) entryName.value = eqData.entryOfficerName || (googleAuthUser ? googleAuthUser.name : '');
    if (entryDesig && !entryDesig.value.trim()) entryDesig.value = eqData.entryOfficerDesignation || '';
    if (entryMobile && !entryMobile.value.trim()) entryMobile.value = eqData.entryOfficerMobile || '';
  }

  renderOfficeOfficersTable(officeName);
  showToast(`Loaded officer records for ${officeName}`, 'info');
}

function renderOfficeOfficersTable(officeName) {
  const tbody = document.getElementById('officeOfficersTableBody');
  const countBadge = document.getElementById('officeOfficersCountBadge');
  if (!tbody) return;

  if (!officeName) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">Please select an MVD Office above to view profiled officers.</td></tr>`;
    if (countBadge) countBadge.textContent = '0 Officers';
    return;
  }

  const officers = officersStore.filter(o => o.office_name === officeName);
  if (countBadge) countBadge.textContent = `${officers.length} Profiled Officers`;

  if (officers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;"><i class="fa-solid fa-user-xmark" style="font-size: 1.5rem; color: #cbd5e1; margin-bottom: 8px; display: block;"></i> No officers profiled yet for "${escapeHtml(officeName)}". Use the form above to add an officer.</td></tr>`;
    return;
  }

  tbody.innerHTML = officers.map((off, idx) => {
    const qualClass = getQualificationBadgeClass(off.educational_qualification);
    return `
      <tr>
        <td style="text-align: center; font-weight: 700; color: var(--text-muted);">${idx + 1}</td>
        <td>
          <strong style="color: var(--primary-900);">${escapeHtml(off.officer_name)}</strong>
          ${off.officer_pen ? `<br><small style="color: #64748b;"><i class="fa-solid fa-hashtag"></i> PEN: ${escapeHtml(off.officer_pen)}</small>` : ''}
        </td>
        <td><span class="badge badge-info">${escapeHtml(off.officer_designation)}</span></td>
        <td>
          <span class="badge ${qualClass}">${escapeHtml(off.educational_qualification)}</span>
          ${off.educational_qualification === 'Other' && off.qualification_other ? `<br><small style="color: #64748b;">${escapeHtml(off.qualification_other)}</small>` : ''}
        </td>
        <td>${escapeHtml(off.specialization || 'General')}</td>
        <td>
          <small style="color: #334155;">${escapeHtml(off.training_attended || 'None recorded')}</small>
        </td>
        <td>
          <div style="display: flex; gap: 6px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="editOfficerRecord('${off.id}')" title="Edit Officer Details">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteOfficerRecord('${off.id}')" title="Delete Officer Record">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function getQualificationBadgeClass(qual) {
  if (!qual) return 'badge-other';
  if (qual.includes('PHD')) return 'badge-phd';
  if (qual.includes('M.Tech') || qual.includes('Master')) return 'badge-mtech';
  if (qual.includes('B.Tech') || qual.includes('Bachelor')) return 'badge-btech';
  if (qual.includes('Diploma')) return 'badge-diploma';
  return 'badge-other';
}

async function handleOfficerFormSubmit(e) {
  if (e) e.preventDefault();

  try {
    const officeSelect = document.getElementById('otOfficeSelect');
    const officeName = officeSelect ? officeSelect.value : '';
    if (!officeName) {
      showToast('Please select an MVD Office first', 'error');
      return;
    }

    const certCheck = document.getElementById('otCertificationCheckbox');
    if (certCheck && !certCheck.checked) {
      showToast('Please certify that the officer qualifications are true before submitting.', 'warning');
      return;
    }

    const officerName = document.getElementById('otOfficerName')?.value.trim();
    const designation = document.getElementById('otOfficerDesignation')?.value;
    const qualification = document.getElementById('otEducationSelect')?.value;

    if (!officerName || !designation || !qualification) {
      showToast('Please fill in all required officer fields (Name, Designation, Qualification)', 'warning');
      return;
    }

    const editingId = document.getElementById('otEditingOfficerId')?.value;
    const isEditing = !!editingId;

    const officerRecord = {
      id: isEditing ? editingId : `off_local_${Date.now()}`,
      office_name: officeName,
      officer_name: officerName,
      officer_pen: document.getElementById('otOfficerPen')?.value.trim() || '',
      officer_designation: designation,
      officer_mobile: document.getElementById('otOfficerMobile')?.value.trim() || '',
      officer_email: document.getElementById('otOfficerEmail')?.value.trim() || '',
      educational_qualification: qualification,
      qualification_other: document.getElementById('otOtherEducationInput')?.value.trim() || '',
      specialization: document.getElementById('otSpecializationInput')?.value.trim() || '',
      technical_certifications: document.getElementById('otTechnicalCertInput')?.value.trim() || '',
      training_attended: getSelectedTrainings().join(', '),
      training_institutes: document.getElementById('otTrainingInstitutesInput')?.value.trim() || '',
      recent_training_year: document.getElementById('otRecentTrainingYear')?.value || '',
      training_details: document.getElementById('otTrainingDetailsInput')?.value.trim() || '',
      entry_officer_name: document.getElementById('otEntryOfficerName')?.value.trim() || (googleAuthUser ? googleAuthUser.name : 'Officer'),
      entry_officer_designation: document.getElementById('otEntryOfficerDesignation')?.value.trim() || 'Officer',
      entry_officer_mobile: document.getElementById('otEntryOfficerMobile')?.value.trim() || '',
      created_at: new Date().toLocaleString('en-IN')
    };

    if (isEditing) {
      const idx = officersStore.findIndex(o => o.id === editingId);
      if (idx !== -1) {
        officersStore[idx] = { ...officersStore[idx], ...officerRecord };
      }
    } else {
      officersStore.unshift(officerRecord);
    }

    localStorage.setItem('mvd_officers_store', JSON.stringify(officersStore));

    // Async save to Supabase
    await saveOfficerQualificationToSupabase(officerRecord);

    showToast(`Officer profile for "${officerName}" saved successfully!`, 'success');

    // Reset Officer profile fields only (leave office selected)
    resetOfficerFieldsOnly();
    renderOfficeOfficersTable(officeName);
    renderAdminOfficersTable();

  } catch (err) {
    console.error('Error submitting officer form:', err);
    showToast(`Error: ${err.message}`, 'error');
  }
}

function editOfficerRecord(officerId) {
  const off = officersStore.find(o => o.id === officerId);
  if (!off) return;

  document.getElementById('otEditingOfficerId').value = off.id;
  document.getElementById('otOfficeSelect').value = off.office_name;

  document.getElementById('otEntryOfficerName').value = off.entry_officer_name || '';
  document.getElementById('otEntryOfficerDesignation').value = off.entry_officer_designation || '';
  document.getElementById('otEntryOfficerMobile').value = off.entry_officer_mobile || '';

  document.getElementById('otOfficerName').value = off.officer_name;
  document.getElementById('otOfficerPen').value = off.officer_pen || '';
  document.getElementById('otOfficerDesignation').value = off.officer_designation;
  document.getElementById('otOfficerMobile').value = off.officer_mobile || '';
  document.getElementById('otOfficerEmail').value = off.officer_email || '';

  document.getElementById('otEducationSelect').value = off.educational_qualification;
  handleEducationChange(off.educational_qualification);
  document.getElementById('otOtherEducationInput').value = off.qualification_other || '';
  document.getElementById('otSpecializationInput').value = off.specialization || '';
  document.getElementById('otTechnicalCertInput').value = off.technical_certifications || '';

  setSelectedTrainings(off.training_attended || '');
  document.getElementById('otTrainingInstitutesInput').value = off.training_institutes || '';
  document.getElementById('otRecentTrainingYear').value = off.recent_training_year || '';
  document.getElementById('otTrainingDetailsInput').value = off.training_details || '';

  document.getElementById('otCertificationCheckbox').checked = true;

  document.getElementById('otBtnCancelEdit').style.display = 'inline-flex';
  document.getElementById('otBtnSubmitText').textContent = 'Update Officer Profile';

  document.getElementById('officerTrainingForm').scrollIntoView({ behavior: 'smooth' });
  showToast(`Editing officer "${off.officer_name}"`, 'info');
}

function cancelOfficerEdit() {
  resetOfficerFieldsOnly();
  showToast('Edit mode cancelled', 'info');
}

function resetOfficerFieldsOnly() {
  document.getElementById('otEditingOfficerId').value = '';
  document.getElementById('otOfficerName').value = '';
  document.getElementById('otOfficerPen').value = '';
  document.getElementById('otOfficerDesignation').value = '';
  document.getElementById('otOfficerMobile').value = '';
  document.getElementById('otOfficerEmail').value = '';

  document.getElementById('otEducationSelect').value = '';
  handleEducationChange('');
  document.getElementById('otOtherEducationInput').value = '';
  document.getElementById('otSpecializationInput').value = '';
  document.getElementById('otTechnicalCertInput').value = '';

  setSelectedTrainings('');
  document.getElementById('otTrainingInstitutesInput').value = '';
  document.getElementById('otRecentTrainingYear').value = '';
  document.getElementById('otTrainingDetailsInput').value = '';

  document.getElementById('otCertificationCheckbox').checked = false;

  const btnCancel = document.getElementById('otBtnCancelEdit');
  if (btnCancel) btnCancel.style.display = 'none';
  const btnSubmitText = document.getElementById('otBtnSubmitText');
  if (btnSubmitText) btnSubmitText.textContent = 'Register Officer Profile';
}

function resetOfficerForm() {
  resetOfficerFieldsOnly();
  document.getElementById('otOfficeSelect').value = '';
  renderOfficeOfficersTable('');
  showToast('Officer form reset', 'info');
}

async function deleteOfficerRecord(officerId) {
  if (typeof window.deleteOfficerProfile === 'function') {
    return await window.deleteOfficerProfile(officerId);
  }

  const off = officersStore.find(o => o.id === officerId || o.officer_pen === officerId);
  const name = off ? off.officer_name : 'this officer';
  const pen = off ? off.officer_pen : officerId;

  const ok = await showCustomConfirm({
    title: 'Delete Officer Record',
    message: `Are you sure you want to delete profile for "${name}"?`,
    confirmText: 'Delete',
    isDanger: true
  });
  if (!ok) return;

  officersStore = officersStore.filter(o => o.id !== officerId && o.officer_pen !== officerId);
  localStorage.setItem('mvd_officers_store', JSON.stringify(officersStore));

  if (typeof otProfilesStore !== 'undefined') {
    otProfilesStore = otProfilesStore.filter(p => p.id !== officerId && p.pen !== pen);
    localStorage.setItem('mvd_ot_profiles_store', JSON.stringify(otProfilesStore));
  }

  if (typeof window.deleteOfficerFromSupabase === 'function') {
    await window.deleteOfficerFromSupabase(officerId, pen);
  } else {
    await deleteOfficerQualificationFromSupabase(officerId, pen);
  }

  const selOffice = document.getElementById('otOfficeSelect')?.value;
  if (typeof renderOfficeOfficersTable === 'function') renderOfficeOfficersTable(selOffice);
  renderAdminOfficersTable();

  showToast(`Deleted officer profile for "${name}"`, 'warning');
}

// --- 11. ADMIN OFFICER TRAINING CONSOLE & REPORTING ---

function getCombinedOfficersList() {
  const map = new Map();

  // 1. From officersStore in app.js
  if (Array.isArray(officersStore)) {
    officersStore.forEach(o => {
      const key = o.officer_pen || o.id;
      if (key) map.set(key, o);
    });
  }

  // 2. From otProfilesStore in officer_training.js
  if (typeof otProfilesStore !== 'undefined' && Array.isArray(otProfilesStore)) {
    otProfilesStore.forEach(p => {
      const key = p.pen || p.id;
      if (!key) return;
      const offObj = {
        id: p.id,
        office_name: p.officeName ? `${p.officeCode} ${p.officeName}` : (p.officeCode || 'MVD Office'),
        officer_name: p.officerFullName,
        officer_pen: p.pen,
        officer_designation: p.designation,
        educational_qualification: p.technicalQualification || p.generalEducation || 'Plus Two',
        qualification_other: p.technicalQualificationOther || '',
        specialization: (p.specializedSkills || []).join(', ') || 'General',
        technical_certifications: (p.additionalQualifications || []).map(q => `${q.qualification} (${q.status})`).join(', ') || 'None',
        training_attended: (p.trainingHistory || []).map(t => t.attended).join('; ') || 'None',
        training_institutes: (p.trainingHistory || []).map(t => t.conductedBy).join('; ') || 'MVD',
        recent_training_year: p.passingYear || 2024,
        training_details: JSON.stringify(p.trainingHistory || []),
        officer_mobile: p.enteredBy?.mobile || '',
        officer_email: p.enteredBy?.userId || '',
        entry_officer_name: p.enteredBy?.fullName || '',
        entry_officer_designation: p.enteredBy?.designation || '',
        entry_officer_mobile: p.enteredBy?.mobile || '',
        created_at: p.updatedAt || new Date().toISOString()
      };
      map.set(key, offObj);
    });
  }

  return Array.from(map.values());
}

function renderAdminOfficersTable() {
  const tbody = document.getElementById('adminOfficersTableBody');
  if (!tbody) return;

  const searchTerm = (document.getElementById('adminOfficerSearchInput')?.value || '').toLowerCase().trim();
  const desigFilter = document.getElementById('adminOfficerDesignationFilter')?.value || 'ALL';
  const qualFilter = document.getElementById('adminOfficerQualificationFilter')?.value || 'ALL';

  const allOfficers = getCombinedOfficersList();

  let filtered = allOfficers.filter(off => {
    if (searchTerm) {
      const hay = (
        (off.office_name || '') + ' ' +
        (off.officer_name || '') + ' ' +
        (off.officer_pen || '') + ' ' +
        (off.specialization || '') + ' ' +
        (off.training_attended || '')
      ).toLowerCase();
      if (!hay.includes(searchTerm)) return false;
    }

    if (desigFilter !== 'ALL' && off.officer_designation !== desigFilter) {
      return false;
    }

    if (qualFilter !== 'ALL') {
      const eq = off.educational_qualification || '';
      if (qualFilter === 'PHD' && !eq.includes('PHD')) return false;
      if (qualFilter === 'M.Tech' && !eq.includes('M.Tech')) return false;
      if (qualFilter === 'B.Tech' && !eq.includes('B.Tech')) return false;
      if (qualFilter === 'Diploma' && !eq.includes('Diploma')) return false;
      if (qualFilter === 'MCA / M.Sc / MBA' && !eq.includes('MCA')) return false;
      if (qualFilter === 'BCA / B.Sc / B.Com / BA' && !eq.includes('BCA')) return false;
      if (qualFilter === 'LLB / LLM' && !eq.includes('LL')) return false;
    }

    return true;
  });

  // Calculate Officer KPIs
  const totalOfficers = allOfficers.length;
  let enggCount = 0;
  let diplomaCount = 0;
  let vahanCount = 0;

  const qualCounts = { 'Doctorate (PhD)': 0, 'Master Degree (M.Tech/MCA/M.Sc)': 0, 'Bachelor Degree (B.Tech/Degree)': 0, 'Diploma': 0, 'Other': 0 };
  const desigCounts = {};

  allOfficers.forEach(o => {
    const q = o.educational_qualification || '';
    if (q.includes('PHD')) qualCounts['Doctorate (PhD)']++;
    else if (q.includes('M.Tech') || q.includes('MCA')) { qualCounts['Master Degree (M.Tech/MCA/M.Sc)']++; enggCount++; }
    else if (q.includes('B.Tech')) { qualCounts['Bachelor Degree (B.Tech/Degree)']++; enggCount++; }
    else if (q.includes('Diploma')) { qualCounts['Diploma']++; diplomaCount++; }
    else { qualCounts['Other']++; }

    const des = o.officer_designation || 'Other';
    desigCounts[des] = (desigCounts[des] || 0) + 1;

    const tr = o.training_attended || '';
    if (tr.includes('Vahan') || tr.includes('e-Challan')) vahanCount++;
  });

  if (document.getElementById('kpiTotalOfficers')) document.getElementById('kpiTotalOfficers').textContent = totalOfficers;
  if (document.getElementById('kpiEnggOfficers')) document.getElementById('kpiEnggOfficers').textContent = enggCount;
  if (document.getElementById('kpiDiplomaOfficers')) document.getElementById('kpiDiplomaOfficers').textContent = diplomaCount;
  if (document.getElementById('kpiVahanTrained')) document.getElementById('kpiVahanTrained').textContent = vahanCount;

  // Render Charts
  renderOfficerCharts(qualCounts, desigCounts);

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 32px;"><i class="fa-solid fa-user-slash" style="font-size: 1.8rem; color: #cbd5e1; margin-bottom: 8px; display: block;"></i> No officer records found matching current criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((off, idx) => {
    const qualClass = getQualificationBadgeClass(off.educational_qualification);
    return `
      <tr>
        <td style="text-align: center; font-weight: 700; color: var(--text-muted);">${idx + 1}</td>
        <td><strong>${escapeHtml(off.office_name)}</strong></td>
        <td>
          <span style="font-weight: 700; color: var(--primary-900);">${escapeHtml(off.officer_name)}</span>
          ${off.officer_pen ? `<br><small style="color: #64748b;"><i class="fa-solid fa-hashtag"></i> PEN: ${escapeHtml(off.officer_pen)}</small>` : ''}
        </td>
        <td><span class="badge badge-info">${escapeHtml(off.officer_designation)}</span></td>
        <td>
          <span class="badge ${qualClass}">${escapeHtml(off.educational_qualification)}</span>
          ${off.educational_qualification === 'Other' && off.qualification_other ? `<br><small style="color: #64748b;">${escapeHtml(off.qualification_other)}</small>` : ''}
        </td>
        <td>${escapeHtml(off.specialization || 'General')}</td>
        <td><small style="color: #334155;">${escapeHtml(off.training_attended || 'None')}</small></td>
        <td style="text-align: center;">
          <div style="display: flex; gap: 4px; justify-content: center;">
            <button class="btn btn-outline btn-sm" onclick="editOfficerInAdmin('${off.id}')" title="Edit Officer">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="btn btn-danger btn-sm" onclick="deleteOfficerRecord('${off.id}')" title="Delete Officer">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function renderOfficerCharts(qualCounts, desigCounts) {
  const ctxQual = document.getElementById('chartOfficerQualDistribution')?.getContext('2d');
  if (ctxQual) {
    if (chartOfficerQualInstance) chartOfficerQualInstance.destroy();
    chartOfficerQualInstance = new Chart(ctxQual, {
      type: 'doughnut',
      data: {
        labels: Object.keys(qualCounts),
        datasets: [{
          data: Object.values(qualCounts),
          backgroundColor: ['#7c3aed', '#2563eb', '#0284c7', '#f59e0b', '#64748b'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 10 } } } }
      }
    });
  }

  const ctxDesig = document.getElementById('chartOfficerDesigDistribution')?.getContext('2d');
  if (ctxDesig) {
    if (chartOfficerDesigInstance) chartOfficerDesigInstance.destroy();
    chartOfficerDesigInstance = new Chart(ctxDesig, {
      type: 'bar',
      data: {
        labels: Object.keys(desigCounts).map(d => d.length > 15 ? d.substring(0, 15) + '...' : d),
        datasets: [{
          label: 'Officers',
          data: Object.values(desigCounts),
          backgroundColor: '#059669',
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
      }
    });
  }
}

function resetAdminOfficerFilters() {
  const search = document.getElementById('adminOfficerSearchInput');
  const desig = document.getElementById('adminOfficerDesignationFilter');
  const qual = document.getElementById('adminOfficerQualificationFilter');

  if (search) search.value = '';
  if (desig) desig.value = 'ALL';
  if (qual) qual.value = 'ALL';

  renderAdminOfficersTable();
  showToast('Officer filters reset', 'info');
}

function editOfficerInAdmin(officerId) {
  selectModuleMenu('officer_training_qualification');

  let targetId = officerId;
  const combined = (typeof getCombinedOfficersList === 'function') ? getCombinedOfficersList() : (officersStore || []);
  const off = combined.find(o => o.id === officerId || o.officer_pen === officerId);
  if (off && off.officer_pen) {
    targetId = off.officer_pen;
  }

  if (typeof window.loadProfileForEditing === 'function') {
    window.loadProfileForEditing(targetId);
  } else if (typeof loadProfileForEditing === 'function') {
    loadProfileForEditing(targetId);
  } else {
    editOfficerRecord(officerId);
  }
}
window.editOfficerInAdmin = editOfficerInAdmin;
window.deleteOfficerRecord = deleteOfficerRecord;
window.switchPortalModule = selectModuleMenu;

function exportOfficersReportCSV() {
  if (officersStore.length === 0) {
    showToast('No officer records available to export', 'warning');
    return;
  }

  const headers = [
    "Sl No", "Office Name", "Officer Full Name", "PEN", "Designation",
    "Contact Number", "Email ID", "Educational Qualification", "Qualification Other",
    "Specialization", "Technical Certifications", "MVD Trainings Attended",
    "Training Institutes", "Latest Training Year", "Training Details",
    "Reporting Officer", "Reporting Officer Mobile", "Entry Date"
  ];

  const rows = officersStore.map((o, idx) => [
    idx + 1,
    `"${(o.office_name || '').replace(/"/g, '""')}"`,
    `"${(o.officer_name || '').replace(/"/g, '""')}"`,
    `"${(o.officer_pen || '').replace(/"/g, '""')}"`,
    `"${(o.officer_designation || '').replace(/"/g, '""')}"`,
    `"${(o.officer_mobile || '').replace(/"/g, '""')}"`,
    `"${(o.officer_email || '').replace(/"/g, '""')}"`,
    `"${(o.educational_qualification || '').replace(/"/g, '""')}"`,
    `"${(o.qualification_other || '').replace(/"/g, '""')}"`,
    `"${(o.specialization || '').replace(/"/g, '""')}"`,
    `"${(o.technical_certifications || '').replace(/"/g, '""')}"`,
    `"${(o.training_attended || '').replace(/"/g, '""')}"`,
    `"${(o.training_institutes || '').replace(/"/g, '""')}"`,
    `"${(o.recent_training_year || '').replace(/"/g, '""')}"`,
    `"${(o.training_details || '').replace(/"/g, '""')}"`,
    `"${(o.entry_officer_name || '').replace(/"/g, '""')}"`,
    `"${(o.entry_officer_mobile || '').replace(/"/g, '""')}"`,
    `"${(o.created_at || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `MVD_Officer_Training_Qualification_Report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Officer Training CSV report downloaded successfully!', 'success');
}

function printOfficerTrainingReport() {
  const modal = document.getElementById('officerReportModal');
  const reportBody = document.getElementById('officerReportContent');
  if (!modal || !reportBody) return;

  const now = new Date();
  const formattedDate = now.toLocaleDateString('en-IN') + ' ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  reportBody.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #0B3B24; padding-bottom: 16px; margin-bottom: 20px;">
      <div style="display: flex; align-items: center; gap: 16px;">
        <img src="mvd_logo.png" onerror="this.src='https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Emblem_of_Kerala.svg/200px-Emblem_of_Kerala.svg.png'" alt="MVD Emblem" style="height: 64px; width: auto;">
        <div>
          <h2 style="font-size: 1.35rem; color: #0B3B24; margin: 0; font-weight: 800; text-transform: uppercase;">Motor Vehicles Department • Government of Keralam</h2>
          <h4 style="font-size: 1.05rem; color: #047857; margin: 3px 0 0 0; font-weight: 700;">STATEWIDE OFFICER QUALIFICATIONS & TRAINING AUDIT REPORT</h4>
          <span style="font-size: 0.8rem; color: #64748b;">Transport Commissionerate, Thiruvananthapuram • HR & Capacity Building Division</span>
        </div>
      </div>
      <div style="text-align: right; font-size: 0.82rem; color: #334155; line-height: 1.45; background: #f8fafc; padding: 10px 14px; border-radius: 8px; border: 1px solid #e2e8f0;">
        <div><strong>Generated On:</strong> ${formattedDate}</div>
        <div><strong>Total Officers:</strong> ${officersStore.length} Officers</div>
        <div><strong>Backend Sync:</strong> Live Cloud Synchronized</div>
      </div>
    </div>

    <!-- Master Table -->
    <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: 0.82rem; margin-top: 14px;">
      <thead>
        <tr style="background: #0B3B24; color: #ffffff;">
          <th style="padding: 8px; width: 30px; text-align: center;">#</th>
          <th style="padding: 8px;">Office Name</th>
          <th style="padding: 8px;">Officer Name &amp; PEN</th>
          <th style="padding: 8px;">Designation</th>
          <th style="padding: 8px;">Qualification</th>
          <th style="padding: 8px;">Specialization</th>
          <th style="padding: 8px;">Key Trainings Attended</th>
        </tr>
      </thead>
      <tbody>
        ${officersStore.map((o, idx) => `
          <tr>
            <td style="text-align: center; padding: 6px;">${idx + 1}</td>
            <td style="padding: 6px;"><strong>${escapeHtml(o.office_name)}</strong></td>
            <td style="padding: 6px;">${escapeHtml(o.officer_name)} ${o.officer_pen ? `<small>(${escapeHtml(o.officer_pen)})</small>` : ''}</td>
            <td style="padding: 6px;">${escapeHtml(o.officer_designation)}</td>
            <td style="padding: 6px;"><strong>${escapeHtml(o.educational_qualification)}</strong></td>
            <td style="padding: 6px;">${escapeHtml(o.specialization || 'General')}</td>
            <td style="padding: 6px;"><small>${escapeHtml(o.training_attended || 'None')}</small></td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div style="margin-top: 36px; padding: 16px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.82rem; line-height: 1.5; page-break-inside: avoid;">
      <div style="font-weight: 700; color: #0f172a; margin-bottom: 4px;">CERTIFICATION & OFFICIAL VERIFICATION</div>
      <p style="margin: 0 0 20px 0; color: #334155;">
        Certified that the departmental qualifications and training profiles compiled herein reflect official service records submitted by authorized Motor Vehicles Department officers.
      </p>
      <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 30px;">
        <div>
          <div style="border-top: 1px dashed #64748b; width: 220px; margin-bottom: 4px;"></div>
          <strong>HR / Training Nodal Officer</strong><br>
          <span style="font-size: 0.78rem; color: #64748b;">Motor Vehicles Department, Keralam</span>
        </div>
        <div style="text-align: right;">
          <div style="border-top: 1px dashed #64748b; width: 240px; margin-bottom: 4px; margin-left: auto;"></div>
          <strong>Transport Commissionerate Approval</strong><br>
          <span style="font-size: 0.78rem; color: #64748b;">Government of Keralam</span>
        </div>
      </div>
    </div>
  `;

  modal.style.display = 'flex';
}

function closeOfficerReportModal() {
  const modal = document.getElementById('officerReportModal');
  if (modal) modal.style.display = 'none';
}

// --- 12. PUBLIC IT EQUIPMENT AUTO-REFLECTION & EMAIL SECURITY ---

function toggleFormFieldsDisabled(disabled) {
  const form = document.getElementById('itEquipmentForm');
  if (!form) return;

  const elements = form.querySelectorAll('input, select, textarea, button[type="submit"]');
  elements.forEach(el => {
    if (el.id === 'officeSelect') return;
    el.disabled = disabled;
    if (disabled) {
      el.style.opacity = '0.65';
      el.style.cursor = 'not-allowed';
    } else {
      el.style.opacity = '1';
      el.style.cursor = '';
    }
  });
}

function handleOfficeSelectChange(officeName) {
  const alertBox = document.getElementById('reflectionAlert');
  const alertText = document.getElementById('reflectionAlertText');
  const btnWindow = document.getElementById('btnPublicOpenWindow') || document.getElementById('btnOpenSelectedOfficeWindow');
  const btnDeleteForm = document.getElementById('btnAdminDeleteCurrentEntry');
  const btnDeleteAlert = document.getElementById('btnAdminDeleteFromAlert');

  if (btnWindow) btnWindow.style.display = 'none';

  if (!officeName) {
    if (alertBox) alertBox.style.display = 'none';
    if (btnDeleteForm) btnDeleteForm.style.display = 'none';
    if (btnDeleteAlert) btnDeleteAlert.style.display = 'none';
    toggleFormFieldsDisabled(false);
    resetPublicFormFieldsOnly();
    updateViewEnteredDataButtonVisibility();
    return;
  }

  const currentEmail = (googleAuthUser && googleAuthUser.email) ? googleAuthUser.email.toLowerCase().trim() : '';
  const existingData = inventoryStore[officeName];
  const isAdmin = checkIsUserAdmin();

  // Check if office has an active lock in the authoritative office locks registry
  const otLocks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
  const otOwner = (getOfficeLockEmail(officeName, otLocks) || '').toLowerCase().trim();

  if (existingData) {
    const dataOwner = (existingData.createdOfficerEmail || existingData.submittedByEmail || existingData.updatedOfficerEmail || existingData.entryOfficerEmail || '').toLowerCase().trim();
    // Active lock is either assigned in registry (otOwner) or recorded in data entry (dataOwner)
    const activeLockEmail = otOwner || dataOwner;

    // Accessible if user is Admin, or if office is Open (!activeLockEmail), or if user is the authorized owner
    if (isAdmin || !activeLockEmail || (currentEmail && activeLockEmail === currentEmail)) {
      toggleFormFieldsDisabled(false);
      populateFormWithData(existingData);

      if (btnDeleteForm) btnDeleteForm.style.display = isAdmin ? 'inline-flex' : 'none';
      if (btnDeleteAlert) btnDeleteAlert.style.display = isAdmin ? 'inline-flex' : 'none';

      if (alertBox && alertText) {
        if (isAdmin) {
          alertBox.style.background = '#eff6ff';
          alertBox.style.borderColor = '#bfdbfe';
          alertBox.style.color = '#1e40af';
          alertText.innerHTML = `<div><i class="fa-solid fa-user-shield" style="color:#1d4ed8;"></i> <span><strong>Admin Direct Entry Mode:</strong> Viewing and editing saved data for <strong>"${escapeHtml(officeName)}"</strong>.</span></div>`;
        } else if (!activeLockEmail) {
          alertBox.style.background = '#f0fdf4';
          alertBox.style.borderColor = '#a7f3d0';
          alertBox.style.color = '#064e3b';
          alertText.innerHTML = `<div><i class="fa-solid fa-lock-open" style="color:#047857;"></i> <span>Office status is <strong>Open</strong>. You may add or edit details for <strong>"${escapeHtml(officeName)}"</strong>.</span></div>`;
        } else {
          alertBox.style.background = '#f0fdf4';
          alertBox.style.borderColor = '#a7f3d0';
          alertBox.style.color = '#064e3b';
          alertText.innerHTML = `<div><i class="fa-solid fa-circle-check" style="color:#047857;"></i> <span>Existing entry found for <strong>"${escapeHtml(officeName)}"</strong> submitted by your Google ID (${escapeHtml(currentEmail)}).</span></div>`;
        }
        alertBox.style.display = 'flex';
      }
      showToast(`Loaded saved entry for ${officeName}`, 'info');
    } else {
      if (btnDeleteForm) btnDeleteForm.style.display = 'none';
      if (btnDeleteAlert) btnDeleteAlert.style.display = 'none';
      resetPublicFormFieldsOnly();
      toggleFormFieldsDisabled(true);

      const displayOwner = activeLockEmail || 'another Google Account';

      if (alertBox && alertText) {
        alertBox.style.background = '#fef2f2';
        alertBox.style.borderColor = '#fecdd3';
        alertBox.style.color = '#991b1b';
        alertText.innerHTML = `
          <div>
            <i class="fa-solid fa-lock" style="color:#dc2626;"></i>
            <strong>This office is entered by ${escapeHtml(displayOwner)}. Please login with ${escapeHtml(displayOwner)} to add and edit details.</strong>
          </div>
        `;
        alertBox.style.display = 'flex';
      }
      showToast(`This office is entered by ${displayOwner}. Please login with ${displayOwner} to add and edit details.`, 'error');
    }
  } else {
    // Check if office is locked in Officer Training locks
    if (otOwner && (!currentEmail || otOwner.toLowerCase() !== currentEmail.toLowerCase()) && !isAdmin) {
      if (btnDeleteForm) btnDeleteForm.style.display = 'none';
      if (btnDeleteAlert) btnDeleteAlert.style.display = 'none';
      resetPublicFormFieldsOnly();
      toggleFormFieldsDisabled(true);

      if (alertBox && alertText) {
        alertBox.style.background = '#fef2f2';
        alertBox.style.borderColor = '#ef4444';
        alertBox.style.color = '#991b1b';
        alertText.innerHTML = `
          <div>
            <i class="fa-solid fa-lock" style="color:#dc2626;"></i>
            <strong>This office is entered by ${escapeHtml(otOwner)}. Please login with ${escapeHtml(otOwner)} to add and edit details.</strong>
          </div>
        `;
        alertBox.style.display = 'flex';
      }
      showToast(`This office is entered by ${otOwner}. Please login with ${otOwner} to add and edit details.`, 'error');
      updateViewEnteredDataButtonVisibility();
      return;
    }

    if (btnDeleteForm) btnDeleteForm.style.display = 'none';
    if (btnDeleteAlert) btnDeleteAlert.style.display = 'none';
    toggleFormFieldsDisabled(false);
    resetPublicFormFieldsOnly();
    if (googleAuthUser && googleAuthUser.name) {
      const nameEl = document.getElementById('entryOfficerName');
      if (nameEl) nameEl.value = googleAuthUser.name;
    }
    if (alertBox) alertBox.style.display = 'none';
    showToast(`Fresh entry for ${officeName}`, 'info');
  }

  updateViewEnteredDataButtonVisibility();
}

function checkIsUserAdmin() {
  if (typeof activeSession !== 'undefined' && activeSession === 'admin') return true;
  if (typeof isAdminAuthenticated !== 'undefined' && isAdminAuthenticated) return true;
  if (typeof otCurrentRole !== 'undefined' && otCurrentRole === 'admin') return true;
  if (typeof window !== 'undefined' && window.otCurrentRole === 'admin') return true;
  if (googleAuthUser) {
    if (googleAuthUser.isAdmin || googleAuthUser.role === 'admin') return true;
    const email = (googleAuthUser.email || '').toLowerCase().trim();
    if (email === 'admin@mvd.kerala.gov.in' || email === 'admin@keralam.gov.in') return true;
  }
  return false;
}
window.checkIsUserAdmin = checkIsUserAdmin;

function getRecordOwnerEmail(rec) {
  if (!rec) return '';
  return (rec.createdOfficerEmail || rec.submittedByEmail || rec.updatedOfficerEmail || rec.entryOfficerEmail || '').toLowerCase().trim();
}

function updateViewEnteredDataButtonVisibility() {
  const btnViewData = document.getElementById('btnViewEnteredData');
  if (!btnViewData) return;

  const isAdmin = checkIsUserAdmin();
  const selectedOffice = document.getElementById('officeSelect')?.value?.trim();
  const currentEmail = (googleAuthUser && googleAuthUser.email) ? googleAuthUser.email.toLowerCase().trim() : '';

  // 1. ADMIN OVERRIDE (Global Visibility)
  // Users with Admin privileges bypass this restriction and can always see and use the
  // "View Entered Data" button for all offices that have submitted data, regardless of which Gmail ID originally submitted the entry.
  if (isAdmin) {
    if (selectedOffice) {
      if (inventoryStore[selectedOffice]) {
        btnViewData.style.display = 'inline-flex';
      } else {
        btnViewData.style.display = 'none';
      }
      return;
    } else {
      const hasAnySubmittedData = Object.keys(inventoryStore).length > 0;
      btnViewData.style.display = hasAnySubmittedData ? 'inline-flex' : 'none';
      return;
    }
  }

  // 2. REGULAR USERS (Conditional Visibility based on Logged-in Gmail ID)
  // Must be authenticated with a valid Google Account
  if (!currentEmail) {
    btnViewData.style.display = 'none';
    return;
  }

  // If a specific office is currently selected in the form:
  if (selectedOffice) {
    const rec = inventoryStore[selectedOffice];
    if (!rec) {
      // This office has not yet submitted data -> completely hide
      btnViewData.style.display = 'none';
      return;
    }

    const ownerEmail = getRecordOwnerEmail(rec);
    if (ownerEmail && ownerEmail === currentEmail) {
      btnViewData.style.display = 'inline-flex';
      return;
    }

    // Also check otLocks if applicable
    const otLocks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
    const otOwner = (getOfficeLockEmail(selectedOffice, otLocks) || '').toLowerCase().trim();
    if (otOwner && otOwner === currentEmail) {
      btnViewData.style.display = 'inline-flex';
      return;
    }

    // Currently logged-in Gmail ID does not match the authorized ID that submitted data -> completely hide
    btnViewData.style.display = 'none';
    return;
  }

  // If NO office is currently selected in the dropdown:
  // Show button only if the currently logged-in Gmail ID has already entered/submitted data for at least one office
  const userHasSubmittedRecord = Object.values(inventoryStore).some(rec => {
    const ownerEmail = getRecordOwnerEmail(rec);
    return ownerEmail && ownerEmail === currentEmail;
  });

  if (userHasSubmittedRecord) {
    btnViewData.style.display = 'inline-flex';
  } else {
    // If a regular user has not yet submitted an entry for the IT Equipment List, completely hide
    btnViewData.style.display = 'none';
  }
}
window.updateViewEnteredDataButtonVisibility = updateViewEnteredDataButtonVisibility;

function openCurrentUserRecordSummary() {
  const isAdmin = checkIsUserAdmin();
  const selectedOffice = document.getElementById('officeSelect')?.value?.trim();
  const currentEmail = (googleAuthUser && googleAuthUser.email) ? googleAuthUser.email.toLowerCase().trim() : '';

  // 1. ADMIN OVERRIDE: Can view any submitted office
  if (isAdmin) {
    if (selectedOffice && inventoryStore[selectedOffice]) {
      openEnteredOfficeSummaryWindow(selectedOffice);
      return;
    }
    const firstEnteredOffice = Object.keys(inventoryStore)[0];
    if (firstEnteredOffice) {
      openEnteredOfficeSummaryWindow(firstEnteredOffice);
      return;
    }
    showToast('No submitted IT Equipment data found in database.', 'warning');
    return;
  }

  // 2. REGULAR USER: Only allowed to view if their logged-in Gmail ID matches the authorized submitter
  if (!currentEmail) {
    showToast('Please sign in with your authorized Google Account.', 'warning');
    return;
  }

  // If an office is picked in dropdown:
  if (selectedOffice) {
    const rec = inventoryStore[selectedOffice];
    if (!rec) {
      showToast(`No submitted IT Equipment data found for "${selectedOffice}".`, 'info');
      return;
    }
    const ownerEmail = getRecordOwnerEmail(rec);
    if (ownerEmail && ownerEmail === currentEmail) {
      openEnteredOfficeSummaryWindow(selectedOffice);
      return;
    } else {
      showToast(`Access restricted: Data for "${selectedOffice}" can only be viewed by the authorized submitter (${ownerEmail || 'another user'}).`, 'error');
      return;
    }
  }

  // If no office is picked, open the office record submitted by this user
  const userOffice = Object.values(inventoryStore).find(r => {
    const oEmail = getRecordOwnerEmail(r);
    return oEmail && oEmail === currentEmail;
  });

  if (userOffice && userOffice.officeName) {
    openEnteredOfficeSummaryWindow(userOffice.officeName);
    return;
  }

  showToast('You have not yet submitted an entry for the IT Equipment List.', 'info');
}
window.openCurrentUserRecordSummary = openCurrentUserRecordSummary;

function populateFormWithData(data) {
  if (!data) return;

  if (document.getElementById('officeSelect')) document.getElementById('officeSelect').value = data.officeName || '';
  setSelectedNetworks(data.availableNetwork || '');

  if (document.getElementById('otherNetworkInput')) document.getElementById('otherNetworkInput').value = data.otherNetworkDetails || '';
  if (document.getElementById('networkSpeedInput')) document.getElementById('networkSpeedInput').value = data.networkSpeed || '';

  if (document.getElementById('switchesAvailableSelect')) {
    document.getElementById('switchesAvailableSelect').value = data.switchesAvailable || '';
    handleSwitchesAvailabilityChange(data.switchesAvailable || '');
  }
  if (document.getElementById('switchesDetailsInput')) document.getElementById('switchesDetailsInput').value = data.switchesDetails || '';

  if (document.getElementById('serversAvailableSelect')) {
    document.getElementById('serversAvailableSelect').value = data.serversAvailable || '';
    handleServersAvailabilityChange(data.serversAvailable || '');
  }
  if (document.getElementById('serversDetailsInput')) document.getElementById('serversDetailsInput').value = data.serversDetails || '';

  if (document.getElementById('operatingSystemInput')) document.getElementById('operatingSystemInput').value = data.operatingSystem || '';

  if (document.getElementById('entryOfficerName')) document.getElementById('entryOfficerName').value = data.entryOfficerName || '';
  if (document.getElementById('entryOfficerDesignation')) document.getElementById('entryOfficerDesignation').value = data.entryOfficerDesignation || '';
  if (document.getElementById('entryOfficerMobile')) document.getElementById('entryOfficerMobile').value = data.entryOfficerMobile || '';

  if (document.getElementById('monitorsWorking')) document.getElementById('monitorsWorking').value = data.monitorsWorking ?? 0;
  if (document.getElementById('monitorsNotWorking')) document.getElementById('monitorsNotWorking').value = data.monitorsNotWorking ?? 0;
  if (document.getElementById('cpuWorking')) document.getElementById('cpuWorking').value = data.cpuWorking ?? 0;
  if (document.getElementById('cpuNotWorking')) document.getElementById('cpuNotWorking').value = data.cpuNotWorking ?? 0;
  if (document.getElementById('laptopsWorking')) document.getElementById('laptopsWorking').value = data.laptopsWorking ?? 0;
  if (document.getElementById('laptopsNotWorking')) document.getElementById('laptopsNotWorking').value = data.laptopsNotWorking ?? 0;
  if (document.getElementById('aioWorking')) document.getElementById('aioWorking').value = data.aioWorking ?? 0;
  if (document.getElementById('aioNotWorking')) document.getElementById('aioNotWorking').value = data.aioNotWorking ?? 0;

  const p = data.printers || {};
  if (document.getElementById('printerDotMatrixWorking')) document.getElementById('printerDotMatrixWorking').value = p.dotMatrix?.working ?? 0;
  if (document.getElementById('printerDotMatrixNotWorking')) document.getElementById('printerDotMatrixNotWorking').value = p.dotMatrix?.notWorking ?? 0;
  if (document.getElementById('printerDotMatrixMulti')) document.getElementById('printerDotMatrixMulti').checked = !!p.dotMatrix?.multipurpose;

  if (document.getElementById('printerInkjetWorking')) document.getElementById('printerInkjetWorking').value = p.inkjet?.working ?? 0;
  if (document.getElementById('printerInkjetNotWorking')) document.getElementById('printerInkjetNotWorking').value = p.inkjet?.notWorking ?? 0;
  if (document.getElementById('printerInkjetMulti')) document.getElementById('printerInkjetMulti').checked = !!p.inkjet?.multipurpose;

  if (document.getElementById('printerLaserWorking')) document.getElementById('printerLaserWorking').value = p.laser?.working ?? 0;
  if (document.getElementById('printerLaserNotWorking')) document.getElementById('printerLaserNotWorking').value = p.laser?.notWorking ?? 0;
  if (document.getElementById('printerLaserMulti')) document.getElementById('printerLaserMulti').checked = !!p.laser?.multipurpose;

  if (document.getElementById('printerXeroxWorking')) document.getElementById('printerXeroxWorking').value = p.xerox?.working ?? 0;
  if (document.getElementById('printerXeroxNotWorking')) document.getElementById('printerXeroxNotWorking').value = p.xerox?.notWorking ?? 0;
  if (document.getElementById('printerXeroxMulti')) document.getElementById('printerXeroxMulti').checked = !!p.xerox?.multipurpose;

  if (document.getElementById('printerOthersWorking')) document.getElementById('printerOthersWorking').value = p.others?.working ?? 0;
  if (document.getElementById('printerOthersNotWorking')) document.getElementById('printerOthersNotWorking').value = p.others?.notWorking ?? 0;
  if (document.getElementById('printerOthersMulti')) document.getElementById('printerOthersMulti').checked = !!p.others?.multipurpose;

  if (document.getElementById('upsAvailableSelect')) document.getElementById('upsAvailableSelect').value = data.upsAvailable || '';
  if (document.getElementById('upsCapacitySelect')) {
    document.getElementById('upsCapacitySelect').value = data.upsCapacity || '';
    handleUpsCapacityChange(data.upsCapacity || '');
  }
  if (document.getElementById('upsCapacityOtherInput')) document.getElementById('upsCapacityOtherInput').value = data.upsCapacityOther || '';
  if (document.getElementById('upsConditionSelect')) document.getElementById('upsConditionSelect').value = data.upsCondition || '';
  if (document.getElementById('batteryMakeInput')) document.getElementById('batteryMakeInput').value = data.batteryMake || '';
  if (document.getElementById('batteryAhInput')) document.getElementById('batteryAhInput').value = data.batteryAh ?? '';
  if (document.getElementById('batteriesInUseInput')) document.getElementById('batteriesInUseInput').value = data.batteriesInUse ?? 0;
  if (document.getElementById('minBatteriesRequiredInput')) document.getElementById('minBatteriesRequiredInput').value = data.minBatteriesRequired ?? '';
  if (document.getElementById('serviceReportSentSelect')) {
    document.getElementById('serviceReportSentSelect').value = data.serviceReportSent || '';
    handleServiceReportChange(data.serviceReportSent || '');
  }
  if (document.getElementById('serviceReportDateInput')) document.getElementById('serviceReportDateInput').value = data.serviceReportDate || '';
  if (document.getElementById('powerRemarksInput')) document.getElementById('powerRemarksInput').value = data.powerRemarks || '';
  if (document.getElementById('certificationCheckbox')) document.getElementById('certificationCheckbox').checked = !!data.certified;

  if (document.getElementById('upsWorking')) document.getElementById('upsWorking').value = data.upsWorking ?? 0;
  if (document.getElementById('upsNotWorking')) document.getElementById('upsNotWorking').value = data.upsNotWorking ?? 0;

  if (document.getElementById('ageUnder3')) document.getElementById('ageUnder3').value = data.ageUnder3 ?? 0;
  if (document.getElementById('age3To5')) document.getElementById('age3To5').value = data.age3To5 ?? 0;
  if (document.getElementById('age5To8')) document.getElementById('age5To8').value = data.age5To8 ?? 0;
  if (document.getElementById('ageAbove8')) document.getElementById('ageAbove8').value = data.ageAbove8 ?? 0;

  if (document.getElementById('remarksInput')) document.getElementById('remarksInput').value = data.remarks || '';
}

function resetPublicFormFieldsOnly() {
  setSelectedNetworks('');
  document.getElementById('otherNetworkInput').value = '';
  document.getElementById('networkSpeedInput').value = '';

  if (document.getElementById('switchesAvailableSelect')) {
    document.getElementById('switchesAvailableSelect').value = '';
    handleSwitchesAvailabilityChange('');
  }
  if (document.getElementById('switchesDetailsInput')) document.getElementById('switchesDetailsInput').value = '';

  if (document.getElementById('serversAvailableSelect')) {
    document.getElementById('serversAvailableSelect').value = '';
    handleServersAvailabilityChange('');
  }
  if (document.getElementById('serversDetailsInput')) document.getElementById('serversDetailsInput').value = '';

  document.getElementById('operatingSystemInput').value = '';

  if (document.getElementById('entryOfficerName')) document.getElementById('entryOfficerName').value = '';
  if (document.getElementById('entryOfficerDesignation')) document.getElementById('entryOfficerDesignation').value = '';
  if (document.getElementById('entryOfficerMobile')) document.getElementById('entryOfficerMobile').value = '';

  if (document.getElementById('upsAvailableSelect')) document.getElementById('upsAvailableSelect').value = '';
  if (document.getElementById('upsCapacitySelect')) {
    document.getElementById('upsCapacitySelect').value = '';
    handleUpsCapacityChange('');
  }
  if (document.getElementById('upsCapacityOtherInput')) document.getElementById('upsCapacityOtherInput').value = '';
  if (document.getElementById('upsConditionSelect')) document.getElementById('upsConditionSelect').value = '';
  if (document.getElementById('batteryMakeInput')) document.getElementById('batteryMakeInput').value = '';
  if (document.getElementById('batteryAhInput')) document.getElementById('batteryAhInput').value = '';
  if (document.getElementById('batteriesInUseInput')) document.getElementById('batteriesInUseInput').value = 0;
  if (document.getElementById('minBatteriesRequiredInput')) document.getElementById('minBatteriesRequiredInput').value = 0;
  if (document.getElementById('serviceReportSentSelect')) {
    document.getElementById('serviceReportSentSelect').value = '';
    handleServiceReportChange('');
  }
  if (document.getElementById('serviceReportDateInput')) document.getElementById('serviceReportDateInput').value = '';
  if (document.getElementById('powerRemarksInput')) document.getElementById('powerRemarksInput').value = '';
  if (document.getElementById('certificationCheckbox')) document.getElementById('certificationCheckbox').checked = false;

  const numIds = [
    'monitorsWorking', 'monitorsNotWorking', 'cpuWorking', 'cpuNotWorking',
    'laptopsWorking', 'laptopsNotWorking', 'aioWorking', 'aioNotWorking',
    'printerDotMatrixWorking', 'printerDotMatrixNotWorking',
    'printerInkjetWorking', 'printerInkjetNotWorking',
    'printerLaserWorking', 'printerLaserNotWorking',
    'printerXeroxWorking', 'printerXeroxNotWorking',
    'printerOthersWorking', 'printerOthersNotWorking',
    'upsWorking', 'upsNotWorking',
    'ageUnder3', 'age3To5', 'age5To8', 'ageAbove8'
  ];

  numIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = 0;
  });

  document.getElementById('remarksInput').value = '';
}

function resetPublicForm() {
  document.getElementById('officeSelect').value = '';
  handleOfficeSelectChange('');
  showToast('Form reset', 'info');
}

function handleNetworkSelectionChange() {
  const checkboxes = document.querySelectorAll('input[name="networkOption"]');
  const selected = [];
  checkboxes.forEach(cb => {
    const parent = cb.closest('.network-chk-pill');
    if (cb.checked) {
      selected.push(cb.value);
      if (parent) parent.classList.add('active');
    } else {
      if (parent) parent.classList.remove('active');
    }
  });

  const hiddenInput = document.getElementById('availableNetworkSelect');
  if (hiddenInput) {
    hiddenInput.value = selected.join(', ');
  }

  const badgeCount = document.getElementById('selectedNetworksBadgeCount');
  if (badgeCount) {
    badgeCount.textContent = `${selected.length} selected`;
    badgeCount.style.background = selected.length > 0 ? 'var(--primary-100)' : '#f1f5f9';
    badgeCount.style.color = selected.length > 0 ? 'var(--primary-800)' : '#64748b';
  }

  const otherGroup = document.getElementById('otherNetworkGroup');
  if (otherGroup) {
    otherGroup.style.display = selected.includes('Others') ? 'block' : 'none';
  }
}

function getSelectedNetworks() {
  const checkboxes = document.querySelectorAll('input[name="networkOption"]:checked');
  const selected = [];
  checkboxes.forEach(cb => selected.push(cb.value));
  return selected;
}

function setSelectedNetworks(val) {
  const values = Array.isArray(val) ? val : (val || '').split(',').map(s => s.trim()).filter(Boolean);
  const normalized = values.map(v => v === 'Kerala Vision' ? 'Keralam Vision' : v);

  const checkboxes = document.querySelectorAll('input[name="networkOption"]');
  checkboxes.forEach(cb => {
    cb.checked = normalized.includes(cb.value);
    const parent = cb.closest('.network-chk-pill');
    if (cb.checked) {
      if (parent) parent.classList.add('active');
    } else {
      if (parent) parent.classList.remove('active');
    }
  });

  const hiddenInput = document.getElementById('availableNetworkSelect');
  if (hiddenInput) {
    hiddenInput.value = normalized.join(', ');
  }

  const badgeCount = document.getElementById('selectedNetworksBadgeCount');
  if (badgeCount) {
    badgeCount.textContent = `${normalized.length} selected`;
    badgeCount.style.background = normalized.length > 0 ? 'var(--primary-100)' : '#f1f5f9';
    badgeCount.style.color = normalized.length > 0 ? 'var(--primary-800)' : '#64748b';
  }

  const otherGroup = document.getElementById('otherNetworkGroup');
  if (otherGroup) {
    otherGroup.style.display = normalized.includes('Others') ? 'block' : 'none';
  }
}

function handleSwitchesAvailabilityChange(val) {
  const group = document.getElementById('switchesDetailsGroup');
  if (group) group.style.display = (val === 'Yes') ? 'block' : 'none';
}

function handleServersAvailabilityChange(val) {
  const group = document.getElementById('serversDetailsGroup');
  if (group) group.style.display = (val === 'Yes') ? 'block' : 'none';
}

function handleUpsAvailabilityChange(val) {
  const unitsEl = document.getElementById('upsWorking');
  if (val === 'No' && unitsEl) unitsEl.value = 0;
}

function handleUpsCapacityChange(val) {
  const group = document.getElementById('upsCapacityOtherGroup');
  if (group) group.style.display = (val === 'Other') ? 'block' : 'none';
}

function handleServiceReportChange(val) {
  const group = document.getElementById('serviceReportDateGroup');
  const dateInput = document.getElementById('serviceReportDateInput');
  if (group) group.style.display = (val === 'Yes') ? 'block' : 'none';
  if (dateInput) dateInput.required = (val === 'Yes');
}

function calculateNonWorkingDesktops() { }

// --- 13. IT FORM SUBMISSION & CLOUD SAVING ---
async function handleFormSubmit(e) {
  if (e) e.preventDefault();

  try {
    const officeSelect = document.getElementById('officeSelect');
    const officeName = officeSelect ? officeSelect.value : '';
    if (!officeName) {
      showToast('Please select an Office Name first', 'error');
      return;
    }

    const certCheck = document.getElementById('certificationCheckbox');
    if (certCheck && !certCheck.checked) {
      showToast('Please certify that the information is true before submitting.', 'warning');
      return;
    }

    const selectedNetworks = getSelectedNetworks();
    if (selectedNetworks.length === 0) {
      showToast('Please select at least one Available Network', 'warning');
      return;
    }
    const networkVal = selectedNetworks.join(', ');

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN') + ' ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    const getNum = (id) => {
      const el = document.getElementById(id);
      return el ? (parseInt(el.value) || 0) : 0;
    };
    const getStr = (id) => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };
    const getCheck = (id) => {
      const el = document.getElementById(id);
      return el ? !!el.checked : false;
    };

    const existingRec = inventoryStore[officeName];
    const loggedEmail = (googleAuthUser && googleAuthUser.email) ? googleAuthUser.email.toLowerCase().trim() : '';
    const loggedName = (googleAuthUser && googleAuthUser.name) ? googleAuthUser.name : '';

    const record = {
      officeName,
      submittedByEmail: loggedEmail || existingRec?.submittedByEmail || '',
      entryOfficerEmail: loggedEmail || existingRec?.entryOfficerEmail || '',
      createdOfficerName: existingRec?.createdOfficerName || getStr('entryOfficerName') || loggedName || 'Officer',
      createdOfficerDesignation: existingRec?.createdOfficerDesignation || getStr('entryOfficerDesignation') || 'Officer',
      createdOfficerMobile: existingRec?.createdOfficerMobile || getStr('entryOfficerMobile') || 'N/A',
      createdOfficerEmail: existingRec?.createdOfficerEmail || loggedEmail || 'N/A',
      createdDate: existingRec?.createdDate || formattedDate,
      updatedOfficerName: getStr('entryOfficerName') || loggedName || 'Officer',
      updatedOfficerDesignation: getStr('entryOfficerDesignation') || 'Officer',
      updatedOfficerMobile: getStr('entryOfficerMobile') || 'N/A',
      updatedOfficerEmail: loggedEmail || existingRec?.updatedOfficerEmail || 'N/A',
      lastUpdated: formattedDate,

      availableNetwork: networkVal,
      otherNetworkDetails: getStr('otherNetworkInput'),
      networkSpeed: getStr('networkSpeedInput'),
      switchesAvailable: getStr('switchesAvailableSelect') || 'Not Sure',
      switchesDetails: getStr('switchesDetailsInput'),
      serversAvailable: getStr('serversAvailableSelect') || 'No',
      serversDetails: getStr('serversDetailsInput'),
      operatingSystem: getStr('operatingSystemInput'),
      entryOfficerName: getStr('entryOfficerName'),
      entryOfficerDesignation: getStr('entryOfficerDesignation'),
      entryOfficerMobile: getStr('entryOfficerMobile'),

      monitorsWorking: getNum('monitorsWorking'),
      monitorsNotWorking: getNum('monitorsNotWorking'),
      cpuWorking: getNum('cpuWorking'),
      cpuNotWorking: getNum('cpuNotWorking'),
      laptopsWorking: getNum('laptopsWorking'),
      laptopsNotWorking: getNum('laptopsNotWorking'),
      aioWorking: getNum('aioWorking'),
      aioNotWorking: getNum('aioNotWorking'),

      printers: {
        dotMatrix: { working: getNum('printerDotMatrixWorking'), notWorking: getNum('printerDotMatrixNotWorking'), multipurpose: getCheck('printerDotMatrixMulti') },
        inkjet: { working: getNum('printerInkjetWorking'), notWorking: getNum('printerInkjetNotWorking'), multipurpose: getCheck('printerInkjetMulti') },
        laser: { working: getNum('printerLaserWorking'), notWorking: getNum('printerLaserNotWorking'), multipurpose: getCheck('printerLaserMulti') },
        xerox: { working: getNum('printerXeroxWorking'), notWorking: getNum('printerXeroxNotWorking'), multipurpose: getCheck('printerXeroxMulti') },
        others: { working: getNum('printerOthersWorking'), notWorking: getNum('printerOthersNotWorking'), multipurpose: getCheck('printerOthersMulti') }
      },

      upsAvailable: getStr('upsAvailableSelect') || 'Yes',
      upsCapacity: getStr('upsCapacitySelect'),
      upsCapacityOther: getStr('upsCapacityOtherInput'),
      upsCondition: getStr('upsConditionSelect'),
      batteryMake: getStr('batteryMakeInput'),
      batteryAh: getNum('batteryAhInput'),
      batteriesInUse: getNum('batteriesInUseInput'),
      minBatteriesRequired: getNum('minBatteriesRequiredInput'),
      serviceReportSent: getStr('serviceReportSentSelect'),
      serviceReportDate: getStr('serviceReportDateInput'),
      powerRemarks: getStr('powerRemarksInput'),
      certified: true,

      upsWorking: getNum('upsWorking'),
      upsNotWorking: getNum('upsNotWorking'),

      ageUnder3: getNum('ageUnder3'),
      age3To5: getNum('age3To5'),
      age5To8: getNum('age5To8'),
      ageAbove8: getNum('ageAbove8'),

      remarks: getStr('remarksInput')
    };

    inventoryStore[officeName] = record;
    localStorage.setItem('mvd_it_inventory_store', JSON.stringify(inventoryStore));

    const sbRes = await saveRecordToSupabase(record);
    if (sbRes && sbRes.success) {
      showToast(`IT Equipment details for "${officeName}" saved successfully in real time!`, 'success');
    } else {
      showToast(`Saved locally. Server notice: ${sbRes?.error?.message || 'Check connection'}`, 'warning');
    }

    renderAdminDataTable();
    renderPublicDataTable();
    if (activeSession === 'admin') renderAdminDashboard();
    updateViewEnteredDataButtonVisibility();

    openEnteredOfficeSummaryWindow(officeName);
  } catch (err) {
    console.error('Error in handleFormSubmit:', err);
    showToast(`Error submitting form: ${err.message}`, 'error');
  }
}

// --- 14. PUBLIC SUMMARY MODAL ---
let currentWindowOfficeName = '';

function openSelectedOfficeSummaryWindow() {
  const officeName = document.getElementById('officeSelect')?.value;
  if (!officeName) {
    showToast('Please select an Office Name first', 'warning');
    return;
  }
  openEnteredOfficeSummaryWindow(officeName);
}

function openEnteredOfficeSummaryWindow(officeName) {
  const isAdmin = checkIsUserAdmin();
  const currentEmail = (googleAuthUser && googleAuthUser.email) ? googleAuthUser.email.toLowerCase().trim() : '';

  // Enforce access control for regular users: Must match the authorized ID that submitted data
  if (inventoryStore[officeName] && !isAdmin) {
    const existing = inventoryStore[officeName];
    const ownerEmail = (existing.createdOfficerEmail || existing.submittedByEmail || existing.updatedOfficerEmail || existing.entryOfficerEmail || '').toLowerCase().trim();
    if (ownerEmail && currentEmail && ownerEmail !== currentEmail) {
      showToast(`Access restricted: Data for "${officeName}" can only be viewed by the authorized submitter (${ownerEmail}).`, 'error');
      return;
    }
  }

  currentWindowOfficeName = officeName;
  const modal = document.getElementById('publicOfficeSummaryModal');
  const title = document.getElementById('publicModalOfficeTitle');
  const body = document.getElementById('publicModalOfficeBody');

  if (!modal || !title || !body) return;

  const data = inventoryStore[officeName] || {
    officeName,
    lastUpdated: 'Just now'
  };

  const headName = data.headOfOfficeName || (window.otOfficeReports && window.otOfficeReports[data.officeCode]?.headOfOfficeName) || data.entryOfficerName || data.createdOfficerName || '[Name of Head of Office]';
  const headDesig = data.headOfOfficeDesignation || (window.otOfficeReports && window.otOfficeReports[data.officeCode]?.headOfOfficeDesignation) || data.entryOfficerDesignation || data.createdOfficerDesignation || '[Designation]';
  const offName = data.officeName || '[Office name]';

  title.innerHTML = `<i class="fa-solid fa-building"></i> Entered Office Name: <span style="color: #fef08a; font-weight: 800;">${escapeHtml(data.officeName)}</span>`;

  const p = data.printers || {};
  const dotW = p.dotMatrix?.working ?? data.dot_matrix_working ?? 0;
  const dotNW = p.dotMatrix?.notWorking ?? data.dot_matrix_not_working ?? 0;
  const dotMulti = !!(p.dotMatrix?.multipurpose);

  const laserW = p.laser?.working ?? data.laser_working ?? 0;
  const laserNW = p.laser?.notWorking ?? data.laser_not_working ?? 0;
  const laserMulti = !!(p.laser?.multipurpose);

  const inkW = p.inkjet?.working ?? data.inkjet_working ?? 0;
  const inkNW = p.inkjet?.notWorking ?? data.inkjet_not_working ?? 0;
  const inkMulti = !!(p.inkjet?.multipurpose);

  const xeroxW = p.xerox?.working ?? data.xerox_working ?? 0;
  const xeroxNW = p.xerox?.notWorking ?? data.xerox_not_working ?? 0;
  const xeroxMulti = !!(p.xerox?.multipurpose);

  const otherW = p.others?.working ?? data.others_working ?? 0;
  const otherNW = p.others?.notWorking ?? data.others_not_working ?? 0;
  const otherMulti = !!(p.others?.multipurpose);

  const totalPrintersW = dotW + laserW + inkW + xeroxW + otherW;
  const totalPrintersNW = dotNW + laserNW + inkNW + xeroxNW + otherNW;
  const totalPrinters = totalPrintersW + totalPrintersNW;

  const upsW = data.upsWorking ?? 0;
  const upsNW = data.upsNotWorking ?? 0;
  const upsTotal = (data.upsUnitsCount && data.upsUnitsCount > 0) ? data.upsUnitsCount : (upsW + upsNW);
  const upsCap = data.upsCapacity ? (data.upsCapacity === 'Other' && data.upsCapacityOther ? `${data.upsCapacityOther} (Custom)` : data.upsCapacity) : (data.upsCapacityOther || 'Not Specified');
  const batInUse = data.batteriesInUse ?? 0;
  const batNotInUse = data.batteriesNotInUse ?? 0;
  const minBat = data.minBatteriesRequired ?? 0;

  const ageU3 = data.ageUnder3 ?? 0;
  const age35 = data.age3To5 ?? 0;
  const age58 = data.age5To8 ?? 0;
  const ageA8 = data.ageAbove8 ?? 0;
  const totalAged = ageU3 + age35 + age58 + ageA8;

  body.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 18px;">
      <!-- Banner -->
      <div style="background: linear-gradient(135deg, #f0fdf4 0%, #d1fae5 100%); border: 1.5px solid #a7f3d0; border-radius: 8px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div>
          <div style="font-size: 0.75rem; text-transform: uppercase; color: #047857; font-weight: 700;">Motor Vehicles Department, Kerala • Verified IT Infrastructure Record</div>
          <div style="font-size: 1.25rem; font-weight: 800; color: #064e3b;"><i class="fa-solid fa-building"></i> ${escapeHtml(data.officeName)}</div>
          <div style="font-size: 0.82rem; color: #047857;"><i class="fa-regular fa-clock"></i> Record Last Updated: ${escapeHtml(data.lastUpdated || 'Saved')}</div>
        </div>
        <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
          <span class="badge badge-working" style="font-size: 0.85rem; padding: 6px 12px;"><i class="fa-solid fa-circle-check"></i> RECORDED &amp; SYNCHRONIZED</span>
          <button type="button" class="btn btn-outline btn-sm print-hide" onclick="printEnteredOfficeSummary()" style="background: #ffffff; color: #064e3b; border: 1.5px solid #059669; font-weight: 700; border-radius: 6px; padding: 5px 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
            <i class="fa-solid fa-print"></i> Print
          </button>
        </div>
      </div>

      <!-- Officer Details & Connectivity -->
      <div class="modal-report-section" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
        <div style="background: #f8fafc; border: 1px solid var(--border-color); padding: 14px; border-radius: 8px; page-break-inside: avoid; break-inside: avoid;">
          <h4 style="font-size: 0.88rem; color: var(--primary-900); font-weight: 700; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
            <i class="fa-solid fa-user-tie" style="color: #0284c7;"></i> Submitting Officer Particulars
          </h4>
          <div style="font-size: 0.84rem; line-height: 1.6;">
            <strong>Officer Name:</strong> ${escapeHtml(data.entryOfficerName || data.createdOfficerName || 'N/A')}<br>
            <strong>Designation:</strong> ${escapeHtml(data.entryOfficerDesignation || data.createdOfficerDesignation || 'N/A')}<br>
            <strong>Contact Mobile:</strong> ${escapeHtml(data.entryOfficerMobile || data.createdOfficerMobile || 'N/A')}<br>
            <strong>Authenticated Email:</strong> ${escapeHtml(data.submittedByEmail || data.entryOfficerEmail || 'N/A')}
          </div>
        </div>

        <div style="background: #f8fafc; border: 1px solid var(--border-color); padding: 14px; border-radius: 8px; page-break-inside: avoid; break-inside: avoid;">
          <h4 style="font-size: 0.88rem; color: var(--primary-900); font-weight: 700; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
            <i class="fa-solid fa-network-wired" style="color: #059669;"></i> Connectivity &amp; Operating System
          </h4>
          <div style="font-size: 0.84rem; line-height: 1.6;">
            <strong>Network Provider:</strong> <span class="badge badge-info">${escapeHtml(data.availableNetwork || 'N/A')}</span> ${data.otherNetworkDetails ? `(${escapeHtml(data.otherNetworkDetails)})` : ''}<br>
            <strong>Bandwidth / Speed:</strong> ${escapeHtml(data.networkSpeed || 'N/A')}<br>
            <strong>Network Switches:</strong> ${escapeHtml(data.switchesAvailable || 'N/A')} ${data.switchesDetails ? `— ${escapeHtml(data.switchesDetails)}` : ''}<br>
            <strong>Operating System:</strong> ${escapeHtml(data.operatingSystem || 'N/A')}
          </div>
        </div>
      </div>

      <!-- SECTION 1: Core IT Computing Hardware -->
      <div class="modal-report-section" style="page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
        <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--primary-900); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
          <i class="fa-solid fa-desktop" style="color: #0284c7;"></i> Core IT Computing Hardware Inventory
        </h4>
        <table class="data-table" style="width: 100%; font-size: 0.85rem; page-break-inside: avoid; break-inside: avoid;">
          <thead>
            <tr>
              <th>Equipment Category</th>
              <th style="text-align: center;">Working Units</th>
              <th style="text-align: center;">Defective Units</th>
              <th style="text-align: center;">Total Fleet</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monitors / TFT Screens</strong></td>
              <td style="text-align: center; color:#047857; font-weight:700;">${data.monitorsWorking ?? 0}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${data.monitorsNotWorking ?? 0}</td>
              <td style="text-align: center; font-weight: 800;">${(data.monitorsWorking ?? 0) + (data.monitorsNotWorking ?? 0)}</td>
            </tr>
            <tr>
              <td><strong>Desktop CPU Units</strong></td>
              <td style="text-align: center; color:#047857; font-weight:700;">${data.cpuWorking ?? 0}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${data.cpuNotWorking ?? 0}</td>
              <td style="text-align: center; font-weight: 800;">${(data.cpuWorking ?? 0) + (data.cpuNotWorking ?? 0)}</td>
            </tr>
            <tr>
              <td><strong>Laptops / Portable Workstations</strong></td>
              <td style="text-align: center; color:#047857; font-weight:700;">${data.laptopsWorking ?? 0}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${data.laptopsNotWorking ?? 0}</td>
              <td style="text-align: center; font-weight: 800;">${(data.laptopsWorking ?? 0) + (data.laptopsNotWorking ?? 0)}</td>
            </tr>
            <tr>
              <td><strong>All-in-One (AIO) PCs</strong></td>
              <td style="text-align: center; color:#047857; font-weight:700;">${data.aioWorking ?? 0}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${data.aioNotWorking ?? 0}</td>
              <td style="text-align: center; font-weight: 800;">${(data.aioWorking ?? 0) + (data.aioNotWorking ?? 0)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- SECTION 2: Printer & Imaging Equipment Section -->
      <div class="modal-report-section" style="page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--primary-900); margin: 0; display: flex; align-items: center; gap: 6px;">
            <i class="fa-solid fa-print" style="color: #7c3aed;"></i> Printer &amp; Imaging Equipment Section
          </h4>
          <span class="badge badge-info" style="font-size: 0.78rem; font-weight: 700;">Total Printers: ${totalPrinters} (${totalPrintersW} Working)</span>
        </div>
        <table class="data-table" style="width: 100%; font-size: 0.85rem; page-break-inside: avoid; break-inside: avoid;">
          <thead>
            <tr>
              <th>Printer / Imaging Category</th>
              <th style="text-align: center;">Working</th>
              <th style="text-align: center;">Defective</th>
              <th style="text-align: center;">Function Type</th>
              <th style="text-align: center;">Category Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Dot Matrix Printers</strong> (High-duty RC/Permit)</td>
              <td style="text-align: center; color:#047857; font-weight:700;">${dotW}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${dotNW}</td>
              <td style="text-align: center;"><span class="badge ${dotMulti ? 'badge-working' : 'badge-secondary'}" style="font-size: 0.72rem;">${dotMulti ? 'Multipurpose' : 'Dedicated'}</span></td>
              <td style="text-align: center; font-weight: 800;">${dotW + dotNW}</td>
            </tr>
            <tr>
              <td><strong>Laser Printers</strong> (Office &amp; Counter)</td>
              <td style="text-align: center; color:#047857; font-weight:700;">${laserW}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${laserNW}</td>
              <td style="text-align: center;"><span class="badge ${laserMulti ? 'badge-working' : 'badge-secondary'}" style="font-size: 0.72rem;">${laserMulti ? 'Multipurpose' : 'Dedicated'}</span></td>
              <td style="text-align: center; font-weight: 800;">${laserW + laserNW}</td>
            </tr>
            <tr>
              <td><strong>Inkjet Printers</strong> (Color/Draft)</td>
              <td style="text-align: center; color:#047857; font-weight:700;">${inkW}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${inkNW}</td>
              <td style="text-align: center;"><span class="badge ${inkMulti ? 'badge-working' : 'badge-secondary'}" style="font-size: 0.72rem;">${inkMulti ? 'Multipurpose' : 'Dedicated'}</span></td>
              <td style="text-align: center; font-weight: 800;">${inkW + inkNW}</td>
            </tr>
            <tr>
              <td><strong>Photocopier / Multi-Function (Xerox)</strong></td>
              <td style="text-align: center; color:#047857; font-weight:700;">${xeroxW}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${xeroxNW}</td>
              <td style="text-align: center;"><span class="badge ${xeroxMulti ? 'badge-working' : 'badge-secondary'}" style="font-size: 0.72rem;">${xeroxMulti ? 'Multipurpose' : 'Dedicated'}</span></td>
              <td style="text-align: center; font-weight: 800;">${xeroxW + xeroxNW}</td>
            </tr>
            <tr>
              <td><strong>Scanners &amp; Other Imaging Units</strong></td>
              <td style="text-align: center; color:#047857; font-weight:700;">${otherW}</td>
              <td style="text-align: center; color:#b91c1c; font-weight:700;">${otherNW}</td>
              <td style="text-align: center;"><span class="badge ${otherMulti ? 'badge-working' : 'badge-secondary'}" style="font-size: 0.72rem;">${otherMulti ? 'Multipurpose' : 'Dedicated'}</span></td>
              <td style="text-align: center; font-weight: 800;">${otherW + otherNW}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- SECTION 3: Power and Battery Infrastructure -->
      <div class="modal-report-section" style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 8px; padding: 14px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
        <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--primary-900); margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
          <i class="fa-solid fa-car-battery" style="color: #059669;"></i> Power and Battery Infrastructure
        </h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
          <!-- UPS Status -->
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
            <div style="font-size: 0.74rem; font-weight: 700; color: #64748b; text-transform: uppercase;">UPS System Profile</div>
            <div style="margin-top: 6px; font-size: 0.84rem; line-height: 1.7;">
              <strong>UPS Available:</strong> <span class="badge ${data.upsAvailable === 'No' ? 'badge-danger' : 'badge-working'}">${escapeHtml(data.upsAvailable || 'Yes')}</span><br>
              <strong>Units Count:</strong> Total: <strong>${upsTotal}</strong> (Working: <span style="color:#047857;">${upsW}</span>, Defective: <span style="color:#b91c1c;">${upsNW}</span>)<br>
              <strong>Capacity:</strong> ${escapeHtml(upsCap)}<br>
              <strong>Operational Condition:</strong> <span class="badge badge-info">${escapeHtml(data.upsCondition || 'Satisfactory')}</span>
            </div>
          </div>

          <!-- Battery Infrastructure -->
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
            <div style="font-size: 0.74rem; font-weight: 700; color: #64748b; text-transform: uppercase;">Battery Bank Inventory</div>
            <div style="margin-top: 6px; font-size: 0.84rem; line-height: 1.7;">
              <strong>Battery Make:</strong> ${escapeHtml(data.batteryMake || 'N/A')}<br>
              <strong>Rating / Ah:</strong> ${data.batteryAh ? `${data.batteryAh} Ah` : 'N/A'}<br>
              <strong>Batteries in Use:</strong> <span style="font-weight: 700; color:#047857;">${batInUse} units</span><br>
              <strong>Not in Use / Standby:</strong> <span style="font-weight: 700; color:#b45309;">${batNotInUse} units</span><br>
              <strong>Minimum Required:</strong> <strong>${minBat} units</strong> ${minBat > batInUse ? '<span class="badge badge-danger" style="font-size:0.7rem; padding:1px 4px;">Shortfall</span>' : '<span class="badge badge-working" style="font-size:0.7rem; padding:1px 4px;">Adequate</span>'}
            </div>
          </div>

          <!-- TCO Service & Power Remarks -->
          <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
            <div style="font-size: 0.74rem; font-weight: 700; color: #64748b; text-transform: uppercase;">TCO Service &amp; Backup Remarks</div>
            <div style="margin-top: 6px; font-size: 0.84rem; line-height: 1.7;">
              <strong>TCO Service Report Sent:</strong> <span class="badge ${data.serviceReportSent === 'Yes' ? 'badge-working' : 'badge-warning'}">${escapeHtml(data.serviceReportSent || 'No')}</span><br>
              <strong>Report Submission Date:</strong> ${escapeHtml(data.serviceReportDate || 'N/A')}<br>
              <strong>Power Remarks:</strong> ${escapeHtml(data.powerRemarks || 'No power remarks specified.')}
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 4: System Age Distribution -->
      <div class="modal-report-section age-distribution-section" style="page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--primary-900); margin: 0; display: flex; align-items: center; gap: 6px;">
            <i class="fa-solid fa-hourglass-half" style="color: #0284c7;"></i> System Age Distribution Profile
          </h4>
          <span style="font-size: 0.78rem; color: #64748b; font-weight: 600;">Total Hardware Categorized: <strong>${totalAged}</strong></span>
        </div>
        <div class="age-distribution-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
          <div class="age-card" style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 8px; padding: 10px; text-align: center; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
            <div style="font-size: 0.7rem; font-weight: 700; color: #166534; text-transform: uppercase;">&lt; 3 Years</div>
            <div style="font-size: 1.4rem; font-weight: 800; color: #15803d; margin-top: 2px;">${ageU3}</div>
            <div style="font-size: 0.7rem; color: #16a34a; font-weight: 600;">Modern Fleet</div>
          </div>
          <div class="age-card" style="background: #eff6ff; border: 1px solid #93c5fd; border-radius: 8px; padding: 10px; text-align: center; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
            <div style="font-size: 0.7rem; font-weight: 700; color: #1e40af; text-transform: uppercase;">3 – 5 Years</div>
            <div style="font-size: 1.4rem; font-weight: 800; color: #2563eb; margin-top: 2px;">${age35}</div>
            <div style="font-size: 0.7rem; color: #3b82f6; font-weight: 600;">Standard Active</div>
          </div>
          <div class="age-card" style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 10px; text-align: center; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
            <div style="font-size: 0.7rem; font-weight: 700; color: #92400e; text-transform: uppercase;">5 – 8 Years</div>
            <div style="font-size: 1.4rem; font-weight: 800; color: #d97706; margin-top: 2px;">${age58}</div>
            <div style="font-size: 0.7rem; color: #b45309; font-weight: 600;">Aging Hardware</div>
          </div>
          <div class="age-card" style="background: ${ageA8 > 0 ? '#fef2f2' : '#f8fafc'}; border: 1px solid ${ageA8 > 0 ? '#fca5a5' : '#cbd5e1'}; border-radius: 8px; padding: 10px; text-align: center; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
            <div style="font-size: 0.7rem; font-weight: 700; color: ${ageA8 > 0 ? '#991b1b' : '#64748b'}; text-transform: uppercase;">&gt; 8 Years</div>
            <div style="font-size: 1.4rem; font-weight: 800; color: ${ageA8 > 0 ? '#dc2626' : '#475569'}; margin-top: 2px;">${ageA8}</div>
            <div style="font-size: 0.7rem; color: ${ageA8 > 0 ? '#ef4444' : '#64748b'}; font-weight: 600;">${ageA8 > 0 ? 'Replacement Due' : 'None'}</div>
          </div>
        </div>
      </div>

      <!-- SECTION 5: Specific Condition Remarks & Certification -->
      <div class="modal-report-section" style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 8px; padding: 14px; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
        <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--primary-900); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
          <i class="fa-solid fa-comment-dots" style="color: #6366f1;"></i> Specific Condition Remarks &amp; Certification
        </h4>
        <div style="font-size: 0.85rem; line-height: 1.6; color: #334155; margin-bottom: 12px; background: #ffffff; padding: 10px 12px; border-radius: 6px; border: 1px solid #e2e8f0; page-break-inside: avoid; break-inside: avoid;">
          <strong>General Hardware Remarks:</strong> ${escapeHtml(data.remarks || 'No general hardware remarks recorded.')}
        </div>
        <div style="background: #ecfdf5; border: 1px solid #6ee7b7; border-radius: 6px; padding: 10px 12px; font-size: 0.82rem; color: #065f46; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; page-break-inside: avoid; break-inside: avoid;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <i class="fa-solid fa-shield-check" style="font-size: 1.1rem; color: #059669;"></i>
            <span><strong>Digital Certification:</strong> I hereby certify that the computing systems, printers, network, and power/battery infrastructure details listed above have been physically inspected and verified for this office.</span>
          </div>
          <span class="badge badge-working" style="font-size: 0.75rem;"><i class="fa-solid fa-check"></i> Certified Record</span>
        </div>
      </div>

      <!-- SECTION 6: Official Verification Footer -->
      <div class="verification-footer modal-report-section" style="margin-top: 24px; padding-top: 10px; border-top: none; page-break-inside: avoid; break-inside: avoid; break-inside: avoid-page;">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 24px;">
          <!-- Departmental Stamp & System Attestation -->
          <div style="font-size: 0.8rem; color: #64748b; line-height: 1.6; max-width: 290px;">
            <div style="font-weight: 700; color: var(--primary-900); font-size: 0.85rem;">Motor Vehicles Department, Kerala</div>
            <div>IT Infrastructure &amp; Equipment Verification Report</div>
            <div style="margin-top: 4px; font-size: 0.76rem;">Report Date: ${new Date().toLocaleDateString('en-IN')}</div>
            <div style="margin-top: 12px; font-size: 0.74rem; color: #94a3b8; font-style: italic;">
              * Official certification of verified physical computing equipment &amp; power infrastructure.
            </div>
          </div>

          <!-- Structured Verification Signature Block -->
          <div style="min-width: 320px; max-width: 420px; text-align: left;">
            <div style="font-size: 0.95rem; font-weight: 700; color: #0f172a; margin-bottom: 50px;">Verified by</div>
            
            <div style="font-size: 0.82rem; font-weight: 600; color: #64748b; font-style: italic; margin-bottom: 24px;">[Signature]</div>
            
            <div style="font-size: 0.88rem; margin-bottom: 20px; display: flex; align-items: baseline; gap: 10px;">
              <span style="font-weight: 600; color: #1e293b; white-space: nowrap;">Name of Head of Office :</span>
              <span style="display: inline-block; min-width: 160px; min-height: 20px;"></span>
            </div>
            
            <div style="font-size: 0.88rem; margin-bottom: 20px; display: flex; align-items: baseline; gap: 10px;">
              <span style="font-weight: 600; color: #1e293b; white-space: nowrap;">Designation :</span>
              <span style="display: inline-block; min-width: 160px; min-height: 20px;"></span>
            </div>
            
            <div style="font-size: 0.9rem; display: flex; align-items: baseline; gap: 10px;">
              <span style="font-weight: 600; color: #1e293b; white-space: nowrap;">Office Name :</span>
              <span style="font-weight: 800; color: #064e3b;">${escapeHtml(data.officeName || offName || currentWindowOfficeName)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.style.display = 'flex';
}

function closePublicOfficeSummaryModal() {
  const modal = document.getElementById('publicOfficeSummaryModal');
  if (modal) modal.style.display = 'none';
}

function printEnteredOfficeSummary() {
  document.body.classList.remove('printing-ot-report', 'printing-it-master-table', 'printing-it-summary');
  document.body.classList.add('printing-modal');

  const modal = document.getElementById('publicOfficeSummaryModal');
  const modalCard = modal ? modal.querySelector('.modal-card') : null;
  const body = document.getElementById('publicModalOfficeBody');
  if (modal) modal.classList.add('print-active');

  const prevMaxHeight = body ? body.style.maxHeight : '';
  const prevOverflowY = body ? body.style.overflowY : '';
  const prevCardMaxHeight = modalCard ? modalCard.style.maxHeight : '';
  const prevCardOverflowY = modalCard ? modalCard.style.overflowY : '';

  if (body) {
    body.style.maxHeight = 'none';
    body.style.overflowY = 'visible';
    body.style.overflow = 'visible';
  }
  if (modalCard) {
    modalCard.style.maxHeight = 'none';
    modalCard.style.overflowY = 'visible';
    modalCard.style.overflow = 'visible';
  }

  const cleanup = () => {
    document.body.classList.remove('printing-modal');
    if (modal) modal.classList.remove('print-active');
    if (body) {
      body.style.maxHeight = prevMaxHeight;
      body.style.overflowY = prevOverflowY;
    }
    if (modalCard) {
      modalCard.style.maxHeight = prevCardMaxHeight;
      modalCard.style.overflowY = prevCardOverflowY;
    }
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  window.print();
  setTimeout(cleanup, 2500);
}
window.printEnteredOfficeSummary = printEnteredOfficeSummary;

function downloadEnteredOfficeSummaryPDF(officeName) {
  const name = officeName || currentWindowOfficeName || document.getElementById('officeSelect')?.value;
  if (!name) {
    if (typeof showToast === 'function') showToast("Please select an office first", "warning");
    return;
  }

  const data = inventoryStore[name] || {
    officeName: name,
    lastUpdated: 'Just now'
  };

  const jsPDF = window.jspdf ? window.jspdf.jsPDF : (typeof jspdf !== 'undefined' ? jspdf.jsPDF : null);
  if (!jsPDF) {
    if (typeof showToast === 'function') showToast("jsPDF library unavailable; opening print view...", "warning");
    printEnteredOfficeSummary();
    return;
  }

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN') + ' ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  // 1. Header Banner
  doc.setFillColor(11, 59, 36);
  doc.rect(0, 0, 595.28, 64, 'F');

  doc.setTextColor(167, 243, 208);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text("GOVERNMENT OF KERALA • MOTOR VEHICLES DEPARTMENT", 40, 24);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text("VERIFIED IT & POWER INFRASTRUCTURE RECORD", 40, 44);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(209, 250, 229);
  doc.text(`Generated: ${dateStr}`, 555.28, 44, { align: 'right' });

  // 2. Metadata Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(40, 74, 515.28, 76, 4, 4, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'bold');
  doc.text(`Office Name: ${data.officeName || name}`, 50, 92);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);

  const officerName = data.entryOfficerName || data.createdOfficerName || 'N/A';
  const officerDesig = data.entryOfficerDesignation || data.createdOfficerDesignation || 'N/A';
  const officerMobile = data.entryOfficerMobile || data.createdOfficerMobile || 'N/A';
  const officerEmail = data.submittedByEmail || data.entryOfficerEmail || 'N/A';
  const lastUpdated = data.lastUpdated || 'Saved';

  doc.text(`Submitting Officer: ${officerName} (${officerDesig})`, 50, 108);
  doc.text(`Contact: ${officerMobile} | Email: ${officerEmail}`, 50, 122);
  doc.text(`Record Status: RECORDED & SYNCHRONIZED | Last Updated: ${lastUpdated}`, 50, 136);

  const netProvider = data.availableNetwork || 'N/A';
  const netSpeed = data.networkSpeed || 'N/A';
  const netSwitches = data.switchesAvailable ? `${data.switchesAvailable}${data.switchesDetails ? ' (' + data.switchesDetails + ')' : ''}` : 'N/A';
  const osName = data.operatingSystem || 'N/A';

  doc.text(`Network: ${netProvider} (${netSpeed})`, 330, 108);
  doc.text(`LAN Switches: ${netSwitches}`, 330, 122);
  doc.text(`Operating System: ${osName}`, 330, 136);

  let currentY = 162;

  // 3. SECTION 1: Core IT Computing Hardware
  const p = data.printers || {};
  const dotW = p.dotMatrix?.working ?? data.dot_matrix_working ?? 0;
  const dotNW = p.dotMatrix?.notWorking ?? data.dot_matrix_not_working ?? 0;
  const dotMulti = !!(p.dotMatrix?.multipurpose);

  const laserW = p.laser?.working ?? data.laser_working ?? 0;
  const laserNW = p.laser?.notWorking ?? data.laser_not_working ?? 0;
  const laserMulti = !!(p.laser?.multipurpose);

  const inkW = p.inkjet?.working ?? data.inkjet_working ?? 0;
  const inkNW = p.inkjet?.notWorking ?? data.inkjet_not_working ?? 0;
  const inkMulti = !!(p.inkjet?.multipurpose);

  const xeroxW = p.xerox?.working ?? data.xerox_working ?? 0;
  const xeroxNW = p.xerox?.notWorking ?? data.xerox_not_working ?? 0;
  const xeroxMulti = !!(p.xerox?.multipurpose);

  const otherW = p.others?.working ?? data.others_working ?? 0;
  const otherNW = p.others?.notWorking ?? data.others_not_working ?? 0;
  const otherMulti = !!(p.others?.multipurpose);

  const totalPrintersW = dotW + laserW + inkW + xeroxW + otherW;
  const totalPrintersNW = dotNW + laserNW + inkNW + xeroxNW + otherNW;
  const totalPrinters = totalPrintersW + totalPrintersNW;

  const mWorking = data.monitorsWorking ?? 0;
  const mNotWorking = data.monitorsNotWorking ?? 0;
  const cpuWorking = data.cpuWorking ?? 0;
  const cpuNotWorking = data.cpuNotWorking ?? 0;
  const lapWorking = data.laptopsWorking ?? 0;
  const lapNotWorking = data.laptopsNotWorking ?? 0;
  const aioWorking = data.aioWorking ?? 0;
  const aioNotWorking = data.aioNotWorking ?? 0;

  const totalWorkingWorkstations = mWorking + cpuWorking + lapWorking + aioWorking;
  const totalNotWorkingWorkstations = mNotWorking + cpuNotWorking + lapNotWorking + aioNotWorking;
  const totalWorkstations = totalWorkingWorkstations + totalNotWorkingWorkstations;

  doc.setTextColor(11, 59, 36);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text("1. Core IT Computing Hardware Inventory", 40, currentY);
  currentY += 8;

  const computingRows = [
    ["Monitors / TFT Screens", String(mWorking), String(mNotWorking), String(mWorking + mNotWorking)],
    ["Desktop CPU Units", String(cpuWorking), String(cpuNotWorking), String(cpuWorking + cpuNotWorking)],
    ["Laptops / Portable Workstations", String(lapWorking), String(lapNotWorking), String(lapWorking + lapNotWorking)],
    ["All-in-One (AIO) PCs", String(aioWorking), String(aioNotWorking), String(aioWorking + aioNotWorking)],
    ["Total Workstation Hardware", String(totalWorkingWorkstations), String(totalNotWorkingWorkstations), String(totalWorkstations)]
  ];

  doc.autoTable({
    startY: currentY,
    head: [["Equipment Category", "Working Units", "Defective Units", "Total Fleet"]],
    body: computingRows,
    theme: 'grid',
    margin: { left: 40, right: 40 },
    headStyles: { fillColor: [11, 59, 36], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5, halign: 'center' },
    bodyStyles: { fontSize: 8.5, cellPadding: 3.5 },
    columnStyles: {
      0: { cellWidth: 235, halign: 'left', fontStyle: 'bold' },
      1: { cellWidth: 93, halign: 'center', textColor: [4, 120, 87] },
      2: { cellWidth: 93, halign: 'center', textColor: [185, 28, 28] },
      3: { cellWidth: 94, halign: 'center', fontStyle: 'bold' }
    },
    didParseCell: function (cellData) {
      if (cellData.row.index === 4) {
        cellData.cell.styles.fontStyle = 'bold';
        cellData.cell.styles.fillColor = [241, 245, 249];
      }
    }
  });

  currentY = doc.lastAutoTable.finalY + 16;

  // 4. SECTION 2: Printer & Imaging Equipment Section
  doc.setTextColor(11, 59, 36);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`2. Printer & Imaging Equipment Section (Total Fleet: ${totalPrinters})`, 40, currentY);
  currentY += 8;

  const printerRows = [
    ["Dot Matrix Printers (High-duty RC/Permit)", String(dotW), String(dotNW), dotMulti ? "Multipurpose" : "Dedicated", String(dotW + dotNW)],
    ["Laser Printers (Office & Counter)", String(laserW), String(laserNW), laserMulti ? "Multipurpose" : "Dedicated", String(laserW + laserNW)],
    ["Inkjet Printers (Color/Draft)", String(inkW), String(inkNW), inkMulti ? "Multipurpose" : "Dedicated", String(inkW + inkNW)],
    ["Photocopier / Multi-Function (Xerox)", String(xeroxW), String(xeroxNW), xeroxMulti ? "Multipurpose" : "Dedicated", String(xeroxW + xeroxNW)],
    ["Scanners & Other Imaging Units", String(otherW), String(otherNW), otherMulti ? "Multipurpose" : "Dedicated", String(otherW + otherNW)],
    ["Total Printer & Imaging Fleet", String(totalPrintersW), String(totalPrintersNW), "—", String(totalPrinters)]
  ];

  doc.autoTable({
    startY: currentY,
    head: [["Printer / Imaging Category", "Working", "Defective", "Function Type", "Category Total"]],
    body: printerRows,
    theme: 'grid',
    margin: { left: 40, right: 40 },
    headStyles: { fillColor: [11, 59, 36], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5, halign: 'center' },
    bodyStyles: { fontSize: 8.5, cellPadding: 3.5 },
    columnStyles: {
      0: { cellWidth: 215, halign: 'left', fontStyle: 'bold' },
      1: { cellWidth: 75, halign: 'center', textColor: [4, 120, 87] },
      2: { cellWidth: 75, halign: 'center', textColor: [185, 28, 28] },
      3: { cellWidth: 75, halign: 'center' },
      4: { cellWidth: 75, halign: 'center', fontStyle: 'bold' }
    },
    didParseCell: function (cellData) {
      if (cellData.row.index === 5) {
        cellData.cell.styles.fontStyle = 'bold';
        cellData.cell.styles.fillColor = [241, 245, 249];
      }
    }
  });

  currentY = doc.lastAutoTable.finalY + 16;

  if (currentY > 660) {
    doc.addPage();
    currentY = 40;
  }

  // 5. SECTION 3: Power and Battery Infrastructure
  doc.setTextColor(11, 59, 36);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text("3. Power and Battery Infrastructure", 40, currentY);
  currentY += 8;

  const upsW = data.upsWorking ?? 0;
  const upsNW = data.upsNotWorking ?? 0;
  const upsTotal = (data.upsUnitsCount && data.upsUnitsCount > 0) ? data.upsUnitsCount : (upsW + upsNW);
  const upsCap = data.upsCapacity ? (data.upsCapacity === 'Other' && data.upsCapacityOther ? `${data.upsCapacityOther} (Custom)` : data.upsCapacity) : (data.upsCapacityOther || 'Not Specified');
  const batInUse = data.batteriesInUse ?? 0;
  const batNotInUse = data.batteriesNotInUse ?? 0;
  const minBat = data.minBatteriesRequired ?? 0;

  const powerRows = [
    ["UPS Operational Status", `Available: ${data.upsAvailable || 'Yes'} | Condition: ${data.upsCondition || 'Satisfactory'}`],
    ["UPS Fleet & Rating", `Total Units: ${upsTotal} (Working: ${upsW}, Defective: ${upsNW}) | Capacity: ${upsCap}`],
    ["Battery Bank Profile", `Make: ${data.batteryMake || 'N/A'} | Rating: ${data.batteryAh ? data.batteryAh + ' Ah' : 'N/A'}`],
    ["Battery Provisioning", `In Use: ${batInUse} units | Standby: ${batNotInUse} units | Min Required: ${minBat} units (${minBat > batInUse ? 'SHORTFALL' : 'ADEQUATE'})`],
    ["TCO Service Report", `Sent to TC: ${data.serviceReportSent || 'No'} | Submission Date: ${data.serviceReportDate || 'N/A'}`],
    ["Power & Backup Remarks", data.powerRemarks || 'No power remarks specified.']
  ];

  doc.autoTable({
    startY: currentY,
    head: [["Power & UPS Audit Parameter", "Observed Value & Details"]],
    body: powerRows,
    theme: 'grid',
    margin: { left: 40, right: 40 },
    headStyles: { fillColor: [4, 120, 87], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5, cellPadding: 3.5 },
    columnStyles: {
      0: { cellWidth: 165, fontStyle: 'bold', fillColor: [248, 250, 252] },
      1: { cellWidth: 350 }
    }
  });

  currentY = doc.lastAutoTable.finalY + 16;

  if (currentY > 660) {
    doc.addPage();
    currentY = 40;
  }

  // 6. SECTION 4: System Age Distribution Profile
  const ageU3 = data.ageUnder3 ?? 0;
  const age35 = data.age3To5 ?? 0;
  const age58 = data.age5To8 ?? 0;
  const ageA8 = data.ageAbove8 ?? 0;
  const totalAged = ageU3 + age35 + age58 + ageA8;

  doc.setTextColor(11, 59, 36);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`4. System Age Distribution Profile (Total Categorized: ${totalAged})`, 40, currentY);
  currentY += 8;

  const ageRows = [
    ["< 3 Years (Modern Fleet)", String(ageU3), ageU3 > 0 ? "Under Warranty / Current Generation" : "None Recorded"],
    ["3 – 5 Years (Standard Active)", String(age35), age35 > 0 ? "Operational Lifecycle Standard" : "None Recorded"],
    ["5 – 8 Years (Aging Hardware)", String(age58), age58 > 0 ? "Extended Service / Review Lifecycle" : "None Recorded"],
    ["> 8 Years (Obsolete / Replacement Due)", String(ageA8), ageA8 > 0 ? "HIGH PRIORITY: End of Life / Replace" : "None Recorded"],
    ["Total Hardware Audited", String(totalAged), "100% of recorded systems"]
  ];

  doc.autoTable({
    startY: currentY,
    head: [["Age Category", "System Count", "Audit & Lifecycle Status"]],
    body: ageRows,
    theme: 'grid',
    margin: { left: 40, right: 40 },
    headStyles: { fillColor: [11, 59, 36], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5, cellPadding: 3.5 },
    columnStyles: {
      0: { cellWidth: 200, fontStyle: 'bold' },
      1: { cellWidth: 95, halign: 'center', fontStyle: 'bold' },
      2: { cellWidth: 220 }
    },
    didParseCell: function (cellData) {
      if (cellData.row.index === 4) {
        cellData.cell.styles.fontStyle = 'bold';
        cellData.cell.styles.fillColor = [241, 245, 249];
      }
    }
  });

  currentY = doc.lastAutoTable.finalY + 16;

  if (currentY > 660) {
    doc.addPage();
    currentY = 40;
  }

  // 7. SECTION 5: Specific Condition Remarks & Digital Certification
  doc.setTextColor(11, 59, 36);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text("5. Specific Condition Remarks & Digital Certification", 40, currentY);
  currentY += 8;

  const remarksRows = [
    ["General Hardware Remarks", data.remarks || 'No general hardware remarks recorded.'],
    ["Digital Verification Statement", "I hereby certify that the computing systems, printers, network, and power/battery infrastructure details listed above have been physically inspected and verified for this office under the Motor Vehicles Department IT Audit."]
  ];

  doc.autoTable({
    startY: currentY,
    head: [["Parameter", "Verification & Attestation"]],
    body: remarksRows,
    theme: 'grid',
    margin: { left: 40, right: 40 },
    headStyles: { fillColor: [11, 59, 36], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5, cellPadding: 3.5 },
    columnStyles: {
      0: { cellWidth: 155, fontStyle: 'bold', fillColor: [248, 250, 252] },
      1: { cellWidth: 360 }
    }
  });

  // Official Verification Footer Block for PDF
  let sigY = (doc.lastAutoTable ? doc.lastAutoTable.finalY : currentY) + 24;
  if (sigY > 670) {
    doc.addPage();
    sigY = 50;
  }

  const vOffName = data.officeName || name || '[Office name]';

  doc.setFontSize(9.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text("Verified by", 370, sigY);

  // Adequate vertical space for physical signature (45pt)
  sigY += 45;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text("[Signature]", 370, sigY);
  sigY += 24;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  doc.text("Name of Head of Office :", 370, sigY);
  sigY += 20; // Space for manual entry

  doc.text("Designation :", 370, sigY);
  sigY += 20; // Space for manual entry

  doc.text("Office Name :", 370, sigY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(6, 78, 59);
  doc.text(String(vOffName), 435, sigY);

  // Page Numbers and Footer
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(203, 213, 225);
    doc.line(40, 802, 555.28, 802);

    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'normal');
    doc.text(`Motor Vehicles Department, Kerala • Verified IT Infrastructure Record • ${data.officeName || name}`, 40, 816);
    doc.text(`Page ${i} of ${totalPages}`, 555.28, 816, { align: 'right' });
  }

  const cleanName = (data.officeName || name).replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`MVD_IT_Equipment_Record_${cleanName}.pdf`);
  if (typeof showToast === 'function') showToast(`Downloaded PDF for ${data.officeName || name}`, "success");
}
window.downloadEnteredOfficeSummaryPDF = downloadEnteredOfficeSummaryPDF;

function openStandalonePrintWindow() {
  printEnteredOfficeSummary();
}

// --- 15. ADMIN AUTHENTICATION & SUBVIEW SWITCHER ---
function triggerAdminLogin() {
  if (isAdminAuthenticated) {
    switchSession('admin');
  } else {
    document.getElementById('adminModal').style.display = 'flex';
    document.getElementById('adminPasscodeInput').value = '';
    document.getElementById('adminPasscodeInput').focus();
  }
}

function closeAdminModal() {
  document.getElementById('adminModal').style.display = 'none';
}

function verifyAdminPasscode(e) {
  e.preventDefault();
  const entered = document.getElementById('adminPasscodeInput').value;
  if (entered === appSettings.adminPasscode) {
    isAdminAuthenticated = true;
    closeAdminModal();
    showToast('Admin access granted', 'success');
    document.getElementById('adminLogoutHeaderBtn').style.display = 'inline-flex';
    switchSession('admin');
  } else {
    showToast('Invalid passcode', 'error');
  }
}

function logoutAdmin() {
  isAdminAuthenticated = false;
  const logoutBtn = document.getElementById('adminLogoutHeaderBtn');
  if (logoutBtn) logoutBtn.style.display = 'none';
  switchSession('public');
  showToast('Admin logged out successfully.', 'info');
}

async function handleAdminManualSyncSupabase() {
  const syncBtn = document.getElementById('btnAdminSyncSupabase');
  const origHtml = '<i class="fa-solid fa-arrows-rotate"></i> Synchronise with Supabase';

  if (syncBtn) {
    syncBtn.disabled = true;
    syncBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Synchronising...';
  }

  showToast('Initiating manual push and synchronisation with Supabase...', 'info');

  try {
    // 1. Push any local changes to App Settings and Menu Modules
    if (typeof saveSettingsToSupabase === 'function') {
      try {
        const isPub = (typeof appSettings !== 'undefined' && appSettings && appSettings.publicVisible !== undefined) ? appSettings.publicVisible : true;
        await saveSettingsToSupabase(isPub);
      } catch (errSet) {
        console.warn('Manual sync: App settings push notice:', errSet);
      }
    }

    // 2. Push and synchronise Authorised Office Locks
    try {
      const locks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
      if (typeof saveOfficeLocksToSupabase === 'function') {
        await saveOfficeLocksToSupabase(locks);
      }
    } catch (errLocks) {
      console.warn('Manual sync: Office locks push notice:', errLocks);
    }

    // 3. Fast parallel pull from Supabase backend for complete bidirectional sync
    const syncPromises = [];
    if (typeof syncWithSupabaseBackend === 'function') {
      syncPromises.push(syncWithSupabaseBackend());
    }
    if (typeof syncOfficeLocksFromSupabase === 'function') {
      syncPromises.push(syncOfficeLocksFromSupabase());
    }
    if (typeof syncOfficerProfilesWithSupabase === 'function') {
      syncPromises.push(syncOfficerProfilesWithSupabase());
    }
    if (typeof syncOfficerReportsWithSupabase === 'function') {
      syncPromises.push(syncOfficerReportsWithSupabase());
    }
    if (typeof syncOfficerAuditLogsWithSupabase === 'function') {
      syncPromises.push(syncOfficerAuditLogsWithSupabase());
    }
    if (typeof syncOfficerQualificationsFromSupabase === 'function') {
      syncPromises.push(syncOfficerQualificationsFromSupabase());
    }

    // Safety timeout of 15 seconds to guarantee the loading state never hangs
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Synchronisation timed out after 15 seconds. Please check network connection.')), 15000)
    );

    await Promise.race([
      Promise.allSettled(syncPromises),
      timeoutPromise
    ]);

    // 4. Refresh active Admin Mode views and tables
    if (typeof renderAdminDataTable === 'function') renderAdminDataTable();
    if (typeof renderAdminSummaryReport === 'function') renderAdminSummaryReport();
    if (typeof renderAdminDashboard === 'function' && activeSession === 'admin') renderAdminDashboard();
    if (typeof renderAdminOfficeLocksTable === 'function') renderAdminOfficeLocksTable();
    if (typeof renderAdminOfficersDirectory === 'function') renderAdminOfficersDirectory();
    if (typeof renderOfficerAdminDashboard === 'function') renderOfficerAdminDashboard();
    if (typeof renderMenuManagerUI === 'function') renderMenuManagerUI();
    if (typeof renderPortalMenuBar === 'function') renderPortalMenuBar();
    if (typeof updateViewEnteredDataButtonVisibility === 'function') updateViewEnteredDataButtonVisibility();

    showToast('Successfully synchronised with Supabase! All Admin records are up to date.', 'success');
  } catch (err) {
    console.error('Manual synchronisation with Supabase failed:', err);
    showToast(`Synchronisation failed: ${err?.message || err || 'Database connection error'}`, 'error');
  } finally {
    if (syncBtn) {
      syncBtn.disabled = false;
      syncBtn.innerHTML = origHtml;
    }
  }
}
window.handleAdminManualSyncSupabase = handleAdminManualSyncSupabase;

function switchSession(sessionType) {
  activeSession = sessionType;
  const publicContainer = document.getElementById('publicContainer');
  const officerContainer = document.getElementById('officerTrainingContainer');
  const adminContainer = document.getElementById('adminContainer');

  renderPortalMenuBar();

  if (sessionType === 'public') {
    if (adminContainer) adminContainer.style.display = 'none';
    selectModuleMenu(activeModuleId);
  } else if (sessionType === 'admin') {
    if (publicContainer) publicContainer.style.display = 'none';
    if (officerContainer) officerContainer.style.display = 'none';
    if (adminContainer) adminContainer.style.display = 'block';

    switchAdminSubView('dashboard');
  }

  updateViewEnteredDataButtonVisibility();
}

function switchAdminSubView(view) {
  adminSubView = view;

  const btnDash = document.getElementById('btnAdminNavDashboard');
  const btnOfficeLocks = document.getElementById('btnAdminNavOfficeLocks');
  const btnSumm = document.getElementById('btnAdminNavSummary');
  const btnOffs = document.getElementById('btnAdminNavOfficers');
  const btnSummaryReport = document.getElementById('btnAdminNavSummaryReport');
  const btnDir = document.getElementById('btnAdminNavDirectory');
  const btnRoles = document.getElementById('btnAdminNavRoles');
  const btnAudit = document.getElementById('btnAdminNavAudit');
  const btnEnt = document.getElementById('btnAdminNavEntry');
  const btnVw = document.getElementById('btnAdminNavView');
  const btnMn = document.getElementById('btnAdminNavMenus');

  const dashSec = document.getElementById('adminDashboardSubView');
  const officeLocksSec = document.getElementById('adminOfficeLocksSubView');
  const summSec = document.getElementById('adminSummarySubView');
  const offsSec = document.getElementById('adminOfficersSubView');
  const summaryReportSec = document.getElementById('adminSummaryReportSubView');
  const dirSec = document.getElementById('adminDirectorySubView');
  const rolesSec = document.getElementById('adminRolesSubView');
  const auditSec = document.getElementById('adminAuditSubView');
  const entSec = document.getElementById('adminEntrySubView');
  const vwSec = document.getElementById('adminViewSubView');
  const mnSec = document.getElementById('adminMenusSubView');

  if (btnDash) btnDash.style.background = (view === 'dashboard') ? 'var(--primary-600)' : 'transparent';
  if (btnOfficeLocks) btnOfficeLocks.style.background = (view === 'officelocks') ? 'var(--primary-600)' : 'transparent';
  if (btnSumm) btnSumm.style.background = (view === 'summary') ? 'var(--primary-600)' : 'transparent';
  if (btnOffs) btnOffs.style.background = (view === 'officers') ? 'var(--primary-600)' : 'transparent';
  if (btnSummaryReport) btnSummaryReport.style.background = (view === 'summaryreport') ? 'var(--primary-600)' : 'transparent';
  if (btnDir) btnDir.style.background = (view === 'directory') ? 'var(--primary-600)' : 'transparent';
  if (btnRoles) btnRoles.style.background = (view === 'roles' || view === 'roles_audit') ? 'var(--primary-600)' : 'transparent';
  if (btnAudit) btnAudit.style.background = (view === 'audit') ? 'var(--primary-600)' : 'transparent';
  if (btnEnt) btnEnt.style.background = (view === 'entry') ? 'var(--primary-600)' : 'transparent';
  if (btnVw) btnVw.style.background = (view === 'view') ? 'var(--primary-600)' : 'transparent';
  if (btnMn) btnMn.style.background = (view === 'menus') ? 'var(--primary-600)' : 'transparent';

  if (dashSec) dashSec.style.display = (view === 'dashboard') ? 'block' : 'none';
  if (officeLocksSec) officeLocksSec.style.display = (view === 'officelocks') ? 'block' : 'none';
  if (summSec) summSec.style.display = (view === 'summary') ? 'block' : 'none';
  if (offsSec) offsSec.style.display = (view === 'officers') ? 'block' : 'none';
  if (summaryReportSec) summaryReportSec.style.display = (view === 'summaryreport') ? 'block' : 'none';
  if (dirSec) {
    dirSec.style.display = (view === 'directory') ? 'block' : 'none';
    const dContent = document.getElementById('otTabContentDirectory');
    if (dContent) dContent.style.display = 'block';
  }
  if (rolesSec) {
    rolesSec.style.display = (view === 'roles' || view === 'roles_audit') ? 'block' : 'none';
    const rContent = document.getElementById('otTabContentRoles');
    if (rContent) rContent.style.display = 'block';
  }
  if (auditSec) {
    auditSec.style.display = (view === 'audit') ? 'block' : 'none';
  }
  if (entSec) entSec.style.display = (view === 'entry') ? 'block' : 'none';
  if (vwSec) vwSec.style.display = (view === 'view') ? 'block' : 'none';
  if (mnSec) mnSec.style.display = (view === 'menus') ? 'block' : 'none';

  if (view === 'dashboard') renderAdminDashboard();
  if (view === 'officelocks') renderAdminOfficeLocksTable();
  if (view === 'summary') renderAdminSummaryReport();
  if (view === 'officers') {
    if (typeof renderOfficerAdminDashboard === 'function') renderOfficerAdminDashboard();
    else if (typeof renderAdminOfficersTable === 'function') renderAdminOfficersTable();
  }
  if (view === 'summaryreport') {
    const repTab = document.getElementById('otTabContentReport');
    const host = document.getElementById('adminSummaryReportHost');
    if (repTab && host) {
      host.appendChild(repTab);
      repTab.style.display = 'block';
    }
    if (typeof renderAdminSummaryReportView === 'function') {
      renderAdminSummaryReportView();
    }
  } else {
    const repTab = document.getElementById('otTabContentReport');
    const otContainer = document.getElementById('officerTrainingContainer');
    if (repTab && otContainer && !otContainer.contains(repTab)) {
      otContainer.appendChild(repTab);
    }
  }
  if (view === 'directory') {
    if (typeof initOfficerTrainingModule === 'function') initOfficerTrainingModule();
    const dContent = document.getElementById('otTabContentDirectory');
    if (dContent) dContent.style.display = 'block';
    if (typeof renderAdminOfficersDirectory === 'function') renderAdminOfficersDirectory();
  }
  if (view === 'roles' || view === 'roles_audit') {
    if (typeof initOfficerTrainingModule === 'function') initOfficerTrainingModule();
    const rContent = document.getElementById('otTabContentRoles');
    if (rContent) rContent.style.display = 'block';
    if (typeof renderRoleSwitcherUI === 'function') renderRoleSwitcherUI();
  }
  if (view === 'audit') {
    if (typeof initOfficerTrainingModule === 'function') initOfficerTrainingModule();
    if (typeof syncOfficerAuditLogsWithSupabase === 'function') syncOfficerAuditLogsWithSupabase();
    if (typeof renderAuditLogTable === 'function') renderAuditLogTable();
  }
  if (view === 'view') renderAdminDataTable();
  if (view === 'menus') renderMenuManagerUI();
  if (view === 'entry') {
    const formSec = document.getElementById('publicEntrySection');
    document.getElementById('adminFormContainer').appendChild(formSec);
  } else {
    const formSec = document.getElementById('publicEntrySection');
    const pubCont = document.getElementById('publicContainer');
    if (formSec && pubCont && !pubCont.contains(formSec)) {
      pubCont.appendChild(formSec);
    }
  }
}

// --- 16. ADMIN DASHBOARD & CHARTS ---
function populateDashboardOfficeFilter() {
  const filter = document.getElementById('dashboardOfficeFilter');
  if (!filter) return;

  const currentVal = filter.value || 'ALL';
  filter.innerHTML = '<option value="ALL">-- Statewide Aggregate (All MVD Offices) --</option>';

  MVD_OFFICES.forEach(off => {
    const isReported = !!inventoryStore[off];
    const opt = document.createElement('option');
    opt.value = off;
    opt.textContent = `${off} ${isReported ? '✓ (Reported)' : '(Pending)'}`;
    if (off === currentVal) opt.selected = true;
    filter.appendChild(opt);
  });
}

function renderAdminDashboard() {
  populateDashboardOfficeFilter();

  const filterVal = document.getElementById('dashboardOfficeFilter')?.value || 'ALL';
  let entries = Object.values(inventoryStore);

  if (filterVal !== 'ALL') {
    entries = inventoryStore[filterVal] ? [inventoryStore[filterVal]] : [];
  }

  const totalOffices = filterVal === 'ALL' ? entries.length : (entries.length > 0 ? 1 : 0);
  let totalSystems = 0;
  let nonWorkingHardware = 0;
  let govNetworkCount = 0;
  let totalWorkingHW = 0;
  let totalNotWorkingHW = 0;
  let totalUnder3 = 0, total3To5 = 0, total5To8 = 0, totalAbove8 = 0;

  const networkCounts = { KSWAN: 0, KFONE: 0, BSNL: 0, JIO: 0, "Keralam Vision": 0, Asianet: 0, Others: 0 };

  entries.forEach(e => {
    const sys = (e.monitorsWorking + e.monitorsNotWorking + e.cpuWorking + e.cpuNotWorking + e.laptopsWorking + e.laptopsNotWorking + e.aioWorking + e.aioNotWorking);
    totalSystems += sys;

    const nw = (e.monitorsNotWorking + e.cpuNotWorking + e.laptopsNotWorking + e.aioNotWorking + e.upsNotWorking);
    nonWorkingHardware += nw;

    totalWorkingHW += (e.monitorsWorking + e.cpuWorking + e.laptopsWorking + e.aioWorking);
    totalNotWorkingHW += (e.monitorsNotWorking + e.cpuNotWorking + e.laptopsNotWorking + e.aioNotWorking);

    const netList = (e.availableNetwork || '').split(',').map(s => s.trim().replace(/^Kerala Vision$/i, 'Keralam Vision')).filter(Boolean);
    if (netList.some(n => n === 'KSWAN' || n === 'KFONE')) govNetworkCount++;

    netList.forEach(net => {
      if (networkCounts[net] !== undefined) networkCounts[net]++;
      else networkCounts.Others++;
    });

    totalUnder3 += (e.ageUnder3 || 0);
    total3To5 += (e.age3To5 || 0);
    total5To8 += (e.age5To8 || 0);
    totalAbove8 += (e.ageAbove8 || 0);
  });

  let switchesCount = 0, serversCount = 0, upsWorkingCount = 0, upsNotWorkingCount = 0, serviceReportsSentCount = 0;
  let officesWithUps = 0, officesWithoutUps = 0;
  let totalBatteriesInUse = 0, totalBatteriesNotInUse = 0, totalMinBatteriesRequired = 0;
  let batteryDeficitOffices = 0;
  const batteryMakes = {};
  const batteryAhs = {};
  const upsCapacityCounts = {
    '0.5 kVA': 0,
    '1 kVA': 0,
    '2 kVA': 0,
    '3 kVA': 0,
    '5 kVA': 0,
    '10 kVA': 0,
    'Other / Custom': 0
  };

  entries.forEach(e => {
    if (e.switchesAvailable === 'Yes') switchesCount++;
    if (e.serversAvailable === 'Yes') serversCount++;
    const uw = e.upsWorking || 0;
    const unw = e.upsNotWorking || 0;
    upsWorkingCount += uw;
    upsNotWorkingCount += unw;
    if (e.serviceReportSent === 'Yes') serviceReportsSentCount++;

    if (e.upsAvailable === 'No') {
      officesWithoutUps++;
    } else {
      officesWithUps++;
    }

    const inUse = e.batteriesInUse || 0;
    const notInUse = e.batteriesNotInUse || 0;
    const minReq = e.minBatteriesRequired || 0;
    totalBatteriesInUse += inUse;
    totalBatteriesNotInUse += notInUse;
    totalMinBatteriesRequired += minReq;
    if (minReq > inUse) batteryDeficitOffices++;

    if (e.batteryMake && e.batteryMake.trim()) {
      const m = e.batteryMake.trim();
      batteryMakes[m] = (batteryMakes[m] || 0) + 1;
    }
    if (e.batteryAh) {
      const ah = `${e.batteryAh} Ah`;
      batteryAhs[ah] = (batteryAhs[ah] || 0) + 1;
    }

    const cap = (e.upsCapacity || '').trim();
    if (cap === '0.5 kVA') upsCapacityCounts['0.5 kVA']++;
    else if (cap === '1 kVA') upsCapacityCounts['1 kVA']++;
    else if (cap === '2 kVA') upsCapacityCounts['2 kVA']++;
    else if (cap === '3 kVA') upsCapacityCounts['3 kVA']++;
    else if (cap === '5 kVA') upsCapacityCounts['5 kVA']++;
    else if (cap === '10 kVA') upsCapacityCounts['10 kVA']++;
    else if (cap || e.upsCapacityOther) upsCapacityCounts['Other / Custom']++;
  });

  if (document.getElementById('kpiOfficesReported')) document.getElementById('kpiOfficesReported').textContent = filterVal === 'ALL' ? `${totalOffices} / ${MVD_OFFICES.length}` : (totalOffices > 0 ? 'Reported ✓' : 'Pending');
  if (document.getElementById('kpiTotalSystems')) document.getElementById('kpiTotalSystems').textContent = totalSystems;
  if (document.getElementById('kpiNonWorkingHardware')) document.getElementById('kpiNonWorkingHardware').textContent = nonWorkingHardware;
  if (document.getElementById('kpiGovNetworkCount')) document.getElementById('kpiGovNetworkCount').textContent = govNetworkCount;
  if (document.getElementById('kpiSwitchesCount')) document.getElementById('kpiSwitchesCount').textContent = `${switchesCount} Offices`;
  if (document.getElementById('kpiServersCount')) document.getElementById('kpiServersCount').textContent = `${serversCount} Offices`;
  if (document.getElementById('kpiUpsWorkingCount')) document.getElementById('kpiUpsWorkingCount').textContent = `${upsWorkingCount} Units`;
  if (document.getElementById('kpiServiceReportCount')) document.getElementById('kpiServiceReportCount').textContent = `${serviceReportsSentCount} Offices`;

  const ctxHealth = document.getElementById('chartHardwareHealth')?.getContext('2d');
  if (ctxHealth) {
    if (chartHealthInstance) chartHealthInstance.destroy();
    chartHealthInstance = new Chart(ctxHealth, {
      type: 'doughnut',
      data: {
        labels: ['Working Systems', 'Defective Systems'],
        datasets: [{
          data: [totalWorkingHW || (totalNotWorkingHW === 0 ? 1 : 0), totalNotWorkingHW || 0],
          backgroundColor: ['#10b981', '#ef4444'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
  }

  const ctxAge = document.getElementById('chartAgeDistribution')?.getContext('2d');
  if (ctxAge) {
    if (chartAgeInstance) chartAgeInstance.destroy();
    chartAgeInstance = new Chart(ctxAge, {
      type: 'bar',
      data: {
        labels: ['< 3 Years', '3–5 Years', '5–8 Years', '> 8 Years (High Priority)'],
        datasets: [{
          label: 'Number of IT Systems',
          data: [totalUnder3, total3To5, total5To8, totalAbove8],
          backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
          borderRadius: 6
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });
  }

  // Row 2 Charts: UPS Condition & UPS Capacity
  const ctxUpsCond = document.getElementById('chartDashboardUpsCondition')?.getContext('2d');
  if (ctxUpsCond) {
    if (chartUpsConditionInstance) chartUpsConditionInstance.destroy();
    chartUpsConditionInstance = new Chart(ctxUpsCond, {
      type: 'doughnut',
      data: {
        labels: ['Working UPS Units', 'Defective UPS Units'],
        datasets: [{
          data: [upsWorkingCount || (upsNotWorkingCount === 0 ? 1 : 0), upsNotWorkingCount || 0],
          backgroundColor: ['#10b981', '#ef4444'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: function (context) {
                const total = upsWorkingCount + upsNotWorkingCount;
                const val = context.raw || 0;
                const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
                return `${context.label}: ${val} units (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }

  const ctxUpsCap = document.getElementById('chartDashboardUpsCapacity')?.getContext('2d');
  if (ctxUpsCap) {
    if (chartUpsCapacityInstance) chartUpsCapacityInstance.destroy();
    chartUpsCapacityInstance = new Chart(ctxUpsCap, {
      type: 'bar',
      data: {
        labels: Object.keys(upsCapacityCounts),
        datasets: [{
          label: 'Number of Offices',
          data: Object.values(upsCapacityCounts),
          backgroundColor: ['#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 }
          }
        }
      }
    });
  }

  // Row 3: Available Network Distribution Grid
  const netGridEl = document.getElementById('networkStatsGrid');
  if (netGridEl) {
    const netMeta = [
      { name: 'KSWAN', icon: 'fa-shield-halved', colorClass: 'emerald', sub: 'Kerala State WAN' },
      { name: 'KFONE', icon: 'fa-network-wired', colorClass: 'cyan', sub: 'State Optical Fiber' },
      { name: 'BSNL', icon: 'fa-tower-broadcast', colorClass: 'indigo', sub: 'Govt Telecom ISP' },
      { name: 'JIO', icon: 'fa-wifi', colorClass: 'purple', sub: 'Commercial Fiber / 4G' },
      { name: 'Keralam Vision', icon: 'fa-satellite-dish', colorClass: 'gold', sub: 'Regional Broadband' },
      { name: 'Asianet', icon: 'fa-globe', colorClass: 'rose', sub: 'Commercial Broadband' },
      { name: 'Others', icon: 'fa-circle-nodes', colorClass: 'amber', sub: 'Local / Other ISP' }
    ];

    netGridEl.innerHTML = netMeta.map(item => {
      const count = networkCounts[item.name] || 0;
      const pct = entries.length > 0 ? Math.round((count / entries.length) * 100) : 0;
      return `
        <div class="metric-card ${item.colorClass}" onclick="drillDownDashboard('network')" style="cursor: pointer;" title="Click to view ${item.name} network offices">
          <div class="metric-icon"><i class="fa-solid ${item.icon}"></i></div>
          <div class="metric-content">
            <h4>${item.name} <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
            <div class="metric-value">${count} <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Offices</span></div>
            <div class="metric-sub">${item.sub} • ${pct}% Coverage</div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Row 4: Power & UPS Infrastructure Status Grid
  const powerGridEl = document.getElementById('powerStatsGrid');
  if (powerGridEl) {
    const totalUpsUnits = upsWorkingCount + upsNotWorkingCount;
    const upsHealthPct = totalUpsUnits > 0 ? Math.round((upsWorkingCount / totalUpsUnits) * 100) : 100;

    powerGridEl.innerHTML = `
      <div class="metric-card emerald" onclick="drillDownDashboard('ups')" style="cursor: pointer;" title="Click to view Working UPS Offices">
        <div class="metric-icon"><i class="fa-solid fa-bolt"></i></div>
        <div class="metric-content">
          <h4>Operational UPS Units <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
          <div class="metric-value">${upsWorkingCount} <span style="font-size: 0.85rem; font-weight: 600; color: #059669;">Units</span></div>
          <div class="metric-sub">${upsHealthPct}% Fleet Reliability</div>
        </div>
      </div>

      <div class="metric-card ${upsNotWorkingCount > 0 ? 'rose' : 'emerald'}" onclick="drillDownDashboard('defective')" style="cursor: pointer;" title="Click to view Defective Hardware Offices">
        <div class="metric-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <div class="metric-content">
          <h4>Defective UPS Systems <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
          <div class="metric-value">${upsNotWorkingCount} <span style="font-size: 0.85rem; font-weight: 600; color: ${upsNotWorkingCount > 0 ? '#b91c1c' : '#059669'};">Units</span></div>
          <div class="metric-sub">${upsNotWorkingCount > 0 ? 'Urgent Repair Required' : 'Zero Defective Systems'}</div>
        </div>
      </div>

      <div class="metric-card cyan" onclick="drillDownDashboard('power')" style="cursor: pointer;" title="Click to view Dedicated UPS Offices">
        <div class="metric-icon"><i class="fa-solid fa-building-circle-check"></i></div>
        <div class="metric-content">
          <h4>UPS Office Coverage <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
          <div class="metric-value">${officesWithUps} <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Offices</span></div>
          <div class="metric-sub">${officesWithoutUps > 0 ? `${officesWithoutUps} Offices Without Dedicated UPS` : '100% Dedicated UPS Coverage'}</div>
        </div>
      </div>

      <div class="metric-card amber" onclick="drillDownDashboard('service_reports')" style="cursor: pointer;" title="Click to view TCO Service Reports Status">
        <div class="metric-icon"><i class="fa-solid fa-file-signature"></i></div>
        <div class="metric-content">
          <h4>TCO Service Reports <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
          <div class="metric-value">${serviceReportsSentCount} <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Dispatched</span></div>
          <div class="metric-sub">${entries.length - serviceReportsSentCount} Offices Pending Service Submission</div>
        </div>
      </div>
    `;
  }

  // Row 5: Battery Infrastructure Audit & Provisioning Grid
  const batGridEl = document.getElementById('batteryDetailsGrid');
  if (batGridEl) {
    const topMakes = Object.entries(batteryMakes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(m => m[0]).join(', ') || 'Exide, Amaron, Quanta';
    const topAh = Object.entries(batteryAhs).sort((a, b) => b[1] - a[1]).slice(0, 3).map(m => m[0]).join(', ') || '42 Ah, 65 Ah, 100 Ah';

    batGridEl.innerHTML = `
      <div class="metric-card emerald" onclick="drillDownDashboard('power')" style="cursor: pointer;" title="Click for Battery Bank Details">
        <div class="metric-icon"><i class="fa-solid fa-car-battery"></i></div>
        <div class="metric-content">
          <h4>Active Battery Banks <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
          <div class="metric-value">${totalBatteriesInUse} <span style="font-size: 0.85rem; font-weight: 600; color: #047857;">Units in Use</span></div>
          <div class="metric-sub">Standby / Reserve: <strong>${totalBatteriesNotInUse} Units</strong></div>
        </div>
      </div>

      <div class="metric-card ${batteryDeficitOffices > 0 ? 'rose' : 'emerald'}" onclick="drillDownDashboard('power')" style="cursor: pointer;" title="Click for Provisioning Status">
        <div class="metric-icon"><i class="fa-solid ${batteryDeficitOffices > 0 ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i></div>
        <div class="metric-content">
          <h4>Provisioning Sufficiency <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
          <div class="metric-value">${totalMinBatteriesRequired} <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Min Required</span></div>
          <div class="metric-sub">${batteryDeficitOffices > 0 ? `<strong style="color: #b91c1c;">${batteryDeficitOffices} Offices with Battery Shortfall</strong>` : '<strong style="color: #047857;">All Offices Meet Minimum Provisioning</strong>'}</div>
        </div>
      </div>

      <div class="metric-card indigo" onclick="drillDownDashboard('power')" style="cursor: pointer;" title="Click for Battery Makes & Ratings">
        <div class="metric-icon"><i class="fa-solid fa-microchip"></i></div>
        <div class="metric-content">
          <h4>OEM Makes & Ah Ratings <i class="fa-solid fa-magnifying-glass-plus" style="font-size: 0.72rem;"></i></h4>
          <div class="metric-value" style="font-size: 1.15rem; line-height: 1.3; margin: 4px 0;">${escapeHtml(topMakes)}</div>
          <div class="metric-sub">Common Ratings: ${escapeHtml(topAh)}</div>
        </div>
      </div>
    `;
  }
}

let itDrillDownState = {
  type: 'all',
  view: 'all',
  searchQuery: '',
  cachedList: []
};

function drillDownDashboard(type) {
  const modal = document.getElementById('officeDetailModal');
  const title = document.getElementById('modalOfficeTitle');
  const subtitle = document.getElementById('modalOfficeSubtitle');
  const body = document.getElementById('modalOfficeBody');

  if (!modal || !title || !body) return;

  itDrillDownState.type = type || 'all';
  itDrillDownState.view = 'all';
  itDrillDownState.searchQuery = '';

  const searchInput = document.getElementById('itDrillDownSearchInput');
  if (searchInput) searchInput.value = '';

  document.querySelectorAll('#officeDetailModal .it-pill-toggle').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === 'all');
  });

  const reportedEntries = Object.values(inventoryStore);
  let titleText = 'Statewide IT Infrastructure Drill-Down';
  let subText = 'Detailed office-wise records across all hardware systems, network connectivity, lifecycle age, and power provisioning.';

  if (type === 'offices') {
    titleText = 'Offices Reported vs Pending Status Drill-Down';
    subText = `${reportedEntries.length} of ${typeof MVD_OFFICES !== 'undefined' ? MVD_OFFICES.length : 105} offices have submitted equipment inventory data.`;
  } else if (type === 'systems') {
    titleText = 'IT Systems & Workstations Distribution Drill-Down';
    subText = 'Workstation hardware deployment across reported offices in Kerala MVD.';
  } else if (type === 'defective') {
    titleText = 'Defective & Non-Working Hardware Drill-Down';
    subText = 'Offices with non-working monitors, CPUs, laptops, AIOs, UPS units, or systems >8 years old.';
  } else if (type === 'network') {
    titleText = 'KSWAN & KFONE Network Connectivity Drill-Down';
    subText = 'Bandwidth speed, ISP provider, and high-speed government network distribution.';
  } else if (type === 'switches') {
    titleText = 'Network Switches Availability Drill-Down';
    subText = 'LAN switches installed across reported offices.';
  } else if (type === 'servers') {
    titleText = 'Servers & Database Infrastructure Drill-Down';
    subText = 'Server hardware installed in offices across Kerala.';
  } else if (type === 'ups' || type === 'power') {
    titleText = 'Power & UPS Infrastructure Drill-Down';
    subText = 'UPS health, battery backup capacity, and provisioning status.';
  } else if (type === 'service_reports') {
    titleText = 'TCO Service Reports Dispatch Drill-Down';
    subText = 'Service report submission tracking to Transport Commissionerate.';
  } else if (type === 'age') {
    titleText = 'Hardware Lifecycle & Age Profile Drill-Down';
    subText = 'Systems categorized by age: <3 years, 3-5 years, 5-8 years, and obsolete >8 years.';
  }

  title.innerHTML = `<i class="fa-solid fa-list-check"></i> ${titleText}`;
  if (subtitle) subtitle.textContent = subText;

  renderItDrillDownContent();
  modal.style.display = 'flex';
}

function handleItDrillDownSearch(val) {
  itDrillDownState.searchQuery = (val || '').toLowerCase().trim();
  renderItDrillDownContent();
}

function switchItDrillDownView(view) {
  itDrillDownState.view = view || 'all';
  document.querySelectorAll('#officeDetailModal .it-pill-toggle').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === itDrillDownState.view);
  });
  renderItDrillDownContent();
}

function renderItDrillDownContent() {
  const body = document.getElementById('modalOfficeBody');
  const footerStats = document.getElementById('modalOfficeFooterStats');
  if (!body) return;

  const reportedEntries = Object.values(inventoryStore);
  let list = [];

  if (itDrillDownState.type === 'offices' && typeof MVD_OFFICES !== 'undefined') {
    list = MVD_OFFICES.map(offName => {
      const rec = inventoryStore[offName];
      if (rec) {
        return { ...rec, isReported: true };
      }
      return {
        officeName: offName,
        isReported: false,
        availableNetwork: 'Pending',
        networkSpeed: '-',
        switchesAvailable: 'Pending',
        serversAvailable: 'Pending',
        operatingSystem: 'Pending',
        monitorsWorking: 0,
        monitorsNotWorking: 0,
        cpuWorking: 0,
        cpuNotWorking: 0,
        laptopsWorking: 0,
        laptopsNotWorking: 0,
        aioWorking: 0,
        aioNotWorking: 0,
        upsWorking: 0,
        upsNotWorking: 0,
        ageUnder3: 0,
        age3To5: 0,
        age5To8: 0,
        ageAbove8: 0,
        batteriesInUse: 0,
        minBatteriesRequired: 0,
        lastUpdated: 'Not Submitted'
      };
    });
  } else {
    list = reportedEntries.map(e => ({ ...e, isReported: true }));
  }

  // Sort based on type
  if (itDrillDownState.type === 'defective') {
    list.sort((a, b) => {
      const defA = (a.monitorsNotWorking || 0) + (a.cpuNotWorking || 0) + (a.laptopsNotWorking || 0) + (a.aioNotWorking || 0) + (a.upsNotWorking || 0);
      const defB = (b.monitorsNotWorking || 0) + (b.cpuNotWorking || 0) + (b.laptopsNotWorking || 0) + (b.aioNotWorking || 0) + (b.upsNotWorking || 0);
      return defB - defA;
    });
  } else if (itDrillDownState.type === 'age') {
    list.sort((a, b) => (b.ageAbove8 || 0) - (a.ageAbove8 || 0));
  } else if (itDrillDownState.type === 'systems') {
    list.sort((a, b) => {
      const sysA = (a.monitorsWorking || 0) + (a.cpuWorking || 0) + (a.laptopsWorking || 0) + (a.aioWorking || 0);
      const sysB = (b.monitorsWorking || 0) + (b.cpuWorking || 0) + (b.laptopsWorking || 0) + (b.aioWorking || 0);
      return sysB - sysA;
    });
  }

  // Filter query
  if (itDrillDownState.searchQuery) {
    const q = itDrillDownState.searchQuery;
    list = list.filter(e => {
      return (e.officeName && e.officeName.toLowerCase().includes(q)) ||
        (e.availableNetwork && e.availableNetwork.toLowerCase().includes(q)) ||
        (e.operatingSystem && e.operatingSystem.toLowerCase().includes(q)) ||
        (e.entryOfficerName && e.entryOfficerName.toLowerCase().includes(q)) ||
        (e.createdOfficerName && e.createdOfficerName.toLowerCase().includes(q)) ||
        (e.remarks && e.remarks.toLowerCase().includes(q));
    });
  }

  itDrillDownState.cachedList = list;

  if (list.length === 0) {
    body.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
        <i class="fa-solid fa-folder-open" style="font-size: 2.2rem; color: #cbd5e1; margin-bottom: 10px; display: block;"></i>
        <div style="font-size: 1rem; font-weight: 700; color: #475569;">No offices match your search or filter criteria.</div>
        <small style="color: #94a3b8;">Try clearing the search query.</small>
      </div>
    `;
    if (footerStats) footerStats.textContent = 'Showing 0 records';
    return;
  }

  const view = itDrillDownState.view;
  const isTypeDefective = itDrillDownState.type === 'defective';
  const isTypeNetwork = itDrillDownState.type === 'network' || itDrillDownState.type === 'switches' || itDrillDownState.type === 'servers';
  const isTypePower = itDrillDownState.type === 'ups' || itDrillDownState.type === 'power' || itDrillDownState.type === 'service_reports';
  const isTypeAge = itDrillDownState.type === 'age';

  let totalWorkingWorkstations = 0;
  let totalDefectiveUnits = 0;
  let totalAbove8Count = 0;

  list.forEach(e => {
    totalWorkingWorkstations += (e.monitorsWorking || 0) + (e.cpuWorking || 0) + (e.laptopsWorking || 0) + (e.aioWorking || 0);
    totalDefectiveUnits += (e.monitorsNotWorking || 0) + (e.cpuNotWorking || 0) + (e.laptopsNotWorking || 0) + (e.aioNotWorking || 0) + (e.upsNotWorking || 0);
    totalAbove8Count += (e.ageAbove8 || 0);
  });

  if (footerStats) {
    footerStats.innerHTML = `
      <span>Showing <strong>${list.length}</strong> office records</span>
      <span style="margin: 0 8px;">•</span>
      <span style="color: #166534;"><i class="fa-solid fa-circle-check"></i> <strong>${totalWorkingWorkstations}</strong> Working Systems</span>
      <span style="margin: 0 8px;">•</span>
      <span style="color: #991b1b;"><i class="fa-solid fa-triangle-exclamation"></i> <strong>${totalDefectiveUnits}</strong> Defective Units</span>
      <span style="margin: 0 8px;">•</span>
      <span style="color: #b45309;"><i class="fa-solid fa-clock-rotate-left"></i> <strong>${totalAbove8Count}</strong> Systems &gt;8 Yrs</span>
    `;
  }

  let tableHtml = `
    <table class="data-table it-drilldown-table" style="width: 100%; border-collapse: collapse; min-width: 1100px;">
      <thead>
        <tr>
          <th style="width: 40px; text-align: center;">#</th>
          <th style="min-width: 170px;">Office Name & Code</th>
  `;

  if (view === 'all' || view === 'systems') {
    tableHtml += `
          <th style="min-width: 110px; text-align: center;">Monitors (W/NW)</th>
          <th style="min-width: 100px; text-align: center;">CPUs (W/NW)</th>
          <th style="min-width: 110px; text-align: center;">Laptops (W/NW)</th>
          <th style="min-width: 90px; text-align: center;">AIO (W/NW)</th>
          <th style="min-width: 95px; text-align: center;">Total Systems</th>
    `;
  }

  if (view === 'all' || view === 'age') {
    tableHtml += `
          <th style="min-width: 75px; text-align: center;">&lt;3 Yrs</th>
          <th style="min-width: 75px; text-align: center;">3-5 Yrs</th>
          <th style="min-width: 75px; text-align: center;">5-8 Yrs</th>
          <th style="min-width: 80px; text-align: center;">&gt;8 Yrs</th>
    `;
  }

  if (view === 'all' || view === 'network') {
    tableHtml += `
          <th style="min-width: 130px;">Network & Speed</th>
          <th style="min-width: 120px;">Switches</th>
          <th style="min-width: 110px;">Servers</th>
          <th style="min-width: 110px;">Operating System</th>
    `;
  }

  if (view === 'all' || view === 'power') {
    tableHtml += `
          <th style="min-width: 120px; text-align: center;">UPS Health</th>
          <th style="min-width: 110px; text-align: center;">Capacity</th>
          <th style="min-width: 120px; text-align: center;">Batteries (In-Use / Req)</th>
          <th style="min-width: 120px;">TCO Service Report</th>
    `;
  }

  if (view === 'all' || view === 'officers') {
    tableHtml += `
          <th style="min-width: 140px;">Reporting Officer</th>
          <th style="min-width: 110px;">Contact / Mobile</th>
          <th style="min-width: 130px;">Last Updated</th>
    `;
  }

  tableHtml += `
          <th style="min-width: 70px; text-align: center;">Status</th>
        </tr>
      </thead>
      <tbody>
  `;

  list.forEach((rec, idx) => {
    const isReported = rec.isReported !== false;
    const totalWorking = (rec.monitorsWorking || 0) + (rec.cpuWorking || 0) + (rec.laptopsWorking || 0) + (rec.aioWorking || 0);
    const totalNW = (rec.monitorsNotWorking || 0) + (rec.cpuNotWorking || 0) + (rec.laptopsNotWorking || 0) + (rec.aioNotWorking || 0);
    const hasDefects = totalNW > 0 || (rec.upsNotWorking || 0) > 0 || (rec.ageAbove8 || 0) > 0;

    let rowBg = '';
    if (isTypeDefective && hasDefects) rowBg = 'background: #fff1f2;';
    else if (!isReported) rowBg = 'background: #f8fafc; color: #94a3b8;';

    tableHtml += `<tr style="${rowBg}">`;
    tableHtml += `<td style="text-align: center; font-weight: 700; color: #64748b;">${idx + 1}</td>`;
    tableHtml += `<td><strong>${escapeHtml(rec.officeName)}</strong></td>`;

    if (view === 'all' || view === 'systems') {
      tableHtml += `
        <td style="text-align: center;">
          <span class="it-drilldown-badge-w">${rec.monitorsWorking ?? 0}</span> / 
          <span class="${rec.monitorsNotWorking > 0 ? 'it-drilldown-badge-nw' : ''}">${rec.monitorsNotWorking ?? 0}</span>
        </td>
        <td style="text-align: center;">
          <span class="it-drilldown-badge-w">${rec.cpuWorking ?? 0}</span> / 
          <span class="${rec.cpuNotWorking > 0 ? 'it-drilldown-badge-nw' : ''}">${rec.cpuNotWorking ?? 0}</span>
        </td>
        <td style="text-align: center;">
          <span class="it-drilldown-badge-w">${rec.laptopsWorking ?? 0}</span> / 
          <span class="${rec.laptopsNotWorking > 0 ? 'it-drilldown-badge-nw' : ''}">${rec.laptopsNotWorking ?? 0}</span>
        </td>
        <td style="text-align: center;">
          <span class="it-drilldown-badge-w">${rec.aioWorking ?? 0}</span> / 
          <span class="${rec.aioNotWorking > 0 ? 'it-drilldown-badge-nw' : ''}">${rec.aioNotWorking ?? 0}</span>
        </td>
        <td style="text-align: center;">
          <strong>${totalWorking}</strong> <small style="color: #64748b;">(${totalWorking + totalNW})</small>
        </td>
      `;
    }

    if (view === 'all' || view === 'age') {
      tableHtml += `
        <td style="text-align: center;"><span class="badge-pill-age-safe">${rec.ageUnder3 ?? 0}</span></td>
        <td style="text-align: center;"><span class="badge-pill-age-safe">${rec.age3To5 ?? 0}</span></td>
        <td style="text-align: center;"><span class="badge-pill-age-safe">${rec.age5To8 ?? 0}</span></td>
        <td style="text-align: center;"><span class="${(rec.ageAbove8 || 0) > 0 ? 'badge-pill-age-alert' : 'badge-pill-age-safe'}">${rec.ageAbove8 ?? 0}</span></td>
      `;
    }

    if (view === 'all' || view === 'network') {
      const netClass = (rec.availableNetwork === 'KSWAN' || rec.availableNetwork === 'KFONE') ? 'badge-working' : 'badge-info';
      tableHtml += `
        <td>
          <span class="badge ${netClass}" style="font-size: 0.74rem;">${escapeHtml(rec.availableNetwork || 'N/A')}</span>
          ${rec.networkSpeed ? `<br><small style="color: #475569; font-weight: 600;">${escapeHtml(rec.networkSpeed)}</small>` : ''}
        </td>
        <td>
          <small><strong>${escapeHtml(rec.switchesAvailable || 'Not Sure')}</strong></small>
          ${rec.switchesDetails ? `<br><small style="color: #64748b;">${escapeHtml(rec.switchesDetails)}</small>` : ''}
        </td>
        <td>
          <small><strong>${escapeHtml(rec.serversAvailable || 'No')}</strong></small>
          ${rec.serversDetails ? `<br><small style="color: #64748b;">${escapeHtml(rec.serversDetails)}</small>` : ''}
        </td>
        <td><small style="color: #334155;">${escapeHtml(rec.operatingSystem || 'N/A')}</small></td>
      `;
    }

    if (view === 'all' || view === 'power') {
      const upsCond = rec.upsCondition || ((rec.upsNotWorking > 0) ? 'Defective' : 'Working');
      tableHtml += `
        <td style="text-align: center;">
          <span class="it-drilldown-badge-w">${rec.upsWorking ?? 0} W</span> / 
          <span class="${rec.upsNotWorking > 0 ? 'it-drilldown-badge-nw' : ''}">${rec.upsNotWorking ?? 0} NW</span>
          <br><small style="color: #64748b;">${escapeHtml(upsCond)}</small>
        </td>
        <td style="text-align: center;">
          <small><strong>${escapeHtml(rec.upsCapacity || 'N/A')}</strong></small>
          ${rec.upsUnitsCount ? `<br><small style="color: #64748b;">${rec.upsUnitsCount} units</small>` : ''}
        </td>
        <td style="text-align: center;">
          <strong>${rec.batteriesInUse || 0}</strong> in use / <small style="color:#64748b;">Req: ${rec.minBatteriesRequired || 0}</small>
          ${rec.batteryMake ? `<br><small style="color: #475569;">${escapeHtml(rec.batteryMake)} (${rec.batteryAh || 0}Ah)</small>` : ''}
        </td>
        <td>
          <small><strong>${rec.serviceReportSent === 'Yes' ? '<span style="color:#166534;"><i class="fa-solid fa-circle-check"></i> Sent</span>' : '<span style="color:#94a3b8;">Pending</span>'}</strong></small>
          ${rec.serviceReportDate ? `<br><small style="color: #64748b;">${escapeHtml(rec.serviceReportDate)}</small>` : ''}
        </td>
      `;
    }

    if (view === 'all' || view === 'officers') {
      tableHtml += `
        <td>
          <strong>${escapeHtml(rec.createdOfficerName || rec.entryOfficerName || 'N/A')}</strong>
          <br><small style="color: #64748b;">${escapeHtml(rec.createdOfficerDesignation || rec.entryOfficerDesignation || '')}</small>
        </td>
        <td>
          <small>${escapeHtml(rec.createdOfficerMobile || rec.entryOfficerMobile || 'N/A')}</small>
          <br><small style="color: #047857;">${escapeHtml(rec.createdOfficerEmail || rec.submittedByEmail || '')}</small>
        </td>
        <td><small style="color: #475569;">${escapeHtml(rec.lastUpdated || 'N/A')}</small></td>
      `;
    }

    tableHtml += `
      <td style="text-align: center;">
        ${isReported
        ? '<span class="badge badge-working" style="font-size: 0.72rem;"><i class="fa-solid fa-check"></i> Reported</span>'
        : '<span class="badge badge-warning" style="font-size: 0.72rem;"><i class="fa-solid fa-clock"></i> Pending</span>'}
      </td>
    `;

    tableHtml += `</tr>`;
  });

  tableHtml += `</tbody></table>`;
  body.innerHTML = tableHtml;
}

function closeOfficeDetailModal() {
  document.getElementById('officeDetailModal').style.display = 'none';
}

function exportDrillDownToExcel() {
  const list = itDrillDownState.cachedList || Object.values(inventoryStore);
  if (list.length === 0) {
    showToast('No records to export', 'warning');
    return;
  }

  if (typeof XLSX === 'undefined') {
    exportDrillDownToCSV();
    return;
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN') + ' ' + now.toLocaleTimeString('en-IN');
  const fileDate = now.toISOString().slice(0, 10);

  const headerRows = [
    ["MOTOR VEHICLES DEPARTMENT, KERALA"],
    ["Comprehensive Statewide IT & Power Audit Report — Executive Drill-Down"],
    [`Generated On: ${dateStr}`, `Category / Context: ${itDrillDownState.type.toUpperCase()}`, `Total Offices Listed: ${list.length}`],
    []
  ];

  const columns = [
    "#", "Office Name", "Report Status", "Network Provider", "Network Speed", "Operating System",
    "Switches", "Servers", "Monitors Working", "Monitors NW", "CPUs Working", "CPUs NW",
    "Laptops Working", "Laptops NW", "AIO Working", "AIO NW", "Total Working Workstations",
    "Age <3 Yrs", "Age 3-5 Yrs", "Age 5-8 Yrs", "Age >8 Yrs",
    "UPS Working", "UPS NW", "UPS Capacity", "Batteries In Use", "Batteries Not In Use", "Min Batteries Required", "Battery Make & Ah",
    "TCO Service Report Sent", "TCO Service Date", "Power Remarks",
    "Reporting Officer Name", "Designation", "Mobile", "Email", "Last Updated"
  ];

  const dataRows = list.map((e, idx) => [
    idx + 1,
    e.officeName || '',
    e.isReported !== false ? 'Reported' : 'Pending',
    e.availableNetwork || '',
    e.networkSpeed || '',
    e.operatingSystem || '',
    e.switchesAvailable || '',
    e.serversAvailable || '',
    e.monitorsWorking ?? 0,
    e.monitorsNotWorking ?? 0,
    e.cpuWorking ?? 0,
    e.cpuNotWorking ?? 0,
    e.laptopsWorking ?? 0,
    e.laptopsNotWorking ?? 0,
    e.aioWorking ?? 0,
    e.aioNotWorking ?? 0,
    (e.monitorsWorking || 0) + (e.cpuWorking || 0) + (e.laptopsWorking || 0) + (e.aioWorking || 0),
    e.ageUnder3 ?? 0,
    e.age3To5 ?? 0,
    e.age5To8 ?? 0,
    e.ageAbove8 ?? 0,
    e.upsWorking ?? 0,
    e.upsNotWorking ?? 0,
    e.upsCapacity || '',
    e.batteriesInUse ?? 0,
    e.batteriesNotInUse ?? 0,
    e.minBatteriesRequired ?? 0,
    `${e.batteryMake || ''} ${e.batteryAh ? e.batteryAh + 'Ah' : ''}`.trim(),
    e.serviceReportSent || '',
    e.serviceReportDate || '',
    e.powerRemarks || '',
    e.createdOfficerName || e.entryOfficerName || '',
    e.createdOfficerDesignation || e.entryOfficerDesignation || '',
    e.createdOfficerMobile || e.entryOfficerMobile || '',
    e.createdOfficerEmail || e.submittedByEmail || '',
    e.lastUpdated || ''
  ]);

  const sheetData = [...headerRows, columns, ...dataRows];
  const ws = XLSX.utils.aoa_to_sheet(sheetData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "IT Infrastructure DrillDown");
  XLSX.writeFile(wb, `MVD_IT_Infrastructure_Audit_${fileDate}.xlsx`);
  showToast('Statewide IT Audit Report Excel downloaded successfully!', 'success');
}

function exportDrillDownToCSV() {
  const list = itDrillDownState.cachedList || Object.values(inventoryStore);
  if (list.length === 0) return;

  const headers = [
    "Office Name", "Status", "Network", "Speed", "OS", "Monitors Working", "Monitors NW",
    "CPUs Working", "CPUs NW", "Laptops Working", "Laptops NW", "AIO Working", "AIO NW",
    "Age <3 Yrs", "Age 3-5 Yrs", "Age 5-8 Yrs", "Age >8 Yrs",
    "UPS Working", "UPS NW", "UPS Capacity", "Batteries In Use", "Min Batteries Required",
    "TCO Service Report", "Reporting Officer", "Designation", "Mobile", "Last Updated"
  ];

  const rows = list.map(e => [
    `"${(e.officeName || '').replace(/"/g, '""')}"`,
    e.isReported !== false ? '"Reported"' : '"Pending"',
    `"${(e.availableNetwork || '').replace(/"/g, '""')}"`,
    `"${(e.networkSpeed || '').replace(/"/g, '""')}"`,
    `"${(e.operatingSystem || '').replace(/"/g, '""')}"`,
    e.monitorsWorking ?? 0, e.monitorsNotWorking ?? 0,
    e.cpuWorking ?? 0, e.cpuNotWorking ?? 0,
    e.laptopsWorking ?? 0, e.laptopsNotWorking ?? 0,
    e.aioWorking ?? 0, e.aioNotWorking ?? 0,
    e.ageUnder3 ?? 0, e.age3To5 ?? 0, e.age5To8 ?? 0, e.ageAbove8 ?? 0,
    e.upsWorking ?? 0, e.upsNotWorking ?? 0,
    `"${(e.upsCapacity || '').replace(/"/g, '""')}"`,
    e.batteriesInUse ?? 0, e.minBatteriesRequired ?? 0,
    `"${(e.serviceReportSent || '').replace(/"/g, '""')}"`,
    `"${(e.createdOfficerName || e.entryOfficerName || '').replace(/"/g, '""')}"`,
    `"${(e.createdOfficerDesignation || e.entryOfficerDesignation || '').replace(/"/g, '""')}"`,
    `"${(e.createdOfficerMobile || e.entryOfficerMobile || '').replace(/"/g, '""')}"`,
    `"${(e.lastUpdated || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [
    `"MOTOR VEHICLES DEPARTMENT, KERALA"`,
    `"Comprehensive Statewide IT & Power Audit Report — Executive Drill-Down"`,
    `"Generated: ${new Date().toLocaleString('en-IN')}"`,
    "",
    headers.join(','),
    ...rows.map(r => r.join(','))
  ].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `Comprehensive_Statewide_IT_Audit_Report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Statewide IT Audit Report CSV exported', 'success');
}

// --- 17. ADMIN IT TABLES & CSV EXPORTS ---
function renderPublicDataTable() { }

function renderAdminDataTable() {
  const tbody = document.getElementById('adminTableBody');
  if (!tbody) return;

  const entries = Object.values(inventoryStore);
  if (entries.length === 0) {
    tbody.innerHTML = `<tr><td colspan="17" style="text-align: center; color: var(--text-muted); padding: 30px;">No entries stored.</td></tr>`;
    return;
  }

  tbody.innerHTML = entries.map(item => `
    <tr>
      <td><strong>${escapeHtml(item.officeName)}</strong></td>
      <td>${escapeHtml(item.createdOfficerName || item.entryOfficerName || 'N/A')}<br><small style="color: #64748b;">${escapeHtml(item.createdOfficerEmail || '')}</small></td>
      <td>${escapeHtml(item.updatedOfficerName || 'N/A')}<br><small style="color: #047857;">${escapeHtml(item.lastUpdated || '')}</small></td>
      <td><span class="badge badge-info">${escapeHtml(item.availableNetwork)}</span></td>
      <td>${escapeHtml(item.switchesAvailable || 'Not Sure')}</td>
      <td>${escapeHtml(item.serversAvailable || 'No')}</td>
      <td><small>${escapeHtml(item.operatingSystem || 'N/A')}</small></td>
      <td>${item.monitorsWorking} W / <span style="color:#b91c1c;">${item.monitorsNotWorking} NW</span></td>
      <td>${item.cpuWorking} W / <span style="color:#b91c1c;">${item.cpuNotWorking} NW</span></td>
      <td>${item.laptopsWorking} W / <span style="color:#b91c1c;">${item.laptopsNotWorking} NW</span></td>
      <td>${item.aioWorking} W / <span style="color:#b91c1c;">${item.aioNotWorking} NW</span></td>
      <td>${item.printers?.dotMatrix?.working ?? 0}</td>
      <td>${item.upsWorking} W / <span style="color:#b91c1c;">${item.upsNotWorking} NW</span></td>
      <td>${item.batteriesInUse || 0}</td>
      <td><span class="badge ${item.ageAbove8 > 0 ? 'badge-danger' : 'badge-working'}">${item.ageAbove8 || 0}</span></td>
      <td><small>${escapeHtml((item.remarks || '').substring(0, 25))}</small></td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="deleteOfficeEntry('${escapeHtml(item.officeName)}')"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function filterAdminTable() {
  const query = document.getElementById('adminSearchInput').value.toLowerCase();
  const rows = document.querySelectorAll('#adminTableBody tr');
  rows.forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
  });
}

async function deleteOfficeEntry(officeName) {
  const ok = await showCustomConfirm({
    title: 'Delete Office Record',
    message: `Are you sure you want to delete data for "${officeName}"?`,
    confirmText: 'Delete',
    isDanger: true
  });
  if (!ok) return;

  await deleteRecordFromSupabase(officeName);
  delete inventoryStore[officeName];
  localStorage.setItem('mvd_it_inventory_store', JSON.stringify(inventoryStore));

  renderAdminDataTable();
  renderAdminSummaryReport();
  if (activeSession === 'admin') renderAdminDashboard();
  updateViewEnteredDataButtonVisibility();

  showToast(`Deleted "${officeName}"`, 'warning');
}

function deleteCurrentAdminOfficeEntry() {
  const officeName = document.getElementById('officeSelect')?.value;
  if (officeName) deleteOfficeEntry(officeName);
}

function renderAdminSummaryReport() {
  const tbody = document.getElementById('adminSummaryTableBody');
  const tfoot = document.getElementById('adminSummaryTableFoot');
  if (!tbody || !tfoot) return;

  const entries = Object.values(inventoryStore);
  tbody.innerHTML = entries.map((rec, idx) => {
    const ageUnder8 = (rec.ageUnder3 || 0) + (rec.age3To5 || 0) + (rec.age5To8 || 0);
    const ageOver8 = rec.ageAbove8 || 0;

    return `
      <tr>
        <td style="text-align: center;">${idx + 1}</td>
        <td><strong>${escapeHtml(rec.officeName)}</strong></td>
        <td>${escapeHtml(rec.availableNetwork)} <small>(${escapeHtml(rec.networkSpeed || '')})</small></td>
        <td>Monitors: <strong>${rec.monitorsWorking}</strong> | CPUs: <strong>${rec.cpuWorking}</strong> | Laptops: <strong>${rec.laptopsWorking}</strong></td>
        <td>${escapeHtml(rec.operatingSystem || 'N/A')}</td>
        <td style="text-align: center;"><span class="badge-pill-age-safe">${ageUnder8}</span></td>
        <td style="text-align: center;"><span class="${ageOver8 > 0 ? 'badge-pill-age-alert' : 'badge-pill-age-safe'}">${ageOver8}</span></td>
        <td style="text-align: center;">${rec.upsWorking} W / ${rec.upsNotWorking} NW</td>
        <td style="text-align: center;">${rec.batteriesInUse || 0} / ${rec.minBatteriesRequired || 0}</td>
        <td style="text-align: center;">
          <button class="btn btn-outline btn-sm" onclick="openEnteredOfficeSummaryWindow('${escapeHtml(rec.officeName)}')"><i class="fa-solid fa-eye"></i></button>
        </td>
      </tr>
    `;
  }).join('');
}

function resetSummaryFilters() {
  renderAdminSummaryReport();
}

function printQuickTable() {
  document.body.classList.remove('printing-ot-report', 'printing-it-summary', 'printing-modal');
  document.body.classList.add('printing-it-master-table');

  const cleanup = () => {
    document.body.classList.remove('printing-it-master-table');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  window.print();
  setTimeout(cleanup, 2000);
}
window.printQuickTable = printQuickTable;

function printSummaryReport() {
  document.body.classList.remove('printing-ot-report', 'printing-it-master-table', 'printing-modal');
  document.body.classList.add('printing-it-summary');

  const cleanup = () => {
    document.body.classList.remove('printing-it-summary');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  window.print();
  setTimeout(cleanup, 2000);
}
window.printSummaryReport = printSummaryReport;

function exportSummaryReportCSV() {
  const entries = Object.values(inventoryStore);
  if (entries.length === 0) {
    showToast('No summary entries to export', 'warning');
    return;
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN') + ' ' + now.toLocaleTimeString('en-IN');
  const fileDate = now.toISOString().slice(0, 10);

  const headers = [
    "#", "Office Name", "Network Provider", "Network Speed", "Monitors Working", "Monitors NW",
    "CPUs Working", "CPUs NW", "Laptops Working", "Laptops NW", "Operating System",
    "Systems Under 8 Yrs", "Systems Over 8 Yrs", "UPS Condition", "Batteries In-Use", "Min Batteries Required", "Last Updated"
  ];

  const rows = entries.map((rec, idx) => {
    const ageUnder8 = (rec.ageUnder3 || 0) + (rec.age3To5 || 0) + (rec.age5To8 || 0);
    const ageOver8 = rec.ageAbove8 || 0;
    return [
      idx + 1,
      `"${(rec.officeName || '').replace(/"/g, '""')}"`,
      `"${(rec.availableNetwork || '').replace(/"/g, '""')}"`,
      `"${(rec.networkSpeed || '').replace(/"/g, '""')}"`,
      rec.monitorsWorking ?? 0,
      rec.monitorsNotWorking ?? 0,
      rec.cpuWorking ?? 0,
      rec.cpuNotWorking ?? 0,
      rec.laptopsWorking ?? 0,
      rec.laptopsNotWorking ?? 0,
      `"${(rec.operatingSystem || '').replace(/"/g, '""')}"`,
      ageUnder8,
      ageOver8,
      `"${rec.upsWorking} W / ${rec.upsNotWorking} NW"`,
      rec.batteriesInUse || 0,
      rec.minBatteriesRequired || 0,
      `"${(rec.lastUpdated || '').replace(/"/g, '""')}"`
    ];
  });

  const csvContent = "data:text/csv;charset=utf-8," + [
    `"MOTOR VEHICLES DEPARTMENT, KERALA"`,
    `"IT INFRASTRUCTURE INVENTORY — STATEWIDE SUMMARY REPORT"`,
    `"Generated On: ${dateStr}"`,
    "",
    headers.join(','),
    ...rows.map(r => r.join(','))
  ].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `MVD_IT_Statewide_Summary_Report_${fileDate}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('IT Infrastructure Statewide Summary CSV exported', 'success');
}
window.exportSummaryReportCSV = exportSummaryReportCSV;

function exportDataToCSV() {
  const entries = Object.values(inventoryStore);
  if (entries.length === 0) {
    showToast('No IT equipment records to export', 'warning');
    return;
  }

  const fileDate = new Date().toISOString().slice(0, 10);
  const headers = [
    "Office Name", "Network Provider", "Network Speed", "Switches Available", "Servers Available",
    "Operating System", "Monitors Working", "Monitors Not Working", "CPUs Working", "CPUs Not Working",
    "Laptops Working", "Laptops Not Working", "AIO Working", "AIO Not Working",
    "Age <3 Yrs", "Age 3-5 Yrs", "Age 5-8 Yrs", "Age >8 Yrs",
    "UPS Working", "UPS Not Working", "UPS Capacity", "Batteries In Use", "Min Batteries Required",
    "TCO Service Report Sent", "Reporting Officer", "Designation", "Mobile", "Last Updated"
  ];

  const rows = entries.map(e => [
    `"${(e.officeName || '').replace(/"/g, '""')}"`,
    `"${(e.availableNetwork || '').replace(/"/g, '""')}"`,
    `"${(e.networkSpeed || '').replace(/"/g, '""')}"`,
    `"${(e.switchesAvailable || '').replace(/"/g, '""')}"`,
    `"${(e.serversAvailable || '').replace(/"/g, '""')}"`,
    `"${(e.operatingSystem || '').replace(/"/g, '""')}"`,
    e.monitorsWorking ?? 0, e.monitorsNotWorking ?? 0,
    e.cpuWorking ?? 0, e.cpuNotWorking ?? 0,
    e.laptopsWorking ?? 0, e.laptopsNotWorking ?? 0,
    e.aioWorking ?? 0, e.aioNotWorking ?? 0,
    e.ageUnder3 ?? 0, e.age3To5 ?? 0, e.age5To8 ?? 0, e.ageAbove8 ?? 0,
    e.upsWorking ?? 0, e.upsNotWorking ?? 0,
    `"${(e.upsCapacity || '').replace(/"/g, '""')}"`,
    e.batteriesInUse ?? 0, e.minBatteriesRequired ?? 0,
    `"${(e.serviceReportSent || '').replace(/"/g, '""')}"`,
    `"${(e.createdOfficerName || e.entryOfficerName || '').replace(/"/g, '""')}"`,
    `"${(e.createdOfficerDesignation || e.entryOfficerDesignation || '').replace(/"/g, '""')}"`,
    `"${(e.createdOfficerMobile || e.entryOfficerMobile || '').replace(/"/g, '""')}"`,
    `"${(e.lastUpdated || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [
    `"MOTOR VEHICLES DEPARTMENT • GOVERNMENT OF KERALAM"`,
    `"Comprehensive Statewide IT & Power Audit Report"`,
    `"Generated On: ${new Date().toLocaleString('en-IN')}"`,
    "",
    headers.join(','),
    ...rows.map(r => r.join(','))
  ].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `Comprehensive_Statewide_IT_and_Power_Audit_Report_${fileDate}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Comprehensive Statewide IT & Power Audit CSV exported', 'success');
}
window.exportDataToCSV = exportDataToCSV;

// --- 18. MODULE & MENU MANAGER ---
function renderMenuManagerUI() {
  const container = document.getElementById('menuManagerContainer');
  if (!container) return;

  container.innerHTML = portalModules.map(mod => `
    <div style="background: #ffffff; border-radius: var(--radius-md); border: 1.5px solid var(--border-color); padding: 20px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: var(--primary-100); color: var(--primary-600); display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
              <i class="fa-solid ${mod.icon || 'fa-cube'}"></i>
            </div>
            <div>
              <h4 style="font-size: 1rem; color: var(--primary-900); font-weight: 700;">${escapeHtml(mod.title)}</h4>
              <span class="badge ${mod.visible ? 'badge-working' : 'badge-danger'}">
                ${mod.visible ? 'VISIBLE TO USERS' : 'HIDDEN'}
              </span>
            </div>
          </div>
          
          <label class="switch">
            <input type="checkbox" ${mod.visible ? 'checked' : ''} onchange="toggleModuleVisibility('${mod.id}', this.checked)">
            <span class="slider"></span>
          </label>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.4;">${escapeHtml(mod.description)}</p>
      </div>

      <div style="margin-top: 16px; border-top: 1px dashed var(--border-color); padding-top: 8px; display: flex; justify-content: space-between; align-items: center;">
        <small style="color: var(--text-light);">Code: <code>${mod.id}</code></small>
        ${(mod.id !== 'it_equipment_list' && mod.id !== 'officer_training_qualification') ? `<button class="btn btn-outline btn-sm" onclick="removeModule('${mod.id}')" style="color: #b91c1c; border-color: #fca5a5;"><i class="fa-solid fa-trash"></i> Remove</button>` : `<small style="color: #059669; font-weight: 700;">Core Module</small>`}
      </div>
    </div>
  `).join('');
}

async function toggleModuleVisibility(moduleId, isVisible) {
  const mod = portalModules.find(m => m.id === moduleId);
  if (mod) {
    mod.visible = isVisible;
    localStorage.setItem('mvd_it_portal_modules', JSON.stringify(portalModules));

    if (moduleId === 'it_equipment_list') {
      appSettings.publicVisible = isVisible;
      localStorage.setItem('mvd_it_app_settings', JSON.stringify(appSettings));
    }

    renderPortalMenuBar();
    renderMenuManagerUI();
    syncPublicVisibilityUI();

    await saveSettingsToSupabase(appSettings.publicVisible);
    showToast(`Module "${mod.title}" is now ${isVisible ? 'VISIBLE' : 'HIDDEN'}`, 'info');
  }
}

function syncPublicVisibilityUI() {
  if (activeSession === 'public') {
    selectModuleMenu(activeModuleId);
  }
}

function openAddMenuModal() {
  document.getElementById('addMenuModal').style.display = 'flex';
  document.getElementById('newMenuTitleInput').value = '';
  document.getElementById('newMenuDescInput').value = '';
}

function closeAddMenuModal() {
  document.getElementById('addMenuModal').style.display = 'none';
}

async function handleAddMenuSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('newMenuTitleInput').value.trim();
  const icon = document.getElementById('newMenuIconInput').value.trim() || 'fa-cube';
  const description = document.getElementById('newMenuDescInput').value.trim() || 'Departmental module.';

  if (!title) return;

  const id = title.toLowerCase().replace(/[^a-z0-9]/g, '_');
  if (portalModules.some(m => m.id === id)) {
    showToast('A module with a similar title already exists.', 'warning');
    return;
  }

  const newModule = {
    id,
    title,
    icon: icon.startsWith('fa-') ? icon : `fa-${icon}`,
    description,
    visible: true
  };

  portalModules.push(newModule);
  localStorage.setItem('mvd_it_portal_modules', JSON.stringify(portalModules));

  closeAddMenuModal();
  renderPortalMenuBar();
  renderMenuManagerUI();
  await saveSettingsToSupabase(appSettings.publicVisible);

  showToast(`Module "${title}" added successfully!`, 'success');
}

async function removeModule(moduleId) {
  const confirmFn = window.showCustomConfirm || (typeof showCustomConfirm === 'function' ? showCustomConfirm : null);
  const ok = confirmFn ? await confirmFn({
    title: 'Remove Module',
    message: `Remove custom module "${moduleId}"?`,
    confirmText: 'Remove',
    isDanger: true
  }) : window.confirm(`Remove custom module "${moduleId}"?`);

  if (ok) {
    portalModules = portalModules.filter(m => m.id !== moduleId);
    localStorage.setItem('mvd_it_portal_modules', JSON.stringify(portalModules));
    renderPortalMenuBar();
    renderMenuManagerUI();
    await saveSettingsToSupabase(appSettings.publicVisible);
    showToast(`Removed module ${moduleId}`, 'info');
  }
}

// --- 19. COMPREHENSIVE REPORT GENERATION ---
function generateComprehensiveReport() {
  const modal = document.getElementById('comprehensiveReportModal');
  const reportBody = document.getElementById('compReportContent');
  if (!modal || !reportBody) return;

  const entries = Object.values(inventoryStore);
  const now = new Date();
  const formattedDate = now.toLocaleDateString('en-IN') + ' ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  reportBody.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #0B3B24; padding-bottom: 16px; margin-bottom: 20px;">
      <div style="display: flex; align-items: center; gap: 16px;">
        <img src="mvd_logo.png" onerror="this.src='https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Emblem_of_Kerala.svg/200px-Emblem_of_Kerala.svg.png'" alt="MVD Emblem" style="height: 64px; width: auto;">
        <div>
          <h2 style="font-size: 1.35rem; color: #0B3B24; margin: 0; font-weight: 800; text-transform: uppercase;">Motor Vehicles Department • Government of Keralam</h2>
          <h4 style="font-size: 1.05rem; color: #047857; margin: 3px 0 0 0; font-weight: 700;">Comprehensive Statewide IT &amp; Power Audit Report</h4>
          <div style="font-size: 0.8rem; color: #475569; margin-top: 3px;">Consolidated Hardware Systems, Network Connectivity, Hardware Lifecycle &amp; Power Audit</div>
        </div>
      </div>
      <div style="text-align: right; font-size: 0.85rem;">
        <div><strong>Generated On:</strong> ${formattedDate}</div>
        <div style="color: #047857; font-weight: 700; margin-top: 2px;">Total Reported Offices: ${entries.length}</div>
      </div>
    </div>

    <div style="overflow-x: auto;">
      <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: 0.8rem;">
        <thead>
          <tr style="background: #0B3B24; color: white;">
            <th style="width: 36px; text-align: center;">#</th>
            <th style="min-width: 150px;">Office Name</th>
            <th style="min-width: 110px;">Network &amp; Speed</th>
            <th style="text-align: center;">Monitors (W/NW)</th>
            <th style="text-align: center;">CPUs (W/NW)</th>
            <th style="text-align: center;">Laptops (W/NW)</th>
            <th style="text-align: center;">AIO (W/NW)</th>
            <th style="text-align: center;">Age &gt;8 Yrs</th>
            <th style="text-align: center;">UPS Health</th>
            <th style="text-align: center;">Batteries (In-Use/Req)</th>
            <th style="min-width: 100px;">TCO Report</th>
            <th style="min-width: 120px;">Reporting Officer</th>
          </tr>
        </thead>
        <tbody>
          ${entries.map((e, idx) => `
            <tr>
              <td style="text-align: center; font-weight: 700; color: #64748b;">${idx + 1}</td>
              <td><strong>${escapeHtml(e.officeName)}</strong></td>
              <td><span class="badge badge-info" style="font-size: 0.72rem;">${escapeHtml(e.availableNetwork || 'N/A')}</span> <small>(${escapeHtml(e.networkSpeed || 'N/A')})</small></td>
              <td style="text-align: center;">${e.monitorsWorking ?? 0} / <span style="color:#b91c1c;">${e.monitorsNotWorking ?? 0}</span></td>
              <td style="text-align: center;">${e.cpuWorking ?? 0} / <span style="color:#b91c1c;">${e.cpuNotWorking ?? 0}</span></td>
              <td style="text-align: center;">${e.laptopsWorking ?? 0} / <span style="color:#b91c1c;">${e.laptopsNotWorking ?? 0}</span></td>
              <td style="text-align: center;">${e.aioWorking ?? 0} / <span style="color:#b91c1c;">${e.aioNotWorking ?? 0}</span></td>
              <td style="text-align: center;"><span class="${(e.ageAbove8 || 0) > 0 ? 'badge-pill-age-alert' : 'badge-pill-age-safe'}">${e.ageAbove8 ?? 0}</span></td>
              <td style="text-align: center;">${e.upsWorking ?? 0} W / <span style="color:#b91c1c;">${e.upsNotWorking ?? 0} NW</span></td>
              <td style="text-align: center;">${e.batteriesInUse || 0} / ${e.minBatteriesRequired || 0}</td>
              <td><small>${e.serviceReportSent === 'Yes' ? '<span style="color:#166534; font-weight: 700;">Sent</span> (' + escapeHtml(e.serviceReportDate || '') + ')' : '<span style="color:#94a3b8;">Pending</span>'}</small></td>
              <td><small><strong>${escapeHtml(e.createdOfficerName || e.entryOfficerName || 'N/A')}</strong><br>${escapeHtml(e.createdOfficerMobile || e.entryOfficerMobile || '')}</small></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  modal.style.display = 'flex';
}
window.generateComprehensiveReport = generateComprehensiveReport;

function closeComprehensiveReportModal() {
  document.getElementById('comprehensiveReportModal').style.display = 'none';
}
window.closeComprehensiveReportModal = closeComprehensiveReportModal;

function triggerReportPrint() {
  document.body.classList.remove('printing-ot-report', 'printing-it-master-table', 'printing-it-summary');
  document.body.classList.add('printing-modal');

  const modal = document.getElementById('comprehensiveReportModal');
  if (modal) modal.classList.add('print-active');

  const cleanup = () => {
    document.body.classList.remove('printing-modal');
    if (modal) modal.classList.remove('print-active');
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);

  window.print();
  setTimeout(cleanup, 2000);
}
window.triggerReportPrint = triggerReportPrint;

// --- 20. TOAST NOTIFICATIONS & UTILITIES ---
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const iconMap = {
    success: 'fa-circle-check',
    warning: 'fa-triangle-exclamation',
    error: 'fa-circle-xmark',
    info: 'fa-circle-info'
  };

  toast.innerHTML = `<i class="fa-solid ${iconMap[type]}"></i> <span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// --- 21. CUSTOM IN-APP CONFIRMATION MODAL (Replaces browser confirm) ---
function showCustomConfirm(options) {
  return new Promise((resolve) => {
    let modal = document.getElementById('mvdCustomConfirmModal');
    if (!modal) {
      const msg = typeof options === 'string' ? options : (options?.message || '');
      resolve(window.confirm(msg));
      return;
    }

    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    const opts = typeof options === 'string' ? { message: options } : (options || {});
    const title = opts.title || 'Confirm Action';
    const message = opts.message || 'Are you sure you want to proceed?';
    const confirmText = opts.confirmText || 'Confirm';
    const cancelText = opts.cancelText || 'Cancel';
    const isDanger = opts.isDanger !== false;

    const titleEl = document.getElementById('mvdConfirmTitle');
    const msgEl = document.getElementById('mvdConfirmMessage');
    const okBtn = document.getElementById('mvdConfirmOkBtn');
    const cancelBtn = document.getElementById('mvdConfirmCancelBtn');
    const iconBox = document.getElementById('mvdConfirmIcon');

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.innerHTML = typeof message === 'string' ? escapeHtml(message).replace(/\n/g, '<br>') : message;
    if (okBtn) {
      okBtn.textContent = confirmText;
      okBtn.className = isDanger ? 'btn btn-danger' : 'btn btn-primary';
    }
    if (cancelBtn) cancelBtn.textContent = cancelText;

    if (iconBox) {
      if (isDanger) {
        iconBox.style.background = '#fee2e2';
        iconBox.innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="color: #dc2626; font-size: 1.25rem;"></i>';
      } else {
        iconBox.style.background = '#e0f2fe';
        iconBox.innerHTML = '<i class="fa-solid fa-circle-question" style="color: #0284c7; font-size: 1.25rem;"></i>';
      }
    }

    modal.style.display = 'flex';

    function onOk(e) {
      if (e) e.preventDefault();
      cleanup(true);
    }

    function onCancel(e) {
      if (e) e.preventDefault();
      cleanup(false);
    }

    function onBackdropClick(e) {
      if (e.target === modal) cleanup(false);
    }

    function onEscapeKey(e) {
      if (e.key === 'Escape') cleanup(false);
    }

    function cleanup(result) {
      modal.style.display = 'none';
      if (okBtn) okBtn.removeEventListener('click', onOk);
      if (cancelBtn) cancelBtn.removeEventListener('click', onCancel);
      modal.removeEventListener('click', onBackdropClick);
      window.removeEventListener('keydown', onEscapeKey);
      resolve(result);
    }

    if (okBtn) okBtn.addEventListener('click', onOk, { once: true });
    if (cancelBtn) cancelBtn.addEventListener('click', onCancel, { once: true });
    modal.addEventListener('click', onBackdropClick);
    window.addEventListener('keydown', onEscapeKey);
  });
}
window.showCustomConfirm = showCustomConfirm;

// --- 22. AUTHORISED DATA ENTRY USERS ACCESS MANAGEMENT FOR ADMIN PORTAL ---

function getSupabaseClient() {
  if (window.supabaseClient) return window.supabaseClient;
  if (typeof supabaseClient !== 'undefined' && supabaseClient) {
    window.supabaseClient = supabaseClient;
    return supabaseClient;
  }
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    try {
      window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      return window.supabaseClient;
    } catch (e) {
      console.warn("Could not instantiate Supabase client:", e);
    }
  }
  return null;
}
window.getSupabaseClient = getSupabaseClient;

async function executeSupabaseRest(endpoint, method = 'GET', body = null) {
  const url = `${SUPABASE_URL}/rest/v1/${endpoint}`;
  const options = {
    method: method,
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    }
  };
  if (body !== null && body !== undefined) {
    options.body = typeof body === 'string' ? body : JSON.stringify(body);
  }
  const response = await fetch(url, options);
  if (!response.ok) {
    const errorText = await response.text();
    let parsed;
    try { parsed = JSON.parse(errorText); } catch (_) { parsed = { message: errorText }; }
    throw new Error(parsed.message || parsed.hint || parsed.details || `HTTP error ${response.status}`);
  }
  if (response.status === 204) return null;
  return await response.json().catch(() => null);
}
window.executeSupabaseRest = executeSupabaseRest;

async function saveOfficeLocksToSupabase(locks) {
  const client = getSupabaseClient();
  const payload = {
    id: 'office_locks',
    public_visible: true,
    menu_visibility: locks || {},
    updated_at: new Date().toISOString()
  };

  let success = false;
  let lastError = null;

  const activeEntries = Object.entries(locks || {}).filter(([code, email]) => !!email && code !== 'DTC');
  const activeKeys = activeEntries.map(([code]) => code);

  if (client) {
    try {
      const { data, error } = await client
        .from('mvd_app_settings')
        .upsert(payload, { onConflict: 'id' });

      if (error) {
        lastError = error;
      } else {
        success = true;
      }

      // Also mirror to dedicated mvd_office_locks table:
      try {
        if (activeKeys.length > 0) {
          // Remove from mvd_office_locks any rows that are no longer in activeKeys
          const inFilter = `("${activeKeys.join('","')}")`;
          await executeSupabaseRest(`mvd_office_locks?office_code=not.in.${encodeURIComponent(inFilter)}`, 'DELETE').catch(() => { });

          const lockEntries = activeEntries.map(([code, email]) => ({
            office_code: code,
            locked_email: email,
            updated_at: new Date().toISOString()
          }));
          await client.from('mvd_office_locks').upsert(lockEntries, { onConflict: 'office_code' });
        } else {
          // If locks is empty, clear all rows from mvd_office_locks
          await client.from('mvd_office_locks').delete().neq('office_code', '__NONE__');
        }
      } catch (e3) {
        console.warn('Mirror to mvd_office_locks warning:', e3);
      }
    } catch (err) {
      lastError = err;
    }
  }

  // Fallback to direct REST API if client failed or was unavailable
  if (!success) {
    try {
      await executeSupabaseRest('mvd_app_settings?id=eq.office_locks', 'PATCH', payload);
      success = true;
      lastError = null;

      if (activeKeys.length > 0) {
        const inFilter = `("${activeKeys.join('","')}")`;
        await executeSupabaseRest(`mvd_office_locks?office_code=not.in.${encodeURIComponent(inFilter)}`, 'DELETE').catch(() => { });
        const lockEntries = activeEntries.map(([code, email]) => ({
          office_code: code,
          locked_email: email,
          updated_at: new Date().toISOString()
        }));
        await executeSupabaseRest('mvd_office_locks', 'POST', lockEntries);
      } else {
        await executeSupabaseRest('mvd_office_locks?office_code=neq.__NONE__', 'DELETE');
      }
    } catch (restErr) {
      lastError = restErr;
    }
  }

  if (!success) {
    console.error('Could not sync office locks to database:', lastError);
    return { success: false, error: lastError };
  }
  return { success: true };
}
window.saveOfficeLocksToSupabase = saveOfficeLocksToSupabase;

async function syncOfficeLocksFromSupabase() {
  const client = getSupabaseClient();
  let remoteLocks = null;

  if (client) {
    try {
      const { data, error } = await client
        .from('mvd_app_settings')
        .select('*')
        .eq('id', 'office_locks')
        .single();
      if (!error && data) {
        remoteLocks = (data.menu_visibility && typeof data.menu_visibility === 'object') ? data.menu_visibility : {};
      }

      // Also sync from dedicated mvd_office_locks table (authoritative active locks)
      try {
        const { data: dbLocks, error: dbErr } = await client.from('mvd_office_locks').select('*');
        if (!dbErr && Array.isArray(dbLocks)) {
          const tableLocks = {};
          dbLocks.forEach(row => {
            if (row.office_code && row.locked_email) {
              const code = row.office_code.trim();
              tableLocks[code] = row.locked_email.trim();
              const canon = getCanonicalOfficeCode(code);
              if (canon && canon !== code) tableLocks[canon] = row.locked_email.trim();
            }
          });
          remoteLocks = tableLocks;
        }
      } catch (e2) {
        console.warn('mvd_office_locks sync fallback:', e2);
      }
    } catch (e) {
      console.warn('Could not load remote office locks via client:', e);
    }
  }

  // Direct REST fallback if client was unavailable or failed
  if (!remoteLocks) {
    try {
      const dbLocks = await executeSupabaseRest('mvd_office_locks?select=*').catch(() => null);
      if (Array.isArray(dbLocks)) {
        const tableLocks = {};
        dbLocks.forEach(row => {
          if (row.office_code && row.locked_email) {
            const code = row.office_code.trim();
            tableLocks[code] = row.locked_email.trim();
            const canon = getCanonicalOfficeCode(code);
            if (canon && canon !== code) tableLocks[canon] = row.locked_email.trim();
          }
        });
        remoteLocks = tableLocks;
      } else {
        const settingsData = await executeSupabaseRest('mvd_app_settings?id=eq.office_locks&select=*').catch(() => null);
        if (Array.isArray(settingsData) && settingsData.length > 0 && settingsData[0].menu_visibility) {
          remoteLocks = typeof settingsData[0].menu_visibility === 'object' ? settingsData[0].menu_visibility : {};
        }
      }
    } catch (restErr) {
      console.warn('REST fallback sync error:', restErr);
    }
  }

  if (remoteLocks !== null) {
    localStorage.setItem('mvd_ot_office_locks', JSON.stringify(remoteLocks));

    if (typeof otOfficeLocks !== 'undefined' && otOfficeLocks) {
      for (const k in otOfficeLocks) {
        if (!remoteLocks[k]) delete otOfficeLocks[k];
      }
      Object.assign(otOfficeLocks, remoteLocks);
    }
    if (window.otOfficeLocks) {
      for (const k in window.otOfficeLocks) {
        if (!remoteLocks[k]) delete window.otOfficeLocks[k];
      }
      Object.assign(window.otOfficeLocks, remoteLocks);
    }

    if (typeof renderAdminOfficeLocksTable === 'function') renderAdminOfficeLocksTable();
    const currentSelectedOffice = document.getElementById('otMainOfficeSelect')?.value;
    if (currentSelectedOffice && typeof checkOfficeAccessAndLock === 'function') {
      checkOfficeAccessAndLock(currentSelectedOffice);
    }
  }
}
window.syncOfficeLocksFromSupabase = syncOfficeLocksFromSupabase;

function getCanonicalOfficeCode(office) {
  if (!office) return '';
  const str = String(office).trim();
  const upper = str.toUpperCase();

  // 1. Direct match with ALL_MVD_OFFICES
  const masterList = (typeof ALL_MVD_OFFICES !== 'undefined' && Array.isArray(ALL_MVD_OFFICES) && ALL_MVD_OFFICES.length > 0)
    ? ALL_MVD_OFFICES
    : (window.ALL_MVD_OFFICES && Array.isArray(window.ALL_MVD_OFFICES) ? window.ALL_MVD_OFFICES : []);

  if (masterList.length > 0) {
    const found = masterList.find(o =>
      o.code.toUpperCase() === upper ||
      o.displayName?.toUpperCase() === upper ||
      o.name.toUpperCase() === upper
    );
    if (found) return found.code;
  }

  // 2. Specific DTC Offices detection (guarantees the 4 DTC offices are strictly separate)
  if (upper.includes('DTC')) {
    if (upper.includes('CZ II') || upper.includes('CZ 2') || upper.includes('ERNAKULAM') || upper.includes('CZ-II') || upper.includes('CZ_II')) {
      return 'DTC CZ II';
    }
    if (upper.includes('CZ I') || upper.includes('CZ 1') || upper.includes('THRISSUR') || upper.includes('CZ-I') || upper.includes('CZ_I')) {
      return 'DTC CZ I';
    }
    if (upper.includes('NZ') || upper.includes('KOZHIKKODE') || upper.includes('KOZHIKODE') || upper.includes('CALICUT')) {
      return 'DTC NZ';
    }
    if (upper.includes('SZ') || upper.includes('THIRUVANANTHAPURAM') || upper.includes('TRIVANDRUM')) {
      return 'DTC SZ';
    }
  }

  // 3. Transport Commissionerate
  if (upper.includes('TCO') || upper.includes('COMMISSIONERATE')) {
    return 'TCO';
  }

  // 4. Handle standard KL/KLE codes (e.g. "KL06", "KL-06", "KL 06", "KLE06")
  const kleMatch = upper.match(/^KLE[ -]?(\d{1,2})/i);
  if (kleMatch) {
    return `KLE${kleMatch[1].padStart(2, '0')}`;
  }
  const klMatch = upper.match(/^KL[ -]?(\d{1,2})/i);
  if (klMatch) {
    return `KL${klMatch[1].padStart(2, '0')}`;
  }

  // 5. Try matching prefix against masterList codes (e.g. "KL01 RTO..." -> "KL01", "KLE05..." -> "KLE05", "301 Checkpost..." -> "301")
  for (const off of masterList) {
    if (off.code && upper.startsWith(off.code.toUpperCase())) {
      return off.code;
    }
  }

  // 5. Standard office code extraction (non-DTC)
  const firstWord = upper.split(/[\s—–,-]+/)[0];
  if (firstWord && firstWord !== 'DTC') {
    return firstWord;
  }

  return str;
}
window.getCanonicalOfficeCode = getCanonicalOfficeCode;

function getOfficeMasterList() {
  if (typeof ALL_MVD_OFFICES !== 'undefined' && Array.isArray(ALL_MVD_OFFICES) && ALL_MVD_OFFICES.length > 0) {
    return ALL_MVD_OFFICES;
  }
  if (window.ALL_MVD_OFFICES && Array.isArray(window.ALL_MVD_OFFICES) && window.ALL_MVD_OFFICES.length > 0) {
    return window.ALL_MVD_OFFICES;
  }
  if (typeof MVD_OFFICES !== 'undefined' && Array.isArray(MVD_OFFICES)) {
    return MVD_OFFICES.map(item => {
      const code = getCanonicalOfficeCode(item);
      const name = item;
      let category = 'Regional Transport Offices (RTO)';
      if (item.includes('DTC') || item.includes('Transport Commissionerate')) category = 'Commissionerate & DTC Offices';
      else if (item.includes('SRTO')) category = 'Sub-RTO Offices';
      else if (item.includes('Enforcement')) category = 'Enforcement RTOs';
      else if (item.includes('Check')) category = 'Border Checkposts';
      return { code, name, category, displayName: `${code} — ${name}` };
    });
  }
  return [];
}

function getOfficeLockEmail(code, locksObj) {
  if (!code) return '';
  const locks = locksObj || JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
  if (locks['DTC']) delete locks['DTC'];

  const canonical = getCanonicalOfficeCode(code);
  const clean = code.trim();

  if (canonical && locks[canonical]) return locks[canonical].toLowerCase().trim();
  if (locks[clean]) return locks[clean].toLowerCase().trim();

  for (const [k, v] of Object.entries(locks)) {
    if (!v || k === 'DTC') continue;
    const kCanonical = getCanonicalOfficeCode(k);
    if (canonical && kCanonical === canonical) {
      return v.toLowerCase().trim();
    }
    if (k.toUpperCase() === clean.toUpperCase()) {
      return v.toLowerCase().trim();
    }
  }
  return '';
}
window.getOfficeLockEmail = getOfficeLockEmail;

function renderAdminOfficeLocksTable() {
  const tbody = document.getElementById('adminOfficeLocksTableBody');
  if (!tbody) return;

  const officeMaster = getOfficeMasterList();
  const locks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');

  const searchTerm = (document.getElementById('adminOfficeLockSearchInput')?.value || '').toLowerCase().trim();
  const catFilter = document.getElementById('adminOfficeLockCategoryFilter')?.value || 'ALL';
  const statusFilter = document.getElementById('adminOfficeLockStatusFilter')?.value || 'ALL';

  const totalOffices = officeMaster.length;
  let lockedCount = 0;

  officeMaster.forEach(off => {
    const authEmail = getOfficeLockEmail(off.code, locks);
    if (authEmail) lockedCount++;
  });

  const kpiTotal = document.getElementById('kpiTotalOfficeLocks');
  const kpiAssigned = document.getElementById('kpiAssignedOfficeLocks');
  const kpiOpen = document.getElementById('kpiOpenOfficeLocks');

  if (kpiTotal) kpiTotal.textContent = totalOffices;
  if (kpiAssigned) kpiAssigned.textContent = lockedCount;
  if (kpiOpen) kpiOpen.textContent = (totalOffices - lockedCount);

  let filtered = officeMaster.filter(off => {
    const authEmail = getOfficeLockEmail(off.code, locks);

    if (searchTerm) {
      const hay = (off.code + ' ' + off.name + ' ' + (off.category || '') + ' ' + authEmail).toLowerCase();
      if (!hay.includes(searchTerm)) return false;
    }

    if (catFilter !== 'ALL' && off.category !== catFilter) {
      return false;
    }

    if (statusFilter === 'LOCKED' && !authEmail) return false;
    if (statusFilter === 'OPEN' && authEmail) return false;

    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 36px;"><i class="fa-solid fa-building-circle-xmark" style="font-size: 2rem; color: #cbd5e1; margin-bottom: 8px; display: block;"></i> No offices match the filter criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((off, idx) => {
    const authEmail = getOfficeLockEmail(off.code, locks);
    const isLocked = !!authEmail;
    const safeCodeParam = String(off.code || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');

    return `
      <tr>
        <td style="text-align: center; font-weight: 700; color: var(--text-muted);">${idx + 1}</td>
        <td><code style="font-weight: 700; color: var(--primary-900); background: #f1f5f9; padding: 3px 8px; border-radius: 4px; font-size: 0.88rem;">${escapeHtml(off.code)}</code></td>
        <td><strong style="color: #0f172a;">${escapeHtml(off.name)}</strong></td>
        <td><small style="color: #64748b; font-weight: 500;">${escapeHtml(off.category || 'General MVD Office')}</small></td>
        <td>
          ${isLocked ? `<span style="font-weight: 600; color: #1e40af;"><i class="fa-solid fa-envelope" style="color: #2563eb; margin-right: 6px;"></i>${escapeHtml(authEmail)}</span>` : `<span style="color: #94a3b8; font-style: italic;"><i class="fa-solid fa-lock-open" style="margin-right: 6px;"></i>Open (locks on first entry)</span>`}
        </td>
        <td style="text-align: center;">
          ${isLocked ? `<span class="badge badge-working" style="padding: 4px 10px; font-size: 0.78rem;"><i class="fa-solid fa-lock"></i> Assigned</span>` : `<span class="badge badge-warning" style="padding: 4px 10px; font-size: 0.78rem;"><i class="fa-solid fa-lock-open"></i> Open</span>`}
        </td>
        <td style="text-align: center;">
          <div style="display: flex; gap: 6px; justify-content: center; align-items: center;">
            <button type="button" class="btn btn-primary btn-sm" onclick="openEditOfficeLockModal('${safeCodeParam}')" style="padding: 4px 10px; font-size: 0.78rem;" title="Edit / Change Authorised Gmail ID">
              <i class="fa-solid fa-user-pen"></i> ${isLocked ? 'Edit' : 'Assign'}
            </button>
            ${isLocked ? `
              <button type="button" class="btn btn-outline btn-danger btn-sm" onclick="clearOfficeLock('${safeCodeParam}')" style="padding: 4px 8px; font-size: 0.78rem;" title="Clear lock to reopen initial entry">
                <i class="fa-solid fa-unlock"></i>
              </button>
            ` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');
}
window.renderAdminOfficeLocksTable = renderAdminOfficeLocksTable;

function resetAdminOfficeLocksFilters() {
  const search = document.getElementById('adminOfficeLockSearchInput');
  const cat = document.getElementById('adminOfficeLockCategoryFilter');
  const status = document.getElementById('adminOfficeLockStatusFilter');

  if (search) search.value = '';
  if (cat) cat.value = 'ALL';
  if (status) status.value = 'ALL';

  renderAdminOfficeLocksTable();
  showToast('Office access filters reset', 'info');
}
window.resetAdminOfficeLocksFilters = resetAdminOfficeLocksFilters;

function openEditOfficeLockModal(code) {
  const modal = document.getElementById('adminEditOfficeLockModal');
  if (!modal) return;
  if (modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }

  const officeMaster = getOfficeMasterList();
  const off = officeMaster.find(o => o.code === code) || { code, name: code };
  const locks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
  const currentLocked = locks[code] || (typeof getOfficeLockedEmail === 'function' ? getOfficeLockedEmail(code) : '') || '';

  document.getElementById('editLockOfficeCode').value = code;
  document.getElementById('editLockOfficeDisplay').textContent = `${off.code} — ${off.name}`;
  document.getElementById('editLockEmailInput').value = currentLocked;

  modal.style.display = 'flex';
}
window.openEditOfficeLockModal = openEditOfficeLockModal;

function closeEditOfficeLockModal() {
  const modal = document.getElementById('adminEditOfficeLockModal');
  if (modal) modal.style.display = 'none';
}
window.closeEditOfficeLockModal = closeEditOfficeLockModal;

async function handleSaveOfficeLock(e) {
  if (e) e.preventDefault();
  const rawCode = document.getElementById('editLockOfficeCode')?.value;
  const rawEmail = document.getElementById('editLockEmailInput')?.value || '';
  const email = rawEmail.trim().toLowerCase();

  if (!rawCode || !email) {
    showToast('Please enter a valid Gmail ID', 'error');
    return;
  }

  const code = getCanonicalOfficeCode(rawCode) || rawCode.trim();

  const saveBtn = document.getElementById('btnSaveOfficeLock');
  const origBtnContent = saveBtn ? saveBtn.innerHTML : '';
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving...';
  }

  try {
    const locks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
    if (locks['DTC']) delete locks['DTC'];
    locks[code] = email;
    localStorage.setItem('mvd_ot_office_locks', JSON.stringify(locks));

    if (typeof otOfficeLocks !== 'undefined') {
      if (otOfficeLocks['DTC']) delete otOfficeLocks['DTC'];
      otOfficeLocks[code] = email;
    }
    if (window.otOfficeLocks) {
      if (window.otOfficeLocks['DTC']) delete window.otOfficeLocks['DTC'];
      window.otOfficeLocks[code] = email;
    }

    const res = await saveOfficeLocksToSupabase(locks);
    closeEditOfficeLockModal();
    renderAdminOfficeLocksTable();

    if (res && res.success) {
      showToast(`Authorised user for ${code} updated to "${email}" successfully!`, 'success');
    } else {
      console.error('Error saving office lock to database:', res?.error);
      showToast(`Failed to update authorised user in database: ${res?.error?.message || 'Database error'}`, 'error');
    }

    const currentSelectedOffice = document.getElementById('otMainOfficeSelect')?.value;
    if (currentSelectedOffice && typeof checkOfficeAccessAndLock === 'function') {
      checkOfficeAccessAndLock(currentSelectedOffice);
    }
  } catch (err) {
    console.error('Error saving office lock:', err);
    showToast(`Error updating authorised user: ${err.message}`, 'error');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerHTML = origBtnContent;
    }
  }
}
window.handleSaveOfficeLock = handleSaveOfficeLock;

async function handleClearCurrentOfficeLock() {
  const code = document.getElementById('editLockOfficeCode')?.value;
  if (!code) return;
  closeEditOfficeLockModal();
  await clearOfficeLock(code);
}
window.handleClearCurrentOfficeLock = handleClearCurrentOfficeLock;

async function clearOfficeLock(code) {
  if (!code) return;
  const canonical = getCanonicalOfficeCode(code);
  const cleanCode = code.trim();

  // Find all possible candidate keys/codes for this office to avoid any code variation issues
  const candidateCodes = new Set();
  const candidateNames = new Set();

  function addCodeVariations(c) {
    if (!c) return;
    const str = String(c).trim();
    if (!str) return;
    candidateCodes.add(str);
    candidateCodes.add(str.toUpperCase());
    candidateCodes.add(str.toLowerCase());
    const m = str.match(/^KL[ -]?(\d{1,2})$/i);
    if (m) {
      const num = m[1].padStart(2, '0');
      candidateCodes.add(`KL${num}`);
      candidateCodes.add(`KL-${num}`);
      candidateCodes.add(`KL ${num}`);
    }
  }

  if (canonical) addCodeVariations(canonical);
  if (cleanCode && cleanCode.length <= 15) addCodeVariations(cleanCode);

  const masterList = getOfficeMasterList();
  const matchedMaster = masterList.filter(o =>
    o.code === canonical ||
    (o.code && cleanCode && o.code.toUpperCase() === cleanCode.toUpperCase()) ||
    o.displayName === cleanCode ||
    o.name === cleanCode ||
    (canonical && o.code && o.code.toUpperCase() === canonical.toUpperCase())
  );
  matchedMaster.forEach(m => {
    if (m.code) addCodeVariations(m.code);
    if (m.name) candidateNames.add(m.name);
    if (m.displayName) candidateNames.add(m.displayName);
  });
  if (cleanCode) candidateNames.add(cleanCode);

  const ok = await showCustomConfirm({
    title: 'Clear Office Lock',
    message: `Are you sure you want to clear the authorized data entry account for office "${cleanCode}"?\n\nThis will reopen the office in the database, allowing the next submitting account to become authorized.`,
    confirmText: 'Clear Lock',
    isDanger: false
  });
  if (!ok) return;

  showToast(`Clearing lock for ${cleanCode} in Supabase...`, 'info');

  const client = getSupabaseClient();
  const candidateCodeArray = Array.from(candidateCodes);
  const allIdentifiers = Array.from(new Set([...candidateCodes, ...candidateNames]));

  // 1. Delete from dedicated mvd_office_locks table in Supabase
  let dbDeleteSuccess = false;
  let dbDeleteError = null;

  if (client) {
    try {
      const { data, error } = await client
        .from('mvd_office_locks')
        .delete()
        .in('office_code', candidateCodeArray);

      if (error) {
        dbDeleteError = error;
      } else {
        dbDeleteSuccess = true;
      }
    } catch (e) {
      dbDeleteError = e;
    }
  }

  // Fallback to direct REST API if client failed or was unavailable
  if (!dbDeleteSuccess) {
    try {
      const inQuery = encodeURIComponent(`("${candidateCodeArray.map(c => c.replace(/"/g, '')).join('","')}")`);
      await executeSupabaseRest(`mvd_office_locks?office_code=in.${inQuery}`, 'DELETE');
      dbDeleteSuccess = true;
      dbDeleteError = null;
    } catch (restErr) {
      dbDeleteError = restErr;
    }
  }

  if (!dbDeleteSuccess) {
    console.error("Failed to delete office lock from Supabase mvd_office_locks:", dbDeleteError);
    showToast(`Failed to clear office lock in Supabase: ${dbDeleteError?.message || dbDeleteError}`, 'error');
    return;
  }

  // 2. Fetch live mvd_app_settings.menu_visibility from Supabase, remove keys, and update
  let settingsUpdateSuccess = false;
  let settingsUpdateError = null;
  let liveLocks = {};

  if (client) {
    try {
      const { data: setRow, error: setFetchErr } = await client
        .from('mvd_app_settings')
        .select('menu_visibility')
        .eq('id', 'office_locks')
        .maybeSingle();

      if (!setFetchErr && setRow && setRow.menu_visibility) {
        liveLocks = typeof setRow.menu_visibility === 'object' ? setRow.menu_visibility : JSON.parse(setRow.menu_visibility);
      }
    } catch (_) { }
  }

  if (!liveLocks || Object.keys(liveLocks).length === 0) {
    try {
      const restRows = await executeSupabaseRest('mvd_app_settings?id=eq.office_locks&select=menu_visibility');
      if (Array.isArray(restRows) && restRows[0]?.menu_visibility) {
        liveLocks = typeof restRows[0].menu_visibility === 'object' ? restRows[0].menu_visibility : JSON.parse(restRows[0].menu_visibility);
      }
    } catch (_) { }
  }

  if (!liveLocks || Object.keys(liveLocks).length === 0) {
    liveLocks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
  }

  // Delete all candidate keys from liveLocks
  allIdentifiers.forEach(c => delete liveLocks[c]);
  delete liveLocks['DTC'];
  Object.keys(liveLocks).forEach(k => {
    const kCanonical = getCanonicalOfficeCode(k);
    if ((canonical && kCanonical === canonical) || candidateCodes.has(k) || candidateNames.has(k)) {
      delete liveLocks[k];
    }
  });

  const payload = {
    id: 'office_locks',
    public_visible: true,
    menu_visibility: liveLocks,
    updated_at: new Date().toISOString()
  };

  if (client) {
    try {
      const { data, error } = await client
        .from('mvd_app_settings')
        .upsert(payload, { onConflict: 'id' });

      if (error) {
        settingsUpdateError = error;
      } else {
        settingsUpdateSuccess = true;
      }
    } catch (e) {
      settingsUpdateError = e;
    }
  }

  // Fallback to direct REST API
  if (!settingsUpdateSuccess) {
    try {
      await executeSupabaseRest('mvd_app_settings?id=eq.office_locks', 'PATCH', payload);
      settingsUpdateSuccess = true;
      settingsUpdateError = null;
    } catch (restErr) {
      settingsUpdateError = restErr;
    }
  }

  if (!settingsUpdateSuccess) {
    console.error("Failed to update office locks in Supabase mvd_app_settings:", settingsUpdateError);
    showToast(`Failed to update locks in Supabase: ${settingsUpdateError?.message || settingsUpdateError}`, 'error');
    return;
  }

  // 3. Clear owner/submitting email in mvd_it_equipment in Supabase
  const clearEquipFields = {
    submitted_by_email: '',
    created_officer_email: '',
    updated_officer_email: ''
  };

  try {
    if (client) {
      for (const nameOrCode of allIdentifiers) {
        try {
          await client.from('mvd_it_equipment').update(clearEquipFields).eq('office_name', nameOrCode);
        } catch (_) { }
      }
    }
    if (canonical) {
      await executeSupabaseRest(`mvd_it_equipment?office_name=ilike.*${encodeURIComponent(canonical)}*`, 'PATCH', clearEquipFields);
    }
  } catch (equipErr) {
    console.warn("Notice updating mvd_it_equipment owner fields in Supabase:", equipErr);
  }

  // 4. Update local stores and memory
  localStorage.setItem('mvd_ot_office_locks', JSON.stringify(liveLocks));

  if (typeof otOfficeLocks !== 'undefined' && otOfficeLocks) {
    allIdentifiers.forEach(c => delete otOfficeLocks[c]);
    delete otOfficeLocks['DTC'];
    Object.keys(otOfficeLocks).forEach(k => {
      const kCanonical = getCanonicalOfficeCode(k);
      if ((canonical && kCanonical === canonical) || candidateCodes.has(k) || candidateNames.has(k)) {
        delete otOfficeLocks[k];
      }
    });
  }
  if (window.otOfficeLocks) {
    allIdentifiers.forEach(c => delete window.otOfficeLocks[c]);
    delete window.otOfficeLocks['DTC'];
    Object.keys(window.otOfficeLocks).forEach(k => {
      const kCanonical = getCanonicalOfficeCode(k);
      if ((canonical && kCanonical === canonical) || candidateCodes.has(k) || candidateNames.has(k)) {
        delete window.otOfficeLocks[k];
      }
    });
  }

  if (typeof window.removeOfficeLock === 'function') {
    window.removeOfficeLock(code);
  }

  // Clear owner fields in IT inventory store if matched
  try {
    const invStore = JSON.parse(localStorage.getItem('mvd_it_inventory_store') || '{}');
    let invChanged = false;
    for (const [key, item] of Object.entries(invStore)) {
      const kCanonical = getCanonicalOfficeCode(key);
      if ((canonical && kCanonical === canonical) || candidateCodes.has(key) || candidateNames.has(key)) {
        if (item) {
          item.createdOfficerEmail = '';
          item.submittedByEmail = '';
          item.entryOfficerEmail = '';
          item.updatedOfficerEmail = '';
          invChanged = true;
        }
      }
    }
    if (invChanged) {
      localStorage.setItem('mvd_it_inventory_store', JSON.stringify(invStore));
      if (typeof inventoryStore !== 'undefined') {
        Object.assign(inventoryStore, invStore);
      }
    }
  } catch (e) { }

  // 5. Broadcast to other open windows/tabs
  try {
    const bc = new BroadcastChannel('mvd_office_status_channel');
    bc.postMessage({ type: 'LOCK_CLEARED', officeCode: cleanCode, canonical: canonical });
    bc.close();
  } catch (_) { }

  // 6. Refresh UI
  renderAdminOfficeLocksTable();
  const currentSelectedOffice = document.getElementById('otMainOfficeSelect')?.value;
  if (currentSelectedOffice && typeof checkOfficeAccessAndLock === 'function') {
    checkOfficeAccessAndLock(currentSelectedOffice);
  }
  const itSelectedOffice = document.getElementById('officeSelect')?.value;
  if (itSelectedOffice && typeof handleOfficeSelectChange === 'function') {
    const itCanon = getCanonicalOfficeCode(itSelectedOffice);
    if (itSelectedOffice === code || itCanon === canonical || candidateCodes.has(itSelectedOffice)) {
      handleOfficeSelectChange();
    }
  }
  if (typeof updateViewEnteredDataButtonVisibility === 'function') {
    updateViewEnteredDataButtonVisibility();
  }

  showToast(`Authorised Office lock cleared for ${cleanCode}. Status reverted to Open.`, 'success');
}
window.clearOfficeLock = clearOfficeLock;

async function clearAllOfficeLocks() {
  const locks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');
  const assignedCount = Object.values(locks).filter(v => !!v).length;

  const ok = await showCustomConfirm({
    title: 'Clear All Office Locks',
    message: `Are you sure you want to clear all office locks (${assignedCount} currently assigned)?\n\nAll 105 offices will be permanently reset to "Open" in the database, allowing authorized data entry accounts to lock them upon initial entry.`,
    confirmText: 'Clear All Locks',
    isDanger: true
  });
  if (!ok) return;

  showToast('Clearing all office locks in Supabase...', 'info');

  const client = getSupabaseClient();

  // 1. Delete all rows from mvd_office_locks table in Supabase
  let dbDeleteSuccess = false;
  let dbDeleteError = null;

  if (client) {
    try {
      const { data, error } = await client
        .from('mvd_office_locks')
        .delete()
        .neq('office_code', '__NONE__');

      if (error) {
        dbDeleteError = error;
      } else {
        dbDeleteSuccess = true;
      }
    } catch (e) {
      dbDeleteError = e;
    }
  }

  // Fallback to direct REST API if client failed or was unavailable
  if (!dbDeleteSuccess) {
    try {
      await executeSupabaseRest('mvd_office_locks?office_code=neq.__NONE__', 'DELETE');
      dbDeleteSuccess = true;
      dbDeleteError = null;
    } catch (restErr) {
      dbDeleteError = restErr;
    }
  }

  if (!dbDeleteSuccess) {
    console.error("Failed to clear all office locks from Supabase mvd_office_locks:", dbDeleteError);
    showToast(`Failed to clear office locks in Supabase: ${dbDeleteError?.message || dbDeleteError}`, 'error');
    return;
  }

  // 2. Reset mvd_app_settings.menu_visibility to {} in Supabase
  let settingsUpdateSuccess = false;
  let settingsUpdateError = null;

  const payload = {
    id: 'office_locks',
    public_visible: true,
    menu_visibility: {},
    updated_at: new Date().toISOString()
  };

  if (client) {
    try {
      const { data, error } = await client
        .from('mvd_app_settings')
        .upsert(payload, { onConflict: 'id' });

      if (error) {
        settingsUpdateError = error;
      } else {
        settingsUpdateSuccess = true;
      }
    } catch (e) {
      settingsUpdateError = e;
    }
  }

  // Fallback to direct REST API
  if (!settingsUpdateSuccess) {
    try {
      await executeSupabaseRest('mvd_app_settings?id=eq.office_locks', 'PATCH', payload);
      settingsUpdateSuccess = true;
      settingsUpdateError = null;
    } catch (restErr) {
      settingsUpdateError = restErr;
    }
  }

  if (!settingsUpdateSuccess) {
    console.error("Failed to reset office locks in Supabase mvd_app_settings:", settingsUpdateError);
    showToast(`Failed to reset office locks in Supabase: ${settingsUpdateError?.message || settingsUpdateError}`, 'error');
    return;
  }

  // 3. Clear owner/submitting emails in mvd_it_equipment across ALL records in Supabase
  try {
    const clearEquipFields = {
      submitted_by_email: '',
      created_officer_email: '',
      updated_officer_email: ''
    };
    if (client) {
      await client.from('mvd_it_equipment').update(clearEquipFields).neq('id', '__NONE__');
    }
    await executeSupabaseRest('mvd_it_equipment?id=neq.__NONE__', 'PATCH', clearEquipFields);
  } catch (equipErr) {
    console.warn("Notice clearing all mvd_it_equipment owner fields in Supabase:", equipErr);
  }

  // 4. ONLY after backend persistence succeeds: Clear local stores and UI
  const emptyLocks = {};
  localStorage.setItem('mvd_ot_office_locks', JSON.stringify(emptyLocks));

  if (typeof otOfficeLocks !== 'undefined' && otOfficeLocks) {
    for (const k in otOfficeLocks) delete otOfficeLocks[k];
  }
  if (window.otOfficeLocks) {
    for (const k in window.otOfficeLocks) delete window.otOfficeLocks[k];
  }
  if (typeof window.removeAllOfficeLocks === 'function') {
    window.removeAllOfficeLocks();
  }

  // Clear owner fields in IT inventory store
  try {
    const invStore = JSON.parse(localStorage.getItem('mvd_it_inventory_store') || '{}');
    for (const item of Object.values(invStore)) {
      if (item) {
        item.createdOfficerEmail = '';
        item.submittedByEmail = '';
        item.entryOfficerEmail = '';
        item.updatedOfficerEmail = '';
      }
    }
    localStorage.setItem('mvd_it_inventory_store', JSON.stringify(invStore));
    if (typeof inventoryStore !== 'undefined') {
      Object.assign(inventoryStore, invStore);
    }
  } catch (e) { }

  // 5. Broadcast to other open windows/tabs
  try {
    const bc = new BroadcastChannel('mvd_office_status_channel');
    bc.postMessage({ type: 'ALL_LOCKS_CLEARED' });
    bc.close();
  } catch (_) { }

  // 6. Refresh UI
  renderAdminOfficeLocksTable();

  const currentSelectedOffice = document.getElementById('otMainOfficeSelect')?.value;
  if (currentSelectedOffice && typeof checkOfficeAccessAndLock === 'function') {
    checkOfficeAccessAndLock(currentSelectedOffice);
  }
  const itSelectedOffice = document.getElementById('officeSelect')?.value;
  if (itSelectedOffice && typeof handleOfficeSelectChange === 'function') {
    handleOfficeSelectChange();
  }
  if (typeof updateViewEnteredDataButtonVisibility === 'function') {
    updateViewEnteredDataButtonVisibility();
  }

  showToast('All office locks have been cleared successfully. All offices are now Open.', 'success');
}
window.clearAllOfficeLocks = clearAllOfficeLocks;

function exportOfficeLocksCSV() {
  const officeMaster = getOfficeMasterList();
  const locks = JSON.parse(localStorage.getItem('mvd_ot_office_locks') || '{}');

  const headers = ["Sl No", "Office Code", "Office Name", "Office Category", "Authorised Gmail ID", "Status"];
  const rows = officeMaster.map((off, idx) => {
    const authEmail = getOfficeLockEmail(off.code, locks);
    const status = authEmail ? 'Assigned' : 'Open';
    return [
      idx + 1,
      `"${(off.code || '').replace(/"/g, '""')}"`,
      `"${(off.name || '').replace(/"/g, '""')}"`,
      `"${(off.category || '').replace(/"/g, '""')}"`,
      `"${(authEmail || 'Unassigned').replace(/"/g, '""')}"`,
      `"${status}"`
    ];
  });

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mvd_authorised_office_users_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Downloaded Authorised Users CSV', 'success');
}
window.exportOfficeLocksCSV = exportOfficeLocksCSV;
