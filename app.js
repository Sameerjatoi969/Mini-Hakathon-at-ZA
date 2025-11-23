var loginPage = document.getElementById('login-page');
var signupPage = document.getElementById('signup-page');
var dashboardPage = document.getElementById('dashboard-page');

var loginForm = document.getElementById('login-form');
var signupForm = document.getElementById('signup-form');
var foodForm = document.getElementById('food-forms');

var showSignupLink = document.getElementById('show-signup');
var showLoginLink = document.getElementById('show-login');
var logoutBtn = document.getElementById('logout-btn');

var loginemail = document.getElementById("login-email")
var loginUsername = document.getElementById('login-username');
var loginPassword = document.getElementById('login-password');
var signupUsername = document.getElementById('signup-username');
var signupPassword = document.getElementById('signup-password');

var foodId = document.getElementById('food-id');
var foodName = document.getElementById('food-name');
var foodDescription = document.getElementById('food-description');
var foodImage = document.getElementById('food-image');
var foodFormButton = document.getElementById('food-form-button');
var foodsList = document.getElementById('foods-list');
var loggedInUserSpan = document.getElementById('logged-in-user');


var currentUser = null;
var isEditMode = false;


function initApp() {

    var loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
        currentUser = loggedInUser;
        showDashboard();
    } else {
        showLogin();
    }


    showSignupLink.addEventListener('click', function (e) {
        e.preventDefault();
        showSignup();
    });

    showLoginLink.addEventListener('click', function (e) {
        e.preventDefault();
        showLogin();
    });

    logoutBtn.addEventListener('click', function () {
        logout();
    });

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleLogin();
    });

    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleSignup();
    });


}


function showLogin() {
    loginPage.classList.remove('hidden');
    signupPage.classList.add('hidden');
    dashboardPage.classList.add('hidden');
}


function showSignup() {
    loginPage.classList.add('hidden');
    signupPage.classList.remove('hidden');
    dashboardPage.classList.add('hidden');
}


function showDashboard() {
    loginPage.classList.add('hidden');
    signupPage.classList.add('hidden');
    dashboardPage.classList.remove('hidden');


    if (currentUser) {
        loggedInUserSpan.textContent = 'Welcome, ' + currentUser;
    }
    return


    resetFoodForm();
}


function handleLogin() {
    var username = loginUsername.value.trim();
    var password = loginPassword.value;

    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }


    var users = JSON.parse(localStorage.getItem('users') || '{}');


    if (users[username] && users[username] === password) {
        currentUser = username;
        localStorage.setItem('currentUser', username);
        showDashboard();
    } else {
        alert('Invalid username or password');
    }
}


function handleSignup() {
    var username = signupUsername.value.trim();
    var password = signupPassword.value;

    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }


    var users = JSON.parse(localStorage.getItem('users') || '{}');


    if (users[username]) {
        alert('Username already exists');
        return;
    }


    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));

    alert('Account created successfully! Please login.');
    showLogin();
}


function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showLogin();
}



document.addEventListener('DOMContentLoaded', function () {
    initApp();

});


var themeBtn = document.getElementById("thm-chngr");

themeBtn.onclick = function () {

    var body = document.body;


    if (body.className.indexOf("dark-mode") === -1) {
        body.className += " dark-mode";
        themeBtn.innerHTML = "Light";
    } else {
        body.className
            = body.className.replace("dark-mode", "").trim();
        themeBtn.innerHTML = "Dark";
    }
};
















