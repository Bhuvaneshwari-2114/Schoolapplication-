// ==========================================
// STATE MANAGEMENT
// ==========================================
let currentPage = 'dashboard';
let sidebarCollapsed = false;
let currentUserType = null; // 'student' or 'staff'

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userType = sessionStorage.getItem('userType');
    
    if (isLoggedIn === 'true' && userType) {
        currentUserType = userType;
        showDashboard();
        initializeDashboardFeatures();
    } else {
        showWelcomePage();
    }
});

// Initialize dashboard features after login
function initializeDashboardFeatures() {
    initializeNavigation();
    initializeSectionToggle();
    initializeMenuToggle();
    initializeSearchInputs();
    initializeFilters();
    initializeTableActions();
    initializeCourseCards();
    initializeMessageItems();
    initializePagination();
    initializeDropdownCheckbox();
    showPage('dashboard');
    handleResponsiveSidebar();
}

// ==========================================
// PAGE NAVIGATION BETWEEN WELCOME, LOGIN, DASHBOARD
// ==========================================

// Show welcome page
function showWelcomePage() {
    hideAllPageViews();
    document.getElementById('welcomePage').classList.add('active');
}

// Show login page based on user type
function showLoginPage(userType) {
    currentUserType = userType;
    hideAllPageViews();
    document.getElementById('loginPage').classList.add('active');
    
    // Update login title and form labels
    const loginTitle = document.getElementById('loginTitle');
    const idLabel = document.getElementById('idLabel');
    const idInput = document.getElementById('admissionNumber');
    
    if (userType === 'student') {
        loginTitle.textContent = 'Student Login';
        if (idLabel) idLabel.textContent = 'Student ID';
        if (idInput) idInput.placeholder = 'Enter student ID';
    } else if (userType === 'staff') {
        loginTitle.textContent = 'Staff Login';
        if (idLabel) idLabel.textContent = 'Staff ID';
        if (idInput) idInput.placeholder = 'Enter staff ID';
    }
}

// Show dashboard after successful login
function showDashboard() {
    hideAllPageViews();
    
    // Show different dashboard based on user type
    if (currentUserType === 'student') {
        // Redirect to separate student dashboard page
        window.location.href = 'student.html';
    } else {
        document.getElementById('dashboardPage').classList.add('active');
    }
}

// Hide all main page views
function hideAllPageViews() {
    const pageViews = document.querySelectorAll('.page-view');
    pageViews.forEach(view => {
        view.classList.remove('active');
    });
}

