// Global variables
let currentPage = 'dashboard';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('SSVM Dashboard loaded successfully');
    
    // Initialize page navigation
    initializeNavigation();
    
    // Initialize sidebar functionality
    initializeSidebar();
    
    // Initialize responsive menu
    initializeResponsiveMenu();
    
    // Initialize dashboard features
    setTimeout(() => {
        initializeDashboardFeatures();
        initializeSearch();
        initializeFilters();
        initializeAnimations();
    }, 100);
});

// Logout Handler
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        console.log('User logged out');
        
        // Clear session storage
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('userType');
        sessionStorage.removeItem('admissionNumber');
        
        // Redirect to welcome page (index.html)
        window.location.href = 'index.html';
    }
}

// Main Dashboard Navigation - Instant
function initializeNavigation() {
    // Handle main dashboard navigation with instant response
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    navItems.forEach(item => {
        item.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            const pageName = this.getAttribute('data-page');
            navigateToPageInstant(pageName);
        });
    });
}

function navigateToPage(pageName) {
    // Use instant navigation
    navigateToPageInstant(pageName);
}

// Sidebar Functionality
function initializeSidebar() {
    // Handle section toggles
    const sectionHeaders = document.querySelectorAll('.nav-section-header');
    sectionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const sectionName = this.getAttribute('data-section');
            const sectionContent = document.getElementById(`section-${sectionName}`);
            
            // Toggle collapsed state
            this.classList.toggle('collapsed');
            sectionContent.classList.toggle('collapsed');
            
            console.log('Toggled section:', sectionName);
        });
    });
}

// Responsive Menu
function initializeResponsiveMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
            console.log('Toggled sidebar');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768) {
            const sidebar = document.getElementById('sidebar');
            const menuToggle = document.getElementById('menuToggle');
            
            if (sidebar && menuToggle) {
                if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                    sidebar.classList.remove('open');
                }
            }
        }
    });
}

// Dashboard Specific Functions
function initializeDashboardFeatures() {
    // Initialize modal for new student
    const openModalBtn = document.getElementById('openModalBtn');
    const modal = document.getElementById('newStudentModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    if (openModalBtn && modal) {
        openModalBtn.addEventListener('click', function() {
            modal.style.display = 'flex';
        });
    }
    
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // Handle form submission
    const newStudentForm = document.getElementById('newStudentForm');
    if (newStudentForm) {
        newStudentForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Student registration submitted successfully!');
            modal.style.display = 'none';
            newStudentForm.reset();
        });
    }
}

// Search Functionality
function initializeSearch() {
    const searchInputs = document.querySelectorAll('input[type="text"][placeholder*="Search"]');
    searchInputs.forEach(input => {
        input.addEventListener('input', function(event) {
            const searchTerm = event.target.value.toLowerCase();
            console.log('Searching for:', searchTerm);
            
            // Here you would implement actual search functionality
            // For now, we'll just log the search term
        });
    });
}

// Filter Functionality
function initializeFilters() {
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function(event) {
            const filterValue = event.target.value;
            const filterType = event.target.options[0].textContent;
            console.log('Filter applied:', filterType, filterValue);
            
            // Here you would implement actual filtering functionality
        });
    });
}

// Utility Functions

// Animation Helpers
function addClickAnimation(element) {
    element.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

// Initialize animations for menu items
function initializeAnimations() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        addClickAnimation(button);
    });
}

// Window resize handler
function handleResize() {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth > 768 && sidebar) {
        sidebar.classList.remove('open');
    }
}

// Event Listeners
window.addEventListener('resize', handleResize);

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Escape key to close modals
    if (event.key === 'Escape') {
        const modal = document.getElementById('newStudentModal');
        if (modal && modal.style.display === 'flex') {
            modal.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + K for search focus
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// Export functions for global access
window.handleLogout = handleLogout;
window.navigateToPage = navigateToPage;

console.log('SSVM Dashboard JavaScript loaded successfully');
// Calendar functionality
let currentMonth = new Date().getMonth(); // Current month (0-based)
let currentYear = new Date().getFullYear(); // Current year

const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function initializeCalendar() {
    console.log('Initializing calendar...');
    
    // Wait for DOM to be ready
    setTimeout(() => {
        // Remove existing event listeners to avoid duplicates
        const prevBtn = document.getElementById('prev-month');
        const nextBtn = document.getElementById('next-month');
        
        if (prevBtn) {
            // Remove existing listeners by cloning
            const newPrevBtn = prevBtn.cloneNode(true);
            prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
            
            newPrevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Previous month clicked');
                navigateMonth(-1);
            });
        }
        
        if (nextBtn) {
            // Remove existing listeners by cloning
            const newNextBtn = nextBtn.cloneNode(true);
            nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
            
            newNextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Next month clicked');
                navigateMonth(1);
            });
        }
        
        // Initialize calendar display
        updateCalendarDisplay();
    }, 100);
}

