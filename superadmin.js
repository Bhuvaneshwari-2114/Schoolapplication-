// Super Admin Navigation Functions
function showSuperAdminLogin() {
    // Hide welcome page
    document.getElementById('welcomePage').classList.remove('active');
    
    // Show Super Admin login page
    document.getElementById('superAdminLoginPage').style.display = 'flex';
}

function handleSuperAdminLogin() {
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    // Simple validation
    if (username && password) {
        // Hide Super Admin login page
        document.getElementById('superAdminLoginPage').style.display = 'none';
        
        // Show dashboard page
        document.getElementById('dashboardPage').classList.add('active');
        
        // Initialize all dashboard features for superadmin
        setTimeout(() => {
            initializeSuperAdminDashboard();
        }, 100);
        
        console.log('Super Admin logged in successfully');
    } else {
        alert('Please enter both username and password');
    }
}

// Password visibility toggle for login forms
document.addEventListener('DOMContentLoaded', function() {
    const passwordToggle = document.querySelector('.password-toggle');
    const passwordInput = document.getElementById('password');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function() {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                passwordToggle.textContent = 'visibility_off';
            } else {
                passwordInput.type = 'password';
                passwordToggle.textContent = 'visibility';
            }
        });
    }
    
    // Super Admin password toggle
    const adminPasswordToggle = document.querySelector('#superAdminLoginPage .password-toggle');
    const adminPasswordInput = document.getElementById('adminPassword');
    
    if (adminPasswordToggle && adminPasswordInput) {
        adminPasswordToggle.addEventListener('click', function() {
            if (adminPasswordInput.type === 'password') {
                adminPasswordInput.type = 'text';
                adminPasswordToggle.textContent = 'visibility_off';
            } else {
                adminPasswordInput.type = 'password';
                adminPasswordToggle.textContent = 'visibility';
            }
        });
    }
});
// ==================== CLASS ALLOCATION MODAL ====================

function openClassAllocationModal() {
    const modal = document.getElementById('classAllocationModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeClassAllocationModal() {
    const modal = document.getElementById('classAllocationModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function handleClassAllocationSubmission() {
    const form = document.getElementById('classAllocationForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const allocationData = {};
            
            // Convert FormData to object
            for (let [key, value] of formData.entries()) {
                if (allocationData[key]) {
                    // Handle multiple values (like checkboxes)
                    if (Array.isArray(allocationData[key])) {
                        allocationData[key].push(value);
                    } else {
                        allocationData[key] = [allocationData[key], value];
                    }
                } else {
                    allocationData[key] = value;
                }
            }
            
            console.log('Class Allocation Data:', allocationData);
            
            // Close modal
            closeClassAllocationModal();
            
            // Reset form
            this.reset();
            
            // Show success message
            alert('Class allocation created successfully!');
        });
    }
}

// ==================== NEW STAFF MODAL ====================

function openNewStaffModal() {
    const modal = document.getElementById('newStaffModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeNewStaffModal() {
    const modal = document.getElementById('newStaffModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function handleNewStaffSubmission() {
    const form = document.getElementById('newStaffForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const staffData = {};
            
            // Convert FormData to object
            for (let [key, value] of formData.entries()) {
                if (staffData[key]) {
                    // Handle multiple values (like checkboxes)
                    if (Array.isArray(staffData[key])) {
                        staffData[key].push(value);
                    } else {
                        staffData[key] = [staffData[key], value];
                    }
                } else {
                    staffData[key] = value;
                }
            }
            
            console.log('New Staff Data:', staffData);
            
            // Close modal
            closeNewStaffModal();
            
            // Reset form
            this.reset();
            
            // Show success message
            alert('Staff member added successfully!');
            
            // Optionally refresh the staff list
            // refreshStaffList();
        });
    }
}

// ==================== INITIALIZE NEW MODALS ====================

function initializeNewModals() {
    // Class Allocation Modal
    const closeClassAllocationBtn = document.getElementById('closeClassAllocationModalBtn');
    if (closeClassAllocationBtn) {
        closeClassAllocationBtn.addEventListener('click', closeClassAllocationModal);
    }
    
    // New Staff Modal
    const closeNewStaffBtn = document.getElementById('closeNewStaffModalBtn');
    if (closeNewStaffBtn) {
        closeNewStaffBtn.addEventListener('click', closeNewStaffModal);
    }
    
    // Initialize form submissions
    handleClassAllocationSubmission();
    handleNewStaffSubmission();
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.id === 'classAllocationModal') {
            closeClassAllocationModal();
        }
        if (event.target.id === 'newStaffModal') {
            closeNewStaffModal();
        }
    });
}

// Add to the existing DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...
    initializeNewModals();
});

// Make functions globally available
window.openClassAllocationModal = openClassAllocationModal;
window.openNewStaffModal = openNewStaffModal;
window.closeClassAllocationModal = closeClassAllocationModal;
window.closeNewStaffModal = closeNewStaffModal;

// ==========================================
// SUPERADMIN DASHBOARD INITIALIZATION
// ==========================================