// Handle login button click
function handleLogin() {
    const admissionNumber = document.getElementById('admissionNumber').value;
    const password = document.getElementById('password').value;
    
    // Basic validation
    if (!admissionNumber || !password) {
        alert('Please enter both admission number and password');
        return;
    }
    
    // Simple authentication (in real app, this would be an API call)
    // For demo purposes, accept any credentials
    if (admissionNumber && password) {
        // Store login state
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userType', currentUserType);
        sessionStorage.setItem('admissionNumber', admissionNumber);
        
        // Show dashboard
        showDashboard();
        initializeDashboardFeatures();
        
        // Clear form
        document.getElementById('admissionNumber').value = '';
        document.getElementById('password').value = '';
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

// Handle logout
function handleLogout() {
    // Clear session storage
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('userType');
    sessionStorage.removeItem('admissionNumber');
    
    // Reset state
    currentUserType = null;
    currentPage = 'dashboard';
    
    // Show welcome page
    showWelcomePage();
}

// ==========================================
// STUDENT DASHBOARD FUNCTIONS
// ==========================================

// Navigate to student pages
function navigateToStudentPage(pageName) {
    console.log('Navigating to student page:', pageName);
    
    // Add visual feedback - briefly highlight the clicked item
    const clickedItem = event.target.closest('.student-menu-item');
    if (clickedItem) {
        clickedItem.style.transform = 'scale(0.95)';
        setTimeout(() => {
            clickedItem.style.transform = '';
        }, 150);
    }
    
    // For now, show alerts for different pages
    // In a real app, these would navigate to actual pages
    switch(pageName) {
        case 'notice':
            alert('📢 Opening Notice Board...\n\nHere you can view:\n• School announcements\n• Important notices\n• Event updates');
            break;
        case 'profile':
            alert('👤 Opening Student Profile...\n\nHere you can view:\n• Personal information\n• Academic details\n• Contact information');
            break;
        case 'fees':
            alert('💰 Opening Fee Activity...\n\nHere you can view:\n• Fee payment history\n• Pending payments\n• Payment receipts');
            break;
        case 'diary':
            alert('📚 Opening Class Diary...\n\nHere you can view:\n• Daily homework\n• Class notes\n• Teacher remarks');
            break;
        case 'library':
            alert('📖 Opening Content Library...\n\nHere you can access:\n• Digital books\n• Study materials\n• Educational resources');
            break;
        case 'gallery':
            alert('🖼️ Opening Circulars/Gallery...\n\nHere you can view:\n• School circulars\n• Event photos\n• Important documents');
            break;
        case 'timetable':
            alert('⏰ Opening Timetable...\n\nHere you can view:\n• Class schedule\n• Exam timetable\n• Teacher assignments');
            break;
        case 'calendar':
            alert('📅 Opening Calendar...\n\nHere you can view:\n• School events\n• Holidays\n• Important dates');
            break;
        case 'directory':
            alert('📞 Opening Contact Directory...\n\nHere you can find:\n• Teacher contacts\n• School administration\n• Emergency contacts');
            break;
        case 'feedback':
            alert('💬 Opening Feedback...\n\nHere you can:\n• Submit feedback\n• Rate teachers\n• Suggest improvements');
            break;
        case 'assignments':
            alert('📝 Opening Assignments...\n\nHere you can view:\n• Pending assignments\n• Submitted work\n• Assignment grades');
            break;
        case 'results':
            alert('📊 Opening Results...\n\nHere you can view:\n• Exam results\n• Grade reports\n• Performance analytics');
            break;
        default:
            alert('🚀 Feature coming soon!');
    }
}

// ==========================================
// DASHBOARD NAVIGATION FUNCTIONS
// ==========================================

// Initialize navigation buttons
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            if (page) {
                navigateToPage(page);
            }
        });
    });
}

// Initialize section toggle functionality
function initializeSectionToggle() {
    const sectionHeaders = document.querySelectorAll('.nav-section-header');
    
    sectionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const sectionName = this.getAttribute('data-section');
            const content = document.getElementById(`section-${sectionName}`);
            
            // Toggle collapsed state
            this.classList.toggle('collapsed');
            content.classList.toggle('collapsed');
        });
    });
}

// Navigate to a specific page within dashboard
function navigateToPage(pageName) {
    // Update current page
    currentPage = pageName;
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update navigation active state
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === pageName) {
            item.classList.add('active');
        }
    });
    
    // Scroll to top
    const contentArea = document.querySelector('.content-area');
    if (contentArea) {
        contentArea.scrollTop = 0;
    }
}

// Show a specific page
function showPage(pageName) {
    navigateToPage(pageName);
}

// ==========================================
// MENU TOGGLE & SIDEBAR
// ==========================================

// Initialize menu toggle
function initializeMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const appContainer = document.getElementById('appContainer');
    const sidebar = document.getElementById('sidebar');
    
    if (menuToggle && appContainer && sidebar) {
        menuToggle.addEventListener('click', function() {
            const isMobile = window.innerWidth < 768;
            
            if (isMobile) {
                // Mobile behavior - toggle sidebar overlay
                sidebar.classList.toggle('mobile-open');
                sidebarCollapsed = !sidebar.classList.contains('mobile-open');
                
                // Create or toggle mobile overlay
                let overlay = document.querySelector('.mobile-overlay');
                if (!overlay) {
                    overlay = document.createElement('div');
                    overlay.className = 'mobile-overlay';
                    document.body.appendChild(overlay);
                    
                    overlay.addEventListener('click', function() {
                        sidebar.classList.remove('mobile-open');
                        overlay.classList.remove('active');
                        sidebarCollapsed = true;
                    });
                }
                
                if (sidebar.classList.contains('mobile-open')) {
                    overlay.classList.add('active');
                } else {
                    overlay.classList.remove('active');
                }
            } else {
                // Desktop behavior - collapse sidebar
                sidebarCollapsed = !sidebarCollapsed;
                
                if (sidebarCollapsed) {
                    appContainer.classList.add('sidebar-collapsed');
                } else {
                    appContainer.classList.remove('sidebar-collapsed');
                }
            }
        });
    }
}