function navigateMonth(direction) {
    console.log(`Navigating month: ${direction}, current: ${monthNames[currentMonth]} ${currentYear}`);
    
    currentMonth += direction;
    
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    
    console.log(`New month: ${monthNames[currentMonth]} ${currentYear}`);
    
    // Update calendar display with error handling
    try {
        updateCalendarDisplay();
    } catch (error) {
        console.error('Error updating calendar display:', error);
        // Fallback: try again after a short delay
        setTimeout(() => {
            try {
                updateCalendarDisplay();
            } catch (retryError) {
                console.error('Retry failed:', retryError);
            }
        }, 100);
    }
}

function updateCalendarDisplay() {
    console.log(`Updating calendar display for ${monthNames[currentMonth]} ${currentYear}`);
    
    // Update month title
    const monthTitle = document.querySelector('.mini-month-title');
    if (monthTitle) {
        monthTitle.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        console.log('Updated month title');
    } else {
        console.log('Month title element not found');
    }
    
    // Update calendar grid
    updateCalendarGrid();
    
    // Update hero banner date
    updateHeroBanner();
}

function updateCalendarGrid() {
    const calendarGrid = document.querySelector('.mini-calendar-grid');
    if (!calendarGrid) {
        console.log('Calendar grid not found');
        return;
    }
    
    console.log('Updating calendar grid...');
    
    // Clear existing day cells (keep headers)
    const dayCells = calendarGrid.querySelectorAll('.mini-day-cell');
    dayCells.forEach(cell => cell.remove());
    
    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    console.log(`First day: ${firstDay}, Days in month: ${daysInMonth}`);
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'mini-day-cell empty';
        calendarGrid.appendChild(emptyCell);
    }
    
    // Add day cells
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'mini-day-cell';
        dayCell.textContent = day;
        
        // Highlight today (if current month/year)
        const today = new Date();
        if (currentYear === today.getFullYear() && 
            currentMonth === today.getMonth() && 
            day === today.getDate()) {
            dayCell.classList.add('today');
        }
        
        // Add click event
        dayCell.addEventListener('click', (e) => {
            e.preventDefault();
            selectDate(day);
        });
        
        calendarGrid.appendChild(dayCell);
    }
    
    // Fill remaining cells to complete the grid (6 rows x 7 days = 42 cells)
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells;
    
    for (let i = 0; i < remainingCells; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'mini-day-cell empty';
        calendarGrid.appendChild(emptyCell);
    }
    
    console.log(`Added ${daysInMonth} day cells with ${remainingCells} empty cells`);
}

function selectDate(day) {
    console.log(`Selected date: ${day} ${monthNames[currentMonth]} ${currentYear}`);
    
    // Remove previous selection
    document.querySelectorAll('.mini-day-cell.selected').forEach(cell => {
        cell.classList.remove('selected');
    });
    
    // Add selection to clicked day
    if (event && event.target) {
        event.target.classList.add('selected');
    }
    
    // Update hero banner with selected date
    updateHeroBanner(day);
}

// Force calendar refresh when calendar page is shown
function refreshCalendarOnPageShow() {
    const calendarPage = document.getElementById('page-calendar');
    if (calendarPage && calendarPage.classList.contains('active')) {
        console.log('Calendar page is active, refreshing calendar...');
        
        // Reset to current month if needed
        const today = new Date();
        if (currentMonth !== today.getMonth() || currentYear !== today.getFullYear()) {
            console.log('Resetting to current month...');
            currentMonth = today.getMonth();
            currentYear = today.getFullYear();
        }
        
        setTimeout(() => {
            initializeCalendar();
        }, 100);
    }
}

