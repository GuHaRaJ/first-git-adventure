// Git Reference Guide JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Tab Navigation Functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Smooth scroll to top of content
            document.querySelector('.tab-content.active').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    // Copy command to clipboard functionality
    const commandItems = document.querySelectorAll('.command-item');
    
    commandItems.forEach(item => {
        item.addEventListener('click', function() {
            const code = this.querySelector('code');
            if (code) {
                // Create temporary textarea to copy text
                const tempTextarea = document.createElement('textarea');
                tempTextarea.value = code.textContent;
                document.body.appendChild(tempTextarea);
                tempTextarea.select();
                document.execCommand('copy');
                document.body.removeChild(tempTextarea);
                
                // Visual feedback
                this.style.background = 'rgba(76, 175, 80, 0.3)';
                setTimeout(() => {
                    this.style.background = 'rgba(0, 0, 0, 0.2)';
                }, 500);
                
                // Show tooltip
                showTooltip(this, 'Copied!');
            }
        });
    });
    
    // Cheat Sheet Download Functionality
    const cheatSheetBtn = document.getElementById('cheat-sheet-btn');
    
    cheatSheetBtn.addEventListener('click', function() {
        const cheatSheetContent = generateCheatSheet();
        downloadTextFile('git-cheat-sheet.txt', cheatSheetContent);
        
        // Button feedback
        this.textContent = '✅ Downloaded!';
        setTimeout(() => {
            this.textContent = '📋 Download Cheat Sheet';
        }, 2000);
    });
    
    // Generate cheat sheet content
    function generateCheatSheet() {
        return `
GIT COMMAND CHEAT SHEET
========================

SETUP & CONFIGURATION
---------------------
git init                                    # Initialize repository
git config --global user.name "Your Name"  # Set username
git config --global user.email "email"     # Set email

BASIC OPERATIONS
----------------
git status                                  # Check status
git add .                                   # Stage all files
git add filename                            # Stage specific file
git commit -m "message"                     # Commit changes
git log                                     # View history
git log --oneline                          # Compact history

REMOTE OPERATIONS
-----------------
git remote add origin <url>                # Add remote
git push -u origin main                    # First push
git push                                   # Push changes
git pull                                   # Pull changes
git clone <url>                            # Clone repository

BRANCHING
---------
git branch                                 # List branches
git branch <name>                          # Create branch
git checkout <branch>                      # Switch branch
git checkout -b <name>                     # Create and switch
git merge <branch>                         # Merge branch
git branch -d <name>                       # Delete branch

USEFUL COMMANDS
---------------
git diff                                   # Show changes
git reset HEAD <file>                      # Unstage file
git checkout -- <file>                    # Discard changes
git stash                                  # Temporarily save changes
git stash pop                              # Restore stashed changes

Generated from Git Reference Guide
        `;
    }
    
    // Download text file function
    function downloadTextFile(filename, content) {
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
        element.setAttribute('download', filename);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }
    
    // Tooltip function
    function showTooltip(element, message) {
        const tooltip = document.createElement('div');
        tooltip.textContent = message;
        tooltip.style.position = 'absolute';
        tooltip.style.background = 'rgba(0, 0, 0, 0.8)';
        tooltip.style.color = 'white';
        tooltip.style.padding = '5px 10px';
        tooltip.style.borderRadius = '5px';
        tooltip.style.fontSize = '12px';
        tooltip.style.zIndex = '1000';
        tooltip.style.pointerEvents = 'none';
        
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.left = rect.left + 'px';
        tooltip.style.top = (rect.top - 30) + 'px';
        
        setTimeout(() => {
            document.body.removeChild(tooltip);
        }, 1000);
    }
    
    // Search functionality for commands
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search commands...';
    searchInput.style.cssText = `
        width: 100%;
        max-width: 400px;
        padding: 10px;
        margin: 20px auto;
        display: block;
        border: none;
        border-radius: 25px;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        backdrop-filter: blur(10px);
    `;
    
    // Add search to commands tab
    const commandsTab = document.getElementById('commands');
    commandsTab.insertBefore(searchInput, commandsTab.querySelector('.commands-container'));
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const commandItems = document.querySelectorAll('.command-item');
        
        commandItems.forEach(item => {
            const code = item.querySelector('code').textContent.toLowerCase();
            const description = item.querySelector('span').textContent.toLowerCase();
            
            if (code.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
    
    // Progressive enhancement: Add copy icons
    const commandCodes = document.querySelectorAll('.command-item code');
    commandCodes.forEach(code => {
        const copyIcon = document.createElement('span');
        copyIcon.innerHTML = '📋';
        copyIcon.style.cssText = `
            margin-left: 10px;
            cursor: pointer;
            opacity: 0.6;
            font-size: 0.8rem;
        `;
        copyIcon.title = 'Click to copy command';
        code.appendChild(copyIcon);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.altKey) {
            switch(e.key) {
                case '1':
                    document.querySelector('[data-tab="basics"]').click();
                    break;
                case '2':
                    document.querySelector('[data-tab="commands"]').click();
                    break;
                case '3':
                    document.querySelector('[data-tab="workflow"]').click();
                    break;
                case '4':
                    document.querySelector('[data-tab="definitions"]').click();
                    break;
            }
        }
    });
    
    // Initialize with animation
    setTimeout(() => {
        document.querySelector('.container').style.opacity = '1';
        document.querySelector('.container').style.transform = 'translateY(0)';
    }, 100);
});

// Set initial styles for smooth loading
document.querySelector('.container').style.cssText = `
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.5s ease;
`;

    // Enhanced search with highlighting functionality
    function highlightSearchResults(searchTerm) {
        const commandItems = document.querySelectorAll('.command-item');
        
        commandItems.forEach(item => {
            const code = item.querySelector('code');
            const description = item.querySelector('span');
            
            // Remove previous highlights
            code.innerHTML = code.textContent;
            description.innerHTML = description.textContent;
            
            if (searchTerm && searchTerm.length > 0) {
                // Highlight matching text
                const regex = new RegExp(`(${searchTerm})`, 'gi');
                code.innerHTML = code.textContent.replace(regex, '<mark style="background: yellow; color: black;">$1</mark>');
                description.innerHTML = description.textContent.replace(regex, '<mark style="background: yellow; color: black;">$1</mark>');
            }
        });
    }
    
    // Update the existing search input event listener
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const commandItems = document.querySelectorAll('.command-item');
        
        commandItems.forEach(item => {
            const code = item.querySelector('code').textContent.toLowerCase();
            const description = item.querySelector('span').textContent.toLowerCase();
            
            if (code.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
        
        // Add highlighting
        highlightSearchResults(this.value);
    });