// Handle responsive sidebar for mobile
function handleResponsiveSidebar() {
    const appContainer = document.getElementById('appContainer');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
        // On mobile, ensure sidebar is closed and remove desktop classes
        if (sidebar) {
            sidebar.classList.remove('mobile-open');
        }
        if (appContainer) {
            appContainer.classList.remove('sidebar-collapsed');
        }
        if (overlay) {
            overlay.classList.remove('active');
        }
        sidebarCollapsed = true;
    } else {
        // On desktop, remove mobile classes and handle desktop sidebar
        if (sidebar) {
            sidebar.classList.remove('mobile-open');
        }
        if (overlay) {
            overlay.classList.remove('active');
        }
        
        if (window.innerWidth < 1024 && !sidebarCollapsed) {
            appContainer.classList.add('sidebar-collapsed');
            sidebarCollapsed = true;
        }
    }
}

// Listen for window resize
window.addEventListener('resize', handleResponsiveSidebar);

// ==========================================
// SEARCH & FILTER FUNCTIONS
// ==========================================

// Search functionality
function handleSearch(searchTerm) {
    console.log('Searching for:', searchTerm);
    // TODO: Implement search logic here
    // Filter tables, cards, or lists based on searchTerm
}

// Add search input listeners
function initializeSearchInputs() {
    const searchInputs = document.querySelectorAll('input[type="text"]');
    
    searchInputs.forEach(input => {
        if (input.placeholder.toLowerCase().includes('search')) {
            input.addEventListener('input', function(e) {
                handleSearch(e.target.value);
            });
        }
    });
}

// Filter functionality
function handleFilter(filterType, filterValue) {
    console.log('Filtering:', filterType, filterValue);
    // TODO: Implement filter logic here
    // Filter students by program, semester, etc.
}

// Initialize select filters
function initializeFilters() {
    const filterSelects = document.querySelectorAll('.filter-select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', function(e) {
            const filterType = this.options[this.selectedIndex].text;
            handleFilter(filterType, e.target.value);
        });
    });
}

// Initialize dropdown checkbox
function initializeDropdownCheckbox() {
    const dropdowns = document.querySelectorAll('.dropdown-checkbox');
    
    dropdowns.forEach(dropdown => {
        const btn = dropdown.querySelector('.dropdown-btn');
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                dropdown.classList.toggle('active');
            });
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown-checkbox')) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
}

// ==========================================
// TABLE FUNCTIONS
// ==========================================

// Add event listeners for table actions
function initializeTableActions() {
    const moreButtons = document.querySelectorAll('.table-row .material-icons');
    
    moreButtons.forEach(button => {
        if (button.textContent === 'more_vert') {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                showContextMenu(this);
            });
        }
    });
}

// Show context menu
function showContextMenu(element) {
    console.log('Showing context menu for:', element);
    // TODO: Implement context menu with options like:
    // - View Details
    // - Edit
    // - Delete
    alert('Context menu options:\n- View Details\n- Edit\n- Delete');
}

// Table sorting
function sortTable(column) {
    console.log('Sorting by:', column);
    // TODO: Implement sorting logic here
}

// Student actions
function handleStudentAction(studentId, action) {
    console.log('Student action:', studentId, action);
    // TODO: Implement student actions (edit, delete, view details, etc.)
}

// Staff actions
function handleStaffAction(staffId, action) {
    console.log('Staff action:', staffId, action);
    // TODO: Implement staff actions
}

// ==========================================
// PAGINATION
// ==========================================

// Initialize pagination buttons
function initializePagination() {
    const paginationButtons = document.querySelectorAll('.pagination button');
    
    paginationButtons.forEach(button => {
        button.addEventListener('click', function() {
            const direction = this.textContent.toLowerCase().includes('next') ? 'next' : 'previous';
            changePage(direction);
        });
    });
}


// Pagination
function changePage(direction) {
    console.log('Changing page:', direction);
    // TODO: Implement pagination logic here
    // Load next/previous set of data
}

// OPEN & CLOSE MODAL
const modal = document.getElementById("newStudentModal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModalBtn");

openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

{
const modal = document.getElementById("newStudentModal");
    const openBtn = document.getElementById("openModalBtn");
    const closeBtn = document.getElementById("closeModalBtn");

    openBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

}