// Add calendar refresh to the enhanced navigation
function addCalendarRefreshToNavigation() {
    // Override the existing navigation function to include calendar refresh
    const originalNavigateToPageInstant = window.navigateToPageInstant;
    
    window.navigateToPageInstant = function(pageName) {
        // Call original navigation
        if (originalNavigateToPageInstant) {
            originalNavigateToPageInstant(pageName);
        }
        
        // Special handling for calendar page
        if (pageName === 'calendar') {
            console.log('Navigating to calendar, ensuring proper initialization...');
            setTimeout(() => {
                refreshCalendarOnPageShow();
            }, 200);
        }
    };
}

function updateHeroBanner(selectedDay = null) {
    const heroContent = document.querySelector('.hero-content h2');
    if (!heroContent) {
        console.log('Hero content not found');
        return;
    }
    
    const day = selectedDay || new Date().getDate();
    const date = new Date(currentYear, currentMonth, day);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    const monthName = monthNames[currentMonth];
    
    const newText = `${dayName}, ${monthName} ${day}, ${currentYear}`;
    heroContent.textContent = newText;
    console.log('Updated hero banner:', newText);
}

// Initialize calendar when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, setting up calendar...');
    
    // Set current month and year to today's date
    const today = new Date();
    currentMonth = today.getMonth();
    currentYear = today.getFullYear();
    
    // Add calendar initialization to existing DOMContentLoaded
    setTimeout(() => {
        // Only initialize if we're on the calendar page
        const calendarPage = document.getElementById('page-calendar');
        if (calendarPage && (currentPage === 'calendar' || calendarPage.classList.contains('active'))) {
            console.log('Calendar page is active, initializing...');
            initializeCalendar();
        }
    }, 500);
});

// Enhanced calendar initialization for navigation
function enhanceCalendarNavigation() {
    const originalNavigateToPageInstant = navigateToPageInstant;
    
    window.navigateToPageInstant = function(pageName) {
        originalNavigateToPageInstant(pageName);
        
        // Initialize calendar if navigating to calendar page
        if (pageName === 'calendar') {
            console.log('Navigating to calendar page, initializing calendar...');
            setTimeout(() => {
                initializeCalendar();
            }, 150);
        }
    };
}

// Call enhancement
enhanceCalendarNavigation();
// Notice Board functionality
function initializeNoticeBoard() {
    // Filter tab functionality
    const filterTabs = document.querySelectorAll('.filter-tab');
    const noticeCards = document.querySelectorAll('.notice-card');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get filter type
            const filterType = this.textContent.toLowerCase().trim();
            
            // Filter notice cards
            noticeCards.forEach(card => {
                if (filterType === 'all notices') {
                    card.style.display = 'block';
                } else if (card.classList.contains(filterType)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Read More button functionality
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const noticeCard = this.closest('.notice-card');
            const title = noticeCard.querySelector('h3').textContent;
            
            // Show modal or expand content (for now, just alert)
            alert(`Opening full notice: "${title}"\n\nThis would typically open a modal or navigate to a detailed view.`);
        });
    });
}

// Add notice board initialization to existing DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // Add to existing initialization
    setTimeout(() => {
        initializeNoticeBoard();
    }, 300);
});

// Add notice board initialization to navigation
const originalNavigateToPageForNotices = navigateToPage;
navigateToPage = function(pageName) {
    originalNavigateToPageForNotices(pageName);
    
    // Initialize notice board if navigating to notice board page
    if (pageName === 'notice-board') {
        setTimeout(() => {
            initializeNoticeBoard();
        }, 100);
    }
};
// Class Allocation button functionality
function initializeHeaderButtons() {
    const classAllocationBtn = document.querySelector('.btn-primary');
    if (classAllocationBtn && classAllocationBtn.textContent.includes('Class Allocation')) {
        classAllocationBtn.addEventListener('click', function() {
            alert('🏫 Class Allocation System\n\nThis would typically open:\n• Room assignments\n• Class schedules\n• Teacher allocations\n• Student distributions');
        });
    }
}