// Initialize superadmin dashboard with all features
function initializeSuperAdminDashboard() {
    console.log('Initializing SuperAdmin Dashboard...');
    
    // Initialize all dashboard features from script.js
    if (typeof initializeNavigation === 'function') {
        initializeNavigation();
    }
    if (typeof initializeSectionToggle === 'function') {
        initializeSectionToggle();
    }
    if (typeof initializeMenuToggle === 'function') {
        initializeMenuToggle();
    }
    if (typeof initializeSearchInputs === 'function') {
        initializeSearchInputs();
    }
    if (typeof initializeFilters === 'function') {
        initializeFilters();
    }
    if (typeof initializeTableActions === 'function') {
        initializeTableActions();
    }
    if (typeof initializeCourseCards === 'function') {
        initializeCourseCards();
    }
    if (typeof initializeMessageItems === 'function') {
        initializeMessageItems();
    }
    if (typeof initializePagination === 'function') {
        initializePagination();
    }
    if (typeof initializeDropdownCheckbox === 'function') {
        initializeDropdownCheckbox();
    }
    
    // Initialize assessment and assignment features
    if (typeof initializeAssessmentTabs === 'function') {
        initializeAssessmentTabs();
    }
    if (typeof initializeCreateAssessmentModal === 'function') {
        initializeCreateAssessmentModal();
    }
    if (typeof initializeAddAssignmentModal === 'function') {
        initializeAddAssignmentModal();
    }
    
    // Initialize OBE features
    if (typeof initializeOBETabs === 'function') {
        initializeOBETabs();
    }
    if (typeof initializeAddOutcomeModal === 'function') {
        initializeAddOutcomeModal();
    }
    
    // Show dashboard page by default
    if (typeof showPage === 'function') {
        showPage('dashboard');
    }
    if (typeof handleResponsiveSidebar === 'function') {
        handleResponsiveSidebar();
    }
    
    console.log('SuperAdmin Dashboard initialized with all features!');
}

// Ensure superadmin dashboard functions work independently
function initializeSuperAdminOnLoad() {
    // Check if we're on the dashboard page and initialize features
    const dashboardPage = document.getElementById('dashboardPage');
    if (dashboardPage && dashboardPage.classList.contains('active')) {
        initializeSuperAdminDashboard();
    }
}

// Enhanced DOMContentLoaded event listener for SuperAdmin
document.addEventListener('DOMContentLoaded', function() {
    console.log('SuperAdmin system loading...');
    
    // Only initialize if we're in superadmin context
    const superAdminLoginPage = document.getElementById('superAdminLoginPage');
    const dashboardPage = document.getElementById('dashboardPage');
    
    if (superAdminLoginPage || dashboardPage) {
        // Initialize superadmin modals
        if (typeof initializeNewModals === 'function') {
            initializeNewModals();
        }
        
        // Check if dashboard is already active (in case of page refresh)
        setTimeout(() => {
            initializeSuperAdminOnLoad();
        }, 200);
    }
});

// Make superadmin functions globally available
window.handleSuperAdminLogin = handleSuperAdminLogin;
window.initializeSuperAdminDashboard = initializeSuperAdminDashboard;
window.showSuperAdminLogin = showSuperAdminLogin;

console.log('SuperAdmin system ready with complete dashboard functionality!');
// ==========================================
// WELCOME PAGE REDIRECT FUNCTIONS
// ==========================================

/**
 * Redirect to Student Page
 */
function redirectToStudentPage() {
    console.log('Redirecting to student page...');
    window.location.href = 'std.html';
}

/**
 * Redirect to Staff Page
 */
function redirectToStaffPage() {
    console.log('Redirecting to staff page...');
    window.location.href = 'index.html';
}

/**
 * Show SuperAdmin Login (stays on same page)
 */
function showSuperAdminLogin() {
    console.log('SuperAdmin: Showing login page');
    
    // Hide welcome page
    const welcomePage = document.getElementById('welcomePage');
    if (welcomePage) {
        welcomePage.classList.remove('active');
    }
    
    // Show SuperAdmin login page
    const loginPage = document.getElementById('superAdminLoginPage');
    if (loginPage) {
        loginPage.style.display = 'flex';
    }
}

// Export redirect functions to global scope
window.redirectToStudentPage = redirectToStudentPage;
window.redirectToStaffPage = redirectToStaffPage;
window.showSuperAdminLogin = showSuperAdminLogin;

console.log('SuperAdmin: Welcome page redirect functions loaded!');
/**
 * Back to Welcome Page
 */
function backToWelcomePage() {
    console.log('SuperAdmin: Returning to welcome page');
    
    // Hide SuperAdmin login page
    const loginPage = document.getElementById('superAdminLoginPage');
    if (loginPage) {
        loginPage.style.display = 'none';
    }
    
    // Show welcome page
    const welcomePage = document.getElementById('welcomePage');
    if (welcomePage) {
        welcomePage.classList.add('active');
    }
}

// Export back function
window.backToWelcomePage = backToWelcomePage;