// ==========================================
// COURSE FUNCTIONS
// ==========================================

// Initialize course cards
function initializeCourseCards() {
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('click', function() {
            const courseTitle = this.querySelector('.course-info p').textContent;
            handleCourseClick(courseTitle);
        });
    });
}

// Course card click handler
function handleCourseClick(courseId) {
    console.log('Opening course:', courseId);
    // TODO: Implement course navigation
    // Show course details, materials, assignments, etc.
    alert(`Opening course: ${courseId}`);
}

// ==========================================
// MESSAGE FUNCTIONS
// ==========================================

// Initialize message items
function initializeMessageItems() {
    const messageItems = document.querySelectorAll('.message-item, .message-full-item');
    
    messageItems.forEach(item => {
        item.addEventListener('click', function() {
            const messageTitle = this.querySelector('.message-title, .message-sender')?.textContent;
            if (messageTitle) {
                handleMessageClick(messageTitle);
            }
        });
    });
}

// Message click handler
function handleMessageClick(messageId) {
    console.log('Opening message:', messageId);
    // TODO: Implement message view
    // Show full message content, attachments, etc.
    alert(`Opening message: ${messageId}`);
}

// ==========================================
// FORM FUNCTIONS
// ==========================================

// Add new student
function addNewStudent() {
    console.log('Adding new student');
    // TODO: Implement add student modal/page
    // Show form to input student details
    alert('Add New Student form would open here');
}

// Form submission handlers
function handleFeedbackSubmit(event) {
    if (event) {
        event.preventDefault();
    }
    console.log('Submitting feedback form');
    // TODO: Implement form submission
    // Validate and send form data
    alert('Feedback form submitted successfully!');
}

// Reset feedback form
function resetFeedbackForm() {
    console.log('Resetting feedback form');
    const form = document.querySelector('.feedback-form');
    if (form) {
        const selects = form.querySelectorAll('select');
        selects.forEach(select => select.selectedIndex = 0);
    }
    const checkbox = document.getElementById('staffWise');
    if (checkbox) {
        checkbox.checked = false;
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Format dates
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Get relative time
function getRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        return 'Today';
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else if (diffDays < 365) {
        const months = Math.floor(diffDays / 30);
        return `${months} month${months > 1 ? 's' : ''} ago`;
    } else {
        const years = Math.floor(diffDays / 365);
        return `${years} year${years > 1 ? 's' : ''} ago`;
    }
}

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC to close sidebar on mobile
    if (e.key === 'Escape' && !sidebarCollapsed && window.innerWidth < 768) {
        const appContainer = document.getElementById('appContainer');
        if (appContainer) {
            appContainer.classList.add('sidebar-collapsed');
            sidebarCollapsed = true;
        }
    }
    
    // ESC to close dropdowns
    if (e.key === 'Escape') {
        const dropdowns = document.querySelectorAll('.dropdown-checkbox');
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

// ==========================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ==========================================

window.showWelcomePage = showWelcomePage;
window.showLoginPage = showLoginPage;
window.handleLogin = handleLogin;
window.handleLogout = handleLogout;
window.navigateToPage = navigateToPage;
window.showPage = showPage;
window.handleSearch = handleSearch;
window.handleFilter = handleFilter;
window.sortTable = sortTable;
window.changePage = changePage;
window.handleCourseClick = handleCourseClick;
window.handleMessageClick = handleMessageClick;
window.handleStudentAction = handleStudentAction;
window.handleStaffAction = handleStaffAction;
window.handleFeedbackSubmit = handleFeedbackSubmit;
window.resetFeedbackForm = resetFeedbackForm;
window.addNewStudent = addNewStudent;
window.formatDate = formatDate;
window.getRelativeTime = getRelativeTime;
window.navigateToStudentPage = navigateToStudentPage;

// ==========================================
// INITIALIZATION COMPLETE
// ==========================================

console.log('LMS Application initialized successfully!');
console.log('System ready with complete navigation flow:');
console.log('Welcome → Login → Dashboard');
console.log('Color Scheme Applied:');
console.log('- Primary Blue: #3A66FF');
console.log('- Primary Hover: #2F55D6');
console.log('- Sidebar Active: #536DFF');
console.log('- Secondary Gray: #6B7280');
console.log('- Border Gray: #E5E7EB');
console.log('- Background Gray: #F5F7FB');

// ==========================================
// CALENDAR FUNCTIONS
// ==========================================

let currentCalendarDate = new Date();
let selectedDate = new Date();

// Initialize calendar when page loads
function initializeCalendar() {
    generateCalendar();
    updateSelectedDateInfo();
}

// Generate calendar days
function generateCalendar() {
    const calendarDays = document.getElementById('calendarDays');
    const currentMonth = document.getElementById('currentMonth');
    
    if (!calendarDays || !currentMonth) return;
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    // Update month display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    currentMonth.textContent = `${monthNames[month]} ${year}`;
    
    // Clear previous days
    calendarDays.innerHTML = '';
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    // Add previous month's trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
        const dayElement = createCalendarDay(daysInPrevMonth - i, true);
        calendarDays.appendChild(dayElement);
    }
    
    // Add current month's days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = createCalendarDay(day, false);
        calendarDays.appendChild(dayElement);
    }
    
    // Add next month's leading days
    const totalCells = calendarDays.children.length;
    const remainingCells = 42 - totalCells; // 6 rows × 7 days
    for (let day = 1; day <= remainingCells; day++) {
        const dayElement = createCalendarDay(day, true);
        calendarDays.appendChild(dayElement);
    }
}