// Initialize header buttons
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        initializeHeaderButtons();
    }, 400);
});
// Enhanced button interactions
function enhanceButtonInteractions() {
    // Add hover effects to all primary buttons
    const primaryButtons = document.querySelectorAll('.btn-primary, .submit-btn, .form-submit, .assignment-submit');
    
    primaryButtons.forEach(button => {
        // Mouse enter (hover)
        button.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--primary-hover)';
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(47, 85, 214, 0.3)';
        });
        
        // Mouse leave
        button.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.backgroundColor = 'var(--primary-blue)';
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            }
        });
        
        // Mouse down (click)
        button.addEventListener('mousedown', function() {
            this.style.backgroundColor = 'var(--primary-hover)';
            this.style.transform = 'translateY(0)';
        });
        
        // Mouse up
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-2px)';
        });
    });
    
    // Enhanced navigation menu interactions
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.backgroundColor = 'var(--background-gray)';
                this.style.color = 'var(--primary-blue)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.backgroundColor = '';
                this.style.color = '';
            }
        });
        
        item.addEventListener('mousedown', function() {
            this.style.backgroundColor = 'var(--primary-hover)';
            this.style.color = 'white';
        });
    });
}

// Initialize enhanced interactions
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        enhanceButtonInteractions();
    }, 500);
});

// Re-apply when navigating to new pages
const originalNavigateForButtons = navigateToPage;
navigateToPage = function(pageName) {
    originalNavigateForButtons(pageName);
    
    setTimeout(() => {
        enhanceButtonInteractions();
    }, 100);
};
// Specific Class Allocation button enhancement
function enhanceClassAllocationButton() {
    const classAllocationBtn = document.querySelector('.header .btn-primary');
    
    if (classAllocationBtn) {
        // Ensure it has the correct base styling
        classAllocationBtn.style.backgroundColor = 'var(--primary-blue)';
        classAllocationBtn.style.transition = 'all 0.2s ease';
        
        // Enhanced hover effect
        classAllocationBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--primary-hover)';
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(47, 85, 214, 0.3)';
        });
        
        classAllocationBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'var(--primary-blue)';
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        classAllocationBtn.addEventListener('mousedown', function() {
            this.style.backgroundColor = 'var(--primary-hover)';
            this.style.transform = 'translateY(0)';
        });
        
        classAllocationBtn.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-2px)';
        });
    }
}

// Enhanced menu item interactions - Instant color changes
function enhanceMenuItems() {
    const menuItems = document.querySelectorAll('.nav-item');
    
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.backgroundColor = 'var(--background-gray)';
                this.style.color = 'var(--primary-blue)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.backgroundColor = '';
                this.style.color = '';
            }
        });
        
        // Remove mousedown/mouseup to avoid conflicts with click
    });
}

// Initialize all enhancements
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        enhanceClassAllocationButton();
        enhanceMenuItems();
    }, 600);
});

// Re-apply enhancements when navigating
const originalNavigateForEnhancements = navigateToPage;
navigateToPage = function(pageName) {
    originalNavigateForEnhancements(pageName);
    
    setTimeout(() => {
        enhanceClassAllocationButton();
        enhanceMenuItems();
    }, 150);
};
// Fix menu navigation issues - Instant navigation
function fixMenuNavigation() {
    // Ensure all nav items are clickable
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    
    navItems.forEach(item => {
        // Remove any existing event listeners to avoid duplicates
        item.removeEventListener('click', handleNavClick);
        
        // Add immediate click handler
        item.addEventListener('click', handleNavClick);
        
        // Ensure proper styling
        item.style.cursor = 'pointer';
        item.style.userSelect = 'none';
        
        // Add enhanced hover effects
        item.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.backgroundColor = 'var(--background-gray)';
                this.style.color = 'var(--primary-blue)';
                this.style.transform = 'translateX(4px)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.backgroundColor = '';
                this.style.color = '';
                this.style.transform = '';
            }
        });
    });
}

function handleNavClick(event) {
    event.preventDefault();
    event.stopPropagation();
    
    // Immediately reset all nav items to normal state
    const allNavItems = document.querySelectorAll('.nav-item[data-page]');
    allNavItems.forEach(item => {
        item.style.backgroundColor = '';
        item.style.color = '';
        item.style.transform = '';
        item.classList.remove('active');
    });
    
    const pageName = this.getAttribute('data-page');
    if (pageName) {
        console.log('Navigating to:', pageName);
        // Set this item as active immediately
        this.classList.add('active');
        // Immediate navigation without any delays
        navigateToPageInstant(pageName);
    }
}

