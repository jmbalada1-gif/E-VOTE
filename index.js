// --- REPLACE THESE WITH YOUR OFFICIAL KEYS ---
const GOOGLE_CLIENT_ID = "YOUR_ID.apps.googleusercontent.com";
const MS_CLIENT_ID = "YOUR_MICROSOFT_CLIENT_ID";

// 1. Initialize Google Sign-In Popup
window.onload = function () {
    if (typeof google !== 'undefined') {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleGoogleResponse
        });
        
        // This renders the button that triggers the "Choose an account" popup
        google.accounts.id.renderButton(
            document.getElementById("google_btn_container"),
            { theme: "outline", size: "large", width: "350" }
        );
    }
};

function handleGoogleResponse(response) {
    completeLogin("Google User");
}

// 2. Microsoft Sign-In Popup logic
async function microsoftLogin() {
    if (MS_CLIENT_ID === "YOUR_MICROSOFT_CLIENT_ID") {
        // Fallback for demo purposes if ID is not set
        completeLogin("Microsoft User");
        return;
    }

    const msalConfig = { auth: { clientId: MS_CLIENT_ID } };
    const msalInstance = new msal.PublicClientApplication(msalConfig);
    
    try {
        const loginResponse = await msalInstance.loginPopup({ scopes: ["user.read"] });
        completeLogin(loginResponse.account.username);
    } catch (err) {
        console.error("Microsoft Auth Error:", err);
    }
}

// 3. Email Sign Up logic
function signUpWithEmail() {
    const user = document.getElementById('reg-username').value;
    if (user.trim() === "") {
        alert("Please enter a username.");
    } else {
        completeLogin(user);
    }
}

// 4. Transitions & Navigation
function completeLogin(name) {
    document.getElementById('auth-wrapper').style.display = 'none';
    document.getElementById('app-shell').style.display = 'flex';
    document.getElementById('view-title').innerText = name + "'s Workspace";
    showView('workspace');
}

function showView(viewId) {
    const content = document.getElementById('main-content-area');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    
    if (viewId === 'workspace') {
        document.getElementById('nav-workspace').classList.add('active');
        content.innerHTML = `
            <div style="text-align:center; padding-top:100px;">
                <img src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png" width="100">
                <h3>You don't have anything here yet.</h3>
                <button class="btn-primary-lg" style="width:auto; padding:10px 30px;" onclick="showView('templates')">+ CREATE</button>
            </div>`;
    } else if (viewId === 'templates') {
        document.getElementById('nav-templates').classList.add('active');
        content.innerHTML = '<h3>Select a Template</h3><p>Template gallery ready.</p>';
    }
}

function goHome() { showView('workspace'); }
function logout() { location.reload(); }