// Create individual calendar day element
function createCalendarDay(day, isOtherMonth) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = day;
    
    if (isOtherMonth) {
        dayElement.classList.add('other-month');
    }
    
    // Check if it's today
    const today = new Date();
    const currentYear = currentCalendarDate.getFullYear();
    const currentMonth = currentCalendarDate.getMonth();
    
    if (!isOtherMonth && 
        day === today.getDate() && 
        currentMonth === today.getMonth() && 
        currentYear === today.getFullYear()) {
        dayElement.classList.add('today');
    }
    
    // Check if it's selected date
    if (!isOtherMonth &&
        day === selectedDate.getDate() &&
        currentMonth === selectedDate.getMonth() &&
        currentYear === selectedDate.getFullYear()) {
        dayElement.classList.add('selected');
    }
    
    // Add events for specific dates (sample data)
    if (!isOtherMonth && (day === 15 || day === 16 || day === 25)) {
        dayElement.classList.add('has-event');
    }
    
    // Add click event
    dayElement.addEventListener('click', function() {
        if (!isOtherMonth) {
            selectDate(new Date(currentYear, currentMonth, day));
        }
    });
    
    return dayElement;
}

// Select a date
function selectDate(date) {
    selectedDate = date;
    generateCalendar(); // Regenerate to update selected state
    updateSelectedDateInfo();
}

// Update selected date information
function updateSelectedDateInfo() {
    const selectedDateElement = document.getElementById('selectedDate');
    const selectedDateEventsElement = document.getElementById('selectedDateEvents');
    
    if (!selectedDateElement || !selectedDateEventsElement) return;
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    selectedDateElement.textContent = selectedDate.toLocaleDateString('en-US', options);
    
    // Sample event count logic
    const day = selectedDate.getDate();
    let eventCount = 0;
    if (day === 15) eventCount = 2;
    else if (day === 16) eventCount = 1;
    else if (day === 25) eventCount = 1;
    
    selectedDateEventsElement.textContent = eventCount > 0 ? 
        `${eventCount} event${eventCount > 1 ? 's' : ''} scheduled` : 
        'No events scheduled';
}

// Change month
function changeMonth(direction) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + direction);
    generateCalendar();
}

// Initialize calendar when navigating to calendar page
function initializeCalendarPage() {
    // Wait a bit for DOM to be ready
    setTimeout(() => {
        initializeCalendar();
    }, 100);
}

// Override the existing navigateToPage function to handle calendar initialization
const originalNavigateToPage = window.navigateToPage;
window.navigateToPage = function(pageName) {
    originalNavigateToPage(pageName);
    
    if (pageName === 'calendar') {
        initializeCalendarPage();
    }
};

// Export calendar functions
window.changeMonth = changeMonth;
window.initializeCalendar = initializeCalendar;
window.selectDate = selectDate;

console.log('Calendar functionality added successfully!');
// ==========================================
// HOLIDAY CALENDAR FUNCTIONS
// ==========================================