// Instant navigation function
function navigateToPageInstant(pageName) {
    console.log('Instant navigation to:', pageName);
    
    // Update active nav item immediately and reset all styles
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    navItems.forEach(item => {
        // Remove active class and reset all inline styles immediately
        item.classList.remove('active');
        item.style.backgroundColor = '';
        item.style.color = '';
        item.style.transform = '';
        
        if (item.getAttribute('data-page') === pageName) {
            item.classList.add('active');
        }
    });
    
    // Show corresponding page immediately
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });
    
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
        targetPage.classList.add('active');
        targetPage.style.display = 'block';
        currentPage = pageName;
        
        // Initialize page-specific functionality immediately
        initializePageFeatures(pageName);
        
        // Special handling for calendar page
        if (pageName === 'calendar') {
            refreshCalendarOnPageShow();
        }
    }
}

// Initialize page-specific features
function initializePageFeatures(pageName) {
    console.log(`Initializing features for page: ${pageName}`);
    
    switch(pageName) {
        case 'calendar':
            // Add a small delay to ensure DOM is ready
            setTimeout(() => {
                initializeCalendar();
            }, 100);
            break;
        case 'notice-board':
            setTimeout(() => {
                initializeNoticeBoard();
            }, 100);
            break;
        default:
            // No specific initialization needed
            break;
    }
}

// Enhanced Report Card and Edit Profile button functionality
function enhanceProfileButtons() {
    // Report Card buttons - find by text content
    const allButtons = document.querySelectorAll('button, .action-btn');
    const reportCardBtns = Array.from(allButtons).filter(btn => 
        btn.textContent.includes('Report Card')
    );
    
    reportCardBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('📊 Report Card\n\nThis would open:\n• Academic performance\n• Grade reports\n• Progress analytics\n• Semester summaries');
        });
        
        // Enhanced hover effects
        btn.addEventListener('mouseenter', function() {
            if (this.classList.contains('btn-secondary')) {
                this.style.backgroundColor = 'var(--border-gray)';
                this.style.color = 'var(--primary-blue)';
            } else {
                this.style.backgroundColor = 'var(--primary-hover)';
            }
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            this.style.color = '';
            this.style.transform = '';
        });
    });
    
    // Edit Profile buttons - find by text content
    const editProfileBtns = Array.from(allButtons).filter(btn => 
        btn.textContent.includes('Edit Profile')
    );
    
    editProfileBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('✏️ Edit Profile\n\nThis would open:\n• Personal information editor\n• Contact details update\n• Profile picture upload\n• Account settings');
        });
        
        // Enhanced hover effects
        btn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--primary-hover)';
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
            this.style.transform = '';
        });
    });
}

// Fix sidebar section toggles
function fixSidebarSections() {
    const sectionHeaders = document.querySelectorAll('.nav-section-header');
    
    sectionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const sectionName = this.getAttribute('data-section');
            const sectionContent = document.getElementById(`section-${sectionName}`);
            
            if (sectionContent) {
                // Toggle collapsed state
                const isCollapsed = sectionContent.classList.contains('collapsed');
                
                if (isCollapsed) {
                    sectionContent.classList.remove('collapsed');
                    this.classList.remove('collapsed');
                } else {
                    sectionContent.classList.add('collapsed');
                    this.classList.add('collapsed');
                }
            }
        });
    });
}

// Initialize all fixes
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        fixMenuNavigation();
        enhanceProfileButtons();
        fixSidebarSections();
    }, 700);
});