let currentHolidayDate = new Date();

// Initialize holiday calendar when page loads
function initializeHolidayCalendar() {
    generateHolidayCalendar();
    updateSelectedHolidayInfo();
}

// Generate holiday calendar days
function generateHolidayCalendar() {
    const calendarDays = document.getElementById('holidayCalendarDays');
    const currentMonth = document.getElementById('currentHolidayMonth');
    
    if (!calendarDays || !currentMonth) return;
    
    const year = currentHolidayDate.getFullYear();
    const month = currentHolidayDate.getMonth();
    
    // Update month display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    currentMonth.textContent = `${monthNames[month]} ${year}`;
    
    // Clear previous days
    calendarDays.innerHTML = '';
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    // Add previous month's trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
        const dayElement = createHolidayCalendarDay(daysInPrevMonth - i, true);
        calendarDays.appendChild(dayElement);
    }
    
    // Add current month's days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = createHolidayCalendarDay(day, false);
        calendarDays.appendChild(dayElement);
    }
    
    // Add next month's leading days
    const totalCells = calendarDays.children.length;
    const remainingCells = 42 - totalCells; // 6 rows × 7 days
    for (let day = 1; day <= remainingCells; day++) {
        const dayElement = createHolidayCalendarDay(day, true);
        calendarDays.appendChild(dayElement);
    }
}

// Create individual holiday calendar day element
function createHolidayCalendarDay(day, isOtherMonth) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = day;
    
    if (isOtherMonth) {
        dayElement.classList.add('other-month');
    }
    
    // Check if it's today
    const today = new Date();
    const currentYear = currentHolidayDate.getFullYear();
    const currentMonth = currentHolidayDate.getMonth();
    
    if (!isOtherMonth && 
        day === today.getDate() && 
        currentMonth === today.getMonth() && 
        currentYear === today.getFullYear()) {
        dayElement.classList.add('today');
    }
    
    // Add holiday markers for specific dates
    if (!isOtherMonth) {
        const holidayDates = getHolidayDatesForMonth(currentYear, currentMonth);
        if (holidayDates.includes(day)) {
            dayElement.classList.add('has-event');
        }
    }
    
    // Add click event
    dayElement.addEventListener('click', function() {
        if (!isOtherMonth) {
            selectHolidayDate(new Date(currentYear, currentMonth, day));
        }
    });
    
    return dayElement;
}

// Get holiday dates for a specific month
function getHolidayDatesForMonth(year, month) {
    const holidays = [
        { month: 11, day: 25 }, // Christmas (December)
        { month: 0, day: 1 },   // New Year (January)
        { month: 0, day: 26 },  // Republic Day (January)
        { month: 1, day: 14 },  // Valentine's Day (February)
        { month: 2, day: 8 },   // Women's Day (March)
        { month: 7, day: 15 },  // Independence Day (August)
        { month: 9, day: 2 },   // Gandhi Jayanti (October)
    ];
    
    return holidays
        .filter(holiday => holiday.month === month)
        .map(holiday => holiday.day);
}

// Select a holiday date
function selectHolidayDate(date) {
    updateSelectedHolidayInfo();
}

// Update selected holiday information
function updateSelectedHolidayInfo() {
    const selectedDateElement = document.getElementById('selectedHolidayDate');
    const selectedEventsElement = document.getElementById('selectedHolidayEvents');
    
    if (!selectedDateElement || !selectedEventsElement) return;
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    
    selectedDateElement.textContent = `${monthNames[currentHolidayDate.getMonth()]} ${currentHolidayDate.getFullYear()}`;
    
    // Count holidays in current month
    const holidayCount = getHolidayDatesForMonth(currentHolidayDate.getFullYear(), currentHolidayDate.getMonth()).length;
    selectedEventsElement.textContent = holidayCount > 0 ? 
        `${holidayCount} holiday${holidayCount > 1 ? 's' : ''} this month` : 
        'No holidays this month';
}

// Change holiday month
function changeHolidayMonth(direction) {
    currentHolidayDate.setMonth(currentHolidayDate.getMonth() + direction);
    generateHolidayCalendar();
    updateSelectedHolidayInfo();
}

// Initialize holiday calendar when navigating to holidays page
function initializeHolidayCalendarPage() {
    // Wait a bit for DOM to be ready
    setTimeout(() => {
        initializeHolidayCalendar();
    }, 100);
}

// Update the existing navigateToPage function to handle holiday calendar initialization
const originalNavigateToPageForHolidays = window.navigateToPage;
window.navigateToPage = function(pageName) {
    originalNavigateToPageForHolidays(pageName);
    
    if (pageName === 'calendar') {
        initializeCalendarPage();
    } else if (pageName === 'holidays') {
        initializeHolidayCalendarPage();
    }
};

// Export holiday calendar functions
window.changeHolidayMonth = changeHolidayMonth;
window.initializeHolidayCalendar = initializeHolidayCalendar;
window.selectHolidayDate = selectHolidayDate;

console.log('Holiday calendar functionality added successfully!');
// ==========================================
// ENHANCED ASSESSMENT FUNCTIONALITY
// ==========================================

// Initialize assessment tabs
function initializeAssessmentTabs() {
    const assessmentTabs = document.querySelectorAll('.assessment-tab[data-tab]');
    const assessmentContents = document.querySelectorAll('.assessment-content');
    
    assessmentTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            assessmentTabs.forEach(t => t.classList.remove('active'));
            assessmentContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(`${targetTab}-content`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Initialize create assessment modal
function initializeCreateAssessmentModal() {
    const createBtn = document.getElementById('createAssessmentBtn');
    const modal = document.getElementById('createAssessmentModal');
    const closeBtn = document.getElementById('closeAssessmentModalBtn');
    const form = document.getElementById('createAssessmentForm');
    
    if (createBtn && modal && closeBtn) {
        createBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
        
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleCreateAssessment();
        });
    }
}

// Handle create assessment form submission
function handleCreateAssessment() {
    console.log('Creating new assessment...');
    // TODO: Implement assessment creation logic
    alert('Assessment created successfully!');
    document.getElementById('createAssessmentModal').style.display = 'none';
}

// ==========================================
// ENHANCED ASSIGNMENT FUNCTIONALITY
// ==========================================

// Initialize add assignment modal
function initializeAddAssignmentModal() {
    const addBtn = document.getElementById('addAssignmentBtn');
    const modal = document.getElementById('addAssignmentModal');
    const closeBtn = document.getElementById('closeAssignmentModalBtn');
    const form = document.getElementById('addAssignmentForm');
    
    if (addBtn && modal && closeBtn) {
        addBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
        
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddAssignment();
        });
    }
}

// Handle add assignment form submission
function handleAddAssignment() {
    console.log('Adding new assignment...');
    // TODO: Implement assignment creation logic
    alert('Assignment added successfully!');
    document.getElementById('addAssignmentModal').style.display = 'none';
}

// ==========================================
// UPDATE INITIALIZATION FUNCTION
// ==========================================

// Update the main initialization function to include new features
const originalInitializeDashboardFeatures = initializeDashboardFeatures;
initializeDashboardFeatures = function() {
    originalInitializeDashboardFeatures();
    
    // Initialize new features
    initializeAssessmentTabs();
    initializeCreateAssessmentModal();
    initializeAddAssignmentModal();
    
    // Initialize OBE features
    initializeOBETabs();
    initializeAddOutcomeModal();
};

// ==========================================
// OBE TAB FUNCTIONALITY
// ==========================================