// Re-apply fixes when navigating
const originalNavigateForFixes = navigateToPage;
navigateToPage = function(pageName) {
    originalNavigateForFixes(pageName);
    
    setTimeout(() => {
        fixMenuNavigation();
        enhanceProfileButtons();
    }, 200);
};
// Ensure all menu sections are accessible
function ensureMenuAccessibility() {
    // Expand all sections by default for better accessibility
    const collapsedSections = document.querySelectorAll('.nav-section-content.collapsed');
    const collapsedHeaders = document.querySelectorAll('.nav-section-header.collapsed');
    
    collapsedSections.forEach(section => {
        section.classList.remove('collapsed');
    });
    
    collapsedHeaders.forEach(header => {
        header.classList.remove('collapsed');
    });
    
    // Ensure all nav items are visible and clickable
    const allNavItems = document.querySelectorAll('.nav-item');
    allNavItems.forEach(item => {
        item.style.display = 'flex';
        item.style.pointerEvents = 'auto';
    });
}

// Debug function to check navigation
function debugNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    console.log('Found nav items:', navItems.length);
    
    navItems.forEach((item, index) => {
        const page = item.getAttribute('data-page');
        const isVisible = window.getComputedStyle(item).display !== 'none';
        const hasPointerEvents = window.getComputedStyle(item).pointerEvents !== 'none';
        
        console.log(`${index + 1}. ${page}: visible=${isVisible}, clickable=${hasPointerEvents}`);
    });
}

// Initialize with accessibility fixes
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        ensureMenuAccessibility();
        fixMenuNavigation();
        enhanceProfileButtons();
        fixSidebarSections();
        addCalendarRefreshToNavigation();
        
        // Debug navigation (remove in production)
        debugNavigation();
    }, 800);
});

// Additional calendar utilities
function ensureCalendarIsReady() {
    const calendarPage = document.getElementById('page-calendar');
    const calendarGrid = document.querySelector('.mini-calendar-grid');
    const monthTitle = document.querySelector('.mini-month-title');
    
    if (!calendarPage || !calendarGrid || !monthTitle) {
        console.log('Calendar elements not ready yet');
        return false;
    }
    
    return true;
}

function forceCalendarRefresh() {
    console.log('Forcing calendar refresh...');
    
    if (!ensureCalendarIsReady()) {
        setTimeout(forceCalendarRefresh, 100);
        return;
    }
    
    // Reset to current date
    const today = new Date();
    currentMonth = today.getMonth();
    currentYear = today.getFullYear();
    
    // Update display
    updateCalendarDisplay();
}

// Add to window for debugging
window.forceCalendarRefresh = forceCalendarRefresh;
window.debugCalendar = function() {
    console.log('Calendar Debug Info:');
    console.log('Current Month:', monthNames[currentMonth]);
    console.log('Current Year:', currentYear);
    console.log('Calendar Grid Found:', !!document.querySelector('.mini-calendar-grid'));
    console.log('Month Title Found:', !!document.querySelector('.mini-month-title'));
    console.log('Navigation Buttons Found:', {
        prev: !!document.getElementById('prev-month'),
        next: !!document.getElementById('next-month')
    });
};


// ===== HALL TICKET =====
function switchHtTab(tab) {
    document.querySelectorAll('.ht-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.ht-tab-content').forEach(c => c.classList.add('hidden'));
    document.getElementById('ht-' + tab).classList.remove('hidden');
    event.target.classList.add('active');
}

function generateHallTicket() {
    const name = document.getElementById('ht-name').value.trim() || 'Arjun Ravi';
    const cls  = document.getElementById('ht-class').value.trim() || 'XI - A';
    const roll = document.getElementById('ht-roll').value.trim() || '2023-1247';
    const exam = document.getElementById('ht-exam').value.trim() || 'Half-Yearly Examination 2023';
    const sd   = document.getElementById('ht-start-date').value;
    const ed   = document.getElementById('ht-end-date').value;
    const photoFile = document.getElementById('ht-photo').files[0];

    document.getElementById('ht-preview-name').textContent  = name;
    document.getElementById('ht-preview-class').textContent = cls;
    document.getElementById('ht-preview-roll').textContent  = roll;
    document.getElementById('ht-preview-exam').textContent  = 'HALL TICKET — ' + exam;

    if (sd && ed) {
        const fmt = d => new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
        document.getElementById('ht-preview-dates').textContent = fmt(sd) + ' – ' + fmt(ed);
    }

    if (photoFile) {
        const reader = new FileReader();
        reader.onload = e => { document.getElementById('ht-preview-photo').src = e.target.result; };
        reader.readAsDataURL(photoFile);
    }
}

function downloadHallTicket() {
    window.print();
}

function shareHallTicket(platform) {
    const text = encodeURIComponent('Hall Ticket for ' + (document.getElementById('ht-preview-name').textContent));
    if (platform === 'whatsapp') {
        window.open('https://wa.me/?text=' + text, '_blank');
    }
}

function handleCsvUpload(input) {
    const file = input.files[0];
    if (file) {
        const zone = document.getElementById('csvDropZone');
        zone.querySelector('p').textContent = '✅ ' + file.name + ' loaded';
    }
}

function generateBulkTickets() {
    alert('Bulk hall tickets generated! (PDF download would trigger here)');
}

// ===== SURVEY =====
let surveyAnswer = null;
// Simulated existing responses (out of 88 previous parents)
const surveyBase = { yes: 61, no: 27 }; // 61 allowed, 27 didn't

function selectSurveyAnswer(answer) {
    surveyAnswer = answer;
    document.getElementById('surveyYesBtn').classList.remove('selected-yes');
    document.getElementById('surveyNoBtn').classList.remove('selected-no');
    document.getElementById('surveyQuestion').classList.add('answered');
    if (answer === 'yes') {
        document.getElementById('surveyYesBtn').classList.add('selected-yes');
    } else {
        document.getElementById('surveyNoBtn').classList.add('selected-no');
    }
    document.getElementById('surveySubmitBtn').disabled = false;
}

function submitSurvey() {
    // Add user's vote to base counts
    let yes = surveyBase.yes, no = surveyBase.no;
    if (surveyAnswer === 'yes') yes += 1;
    else no += 1;
    const total = yes + no;
    const yesPct = Math.round((yes / total) * 100);
    const noPct  = 100 - yesPct;

    // Disable buttons so they can't re-submit
    document.getElementById('surveySubmitBtn').disabled = true;
    document.getElementById('surveyYesBtn').disabled = true;
    document.getElementById('surveyNoBtn').disabled = true;

    // Build result HTML
    document.getElementById('surveyTotalResponses').textContent = total + ' Responses';
    document.getElementById('surveyResultSingle').innerHTML = `
        <div class="survey-result-item">
            <p class="q-text">Do you allow your child to participate in the upcoming School Field Visit?</p>
            <div class="result-bars">
                <div class="result-bar-row">
                    <span class="result-bar-label yes">Yes</span>
                    <div class="result-bar-track">
                        <div class="result-bar-fill yes" style="width:0%" data-target="${yesPct}"></div>
                    </div>
                    <span class="result-bar-pct">${yesPct}% <small style="color:#94a3b8;font-weight:400">(${yes} parents approved)</small></span>
                </div>
                <div class="result-bar-row">
                    <span class="result-bar-label no">No</span>
                    <div class="result-bar-track">
                        <div class="result-bar-fill no" style="width:0%" data-target="${noPct}"></div>
                    </div>
                    <span class="result-bar-pct">${noPct}% <small style="color:#94a3b8;font-weight:400">(${no} parents not approved)</small></span>
                </div>
            </div>
        </div>`;

    // Show results panel below the form
    const resultsPanel = document.getElementById('surveyResultsPanel');
    resultsPanel.style.display = 'block';

    // Animate bars after a short delay
    setTimeout(() => {
        resultsPanel.querySelectorAll('.result-bar-fill[data-target]').forEach(bar => {
            bar.style.width = bar.getAttribute('data-target') + '%';
        });
    }, 100);

    // Smooth scroll to results
    resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== FEES SUBMENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function () {
    const feesBtn = document.querySelector('.nav-item.has-submenu[data-submenu="submenu-fees"]');
    const submenu = document.getElementById('submenu-fees');
    if (!feesBtn || !submenu) return;

    feesBtn.addEventListener('click', function (e) {
        // Toggle submenu open/close
        const isOpen = !submenu.classList.contains('collapsed');
        submenu.classList.toggle('collapsed', isOpen);
        feesBtn.classList.toggle('open', !isOpen);
        // Don't navigate to fees page on toggle — only navigate if submenu is opening
        // (optional: remove the line below if you want fees page to always open)
        if (isOpen) e.stopImmediatePropagation();
    });
});