// Initialize OBE tabs
function initializeOBETabs() {
    const obeTabs = document.querySelectorAll('.obe-tab[data-obe-tab]');
    const obeContents = document.querySelectorAll('.obe-content');
    
    obeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-obe-tab');
            
            // Remove active class from all tabs and contents
            obeTabs.forEach(t => t.classList.remove('active'));
            obeContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(`${targetTab}-content`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    // Initialize circular progress for attainment stats
    initializeCircularProgress();
}

// Initialize circular progress indicators
function initializeCircularProgress() {
    const statCircles = document.querySelectorAll('.stat-circle[data-percentage]');
    
    statCircles.forEach(circle => {
        const percentage = circle.getAttribute('data-percentage');
        circle.style.setProperty('--percentage', percentage);
    });
}

// Initialize Add Outcome modal
function initializeAddOutcomeModal() {
    const addBtn = document.getElementById('addOutcomeBtn');
    const modal = document.getElementById('addOutcomeModal');
    const closeBtn = document.getElementById('closeOutcomeModalBtn');
    const form = document.getElementById('addOutcomeForm');
    const outcomeType = document.getElementById('outcomeType');
    const courseGroup = document.getElementById('courseGroup');
    const poMappingGrid = document.getElementById('poMappingGrid');
    
    if (addBtn && modal && closeBtn) {
        addBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
        
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // Handle outcome type change
    if (outcomeType && courseGroup && poMappingGrid) {
        outcomeType.addEventListener('change', function() {
            if (this.value === 'course') {
                courseGroup.style.display = 'block';
                poMappingGrid.style.display = 'grid';
            } else {
                courseGroup.style.display = 'none';
                poMappingGrid.style.display = 'none';
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddOutcome();
        });
    }
}

// Handle add outcome form submission
function handleAddOutcome() {
    const outcomeType = document.getElementById('outcomeType').value;
    const outcomeCode = document.getElementById('outcomeCode').value;
    const outcomeTitle = document.getElementById('outcomeTitle').value;
    const outcomeDescription = document.getElementById('outcomeDescription').value;
    const targetAttainment = document.getElementById('targetAttainment').value;
    const currentAttainment = document.getElementById('currentAttainment').value || 0;
    
    // Get selected assessment methods
    const assessmentMethods = [];
    document.querySelectorAll('#addOutcomeForm input[type="checkbox"]:checked').forEach(checkbox => {
        assessmentMethods.push(checkbox.value);
    });
    
    // Get PO mappings for course outcomes
    const poMappings = {};
    if (outcomeType === 'course') {
        const courseSelect = document.getElementById('courseSelect').value;
        document.querySelectorAll('.po-mapping-item select').forEach(select => {
            poMappings[select.name] = select.value;
        });
    }
    
    // Create outcome object
    const newOutcome = {
        type: outcomeType,
        code: outcomeCode,
        title: outcomeTitle,
        description: outcomeDescription,
        targetAttainment: parseInt(targetAttainment),
        currentAttainment: parseInt(currentAttainment),
        assessmentMethods: assessmentMethods,
        poMappings: poMappings,
        course: outcomeType === 'course' ? document.getElementById('courseSelect').value : null
    };
    
    console.log('New outcome created:', newOutcome);
    
    // TODO: Add the outcome to the appropriate tab
    // For now, show success message
    alert(`${outcomeType === 'program' ? 'Program' : 'Course'} Outcome "${outcomeCode}: ${outcomeTitle}" added successfully!`);
    
    // Close modal and reset form
    document.getElementById('addOutcomeModal').style.display = 'none';
    document.getElementById('addOutcomeForm').reset();
    document.getElementById('courseGroup').style.display = 'none';
    document.getElementById('poMappingGrid').style.display = 'none';
}

// ==========================================
// UPDATE INITIALIZATION FUNCTION
// ==========================================

// OBE features are now initialized in the main initializeDashboardFeatures function above

// ==========================================
// EXPORT NEW FUNCTIONS
// ==========================================

window.handleCreateAssessment = handleCreateAssessment;
window.handleAddAssignment = handleAddAssignment;
window.initializeOBETabs = initializeOBETabs;
window.initializeAddOutcomeModal = initializeAddOutcomeModal;
window.handleAddOutcome = handleAddOutcome;

console.log('Enhanced LMS features with OBE functionality initialized successfully!');

// Handle login button click
function handleLogin() {
    const admissionNumber = document.getElementById('admissionNumber').value;
    const password = document.getElementById('password').value;
    
    // Basic validation
    if (!admissionNumber || !password) {
        alert('Please enter both admission number and password');
        return;
    }
    
    // Simple authentication (in real app, this would be an API call)
    // For demo purposes, accept any credentials
    if (admissionNumber && password) {
        // Store login state
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userType', currentUserType);
        sessionStorage.setItem('admissionNumber', admissionNumber);
        
        // Redirect to std.html for student login, staff stays on index.html
        if (currentUserType === 'student') {
            window.location.href = 'std.html';
        } else {
            // Show dashboard for staff
            showDashboard();
            initializeDashboardFeatures();
        }
        
        // Clear form
        document.getElementById('admissionNumber').value = '';
        document.getElementById('password').value = '';
    } else {
        alert('Invalid credentials. Please try again.');
    }
}