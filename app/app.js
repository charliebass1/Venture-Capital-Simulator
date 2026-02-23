// State
let currentModule = null;
let currentItemIndex = -1;
let responses = {};
let completedItems = new Set();

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    buildNavigation();
    updateProgressBadges();
    
    // Set up nav header toggles
    document.querySelectorAll('.nav-header').forEach(header => {
        header.addEventListener('click', () => {
            const module = header.dataset.module;
            const list = document.getElementById(`${module}-nav`);
            list.classList.toggle('expanded');
        });
    });
});

// Build navigation from curriculum data
function buildNavigation() {
    for (const [moduleId, module] of Object.entries(CURRICULUM)) {
        const navList = document.getElementById(`${moduleId}-nav`);
        
        module.items.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'nav-item';
            if (completedItems.has(item.id)) {
                li.classList.add('completed');
            }
            li.textContent = item.title;
            li.dataset.module = moduleId;
            li.dataset.index = index;
            li.onclick = () => loadExercise(moduleId, index);
            navList.appendChild(li);
        });
    }
}

// Update progress badges
function updateProgressBadges() {
    for (const [moduleId, module] of Object.entries(CURRICULUM)) {
        const completed = module.items.filter(item => completedItems.has(item.id)).length;
        const total = module.items.length;
        document.getElementById(`${moduleId}-progress`).textContent = `${completed}/${total}`;
    }
}

// Start a module
function startModule(moduleId) {
    const navList = document.getElementById(`${moduleId}-nav`);
    navList.classList.add('expanded');
    loadExercise(moduleId, 0);
}

// Load an exercise
async function loadExercise(moduleId, index) {
    currentModule = moduleId;
    currentItemIndex = index;
    
    const module = CURRICULUM[moduleId];
    const item = module.items[index];
    
    // Update nav highlighting
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-module="${moduleId}"][data-index="${index}"]`);
    if (navItem) navItem.classList.add('active');
    
    // Show exercise screen
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('exercise-screen').style.display = 'flex';
    
    // Update breadcrumb
    document.getElementById('breadcrumb').innerHTML = `
        ${module.icon} ${module.title} / <span>${item.title}</span>
    `;
    
    // Update nav buttons
    document.getElementById('prev-btn').disabled = index === 0;
    document.getElementById('next-btn').disabled = index === module.items.length - 1;
    
    // Load content
    try {
        const response = await fetch(item.file);
        let markdown = await response.text();
        const html = renderMarkdown(markdown, item.id);
        document.getElementById('exercise-content').innerHTML = html;
        
        // Restore saved responses
        restoreResponses(item.id);
        
        // Update completion checkbox
        document.getElementById('mark-complete').checked = completedItems.has(item.id);
        
        // Scroll to top
        document.getElementById('exercise-content').scrollTop = 0;
    } catch (error) {
        document.getElementById('exercise-content').innerHTML = `
            <div class="info-box warning">
                <p>Could not load exercise: ${error.message}</p>
                <p>Make sure you're running a local server.</p>
            </div>
        `;
    }
}

// Render markdown to HTML with response inputs
function renderMarkdown(markdown, itemId) {
    // Basic markdown parsing
    let html = markdown;
    
    // Handle details/summary (ground truth reveals)
    html = html.replace(/<details>\s*<summary>(.*?)<\/summary>([\s\S]*?)<\/details>/gi, (match, summary, content) => {
        const revealId = `reveal-${Math.random().toString(36).substr(2, 9)}`;
        return `
            <div class="reveal-section">
                <button class="reveal-button" onclick="toggleReveal('${revealId}')">${summary}</button>
                <div class="reveal-content" id="${revealId}">${renderMarkdownContent(content)}</div>
            </div>
        `;
    });
    
    // Handle response prompts > [Your answer]
    let responseCount = 0;
    html = html.replace(/>\s*\[Your (answer|reflection|thoughts|rationale|approach|summary|subject line|message|opening|feedback|body)\](?:\s*\n)?/gi, (match, type) => {
        const responseId = `${itemId}-response-${responseCount++}`;
        return `
            <div class="response-area">
                <label class="response-label">Your ${type}:</label>
                <textarea 
                    class="response-input" 
                    id="${responseId}"
                    placeholder="Type your response here..."
                    onchange="saveResponse('${responseId}', this.value)"
                    oninput="autoSave('${responseId}', this.value)"
                ></textarea>
            </div>
        `;
    });
    
    // Handle numbered response prompts > 1. 
    html = html.replace(/>\s*(\d+)\.\s*\n/gi, (match, num) => {
        const responseId = `${itemId}-list-${responseCount++}`;
        return `
            <div class="response-area">
                <label class="response-label">Point ${num}:</label>
                <textarea 
                    class="response-input" 
                    id="${responseId}"
                    placeholder="Type your response here..."
                    style="min-height: 60px;"
                    onchange="saveResponse('${responseId}', this.value)"
                    oninput="autoSave('${responseId}', this.value)"
                ></textarea>
            </div>
        `;
    });
    
    // Handle checkbox choices [ ] Option
    html = html.replace(/\[\s*\]\s*([^\n]+)/g, (match, option) => {
        const choiceId = `${itemId}-choice-${responseCount++}`;
        return `
            <div class="choice-option">
                <input type="checkbox" id="${choiceId}" onchange="saveChoice('${choiceId}', this.checked)">
                <label for="${choiceId}">${option.trim()}</label>
            </div>
        `;
    });
    
    // Handle score inputs /5 or /10 or /25
    html = html.replace(/\|\s*\/(\d+)\s*\|/g, (match, max) => {
        const scoreId = `${itemId}-score-${responseCount++}`;
        return `| <div class="score-input"><input type="number" id="${scoreId}" min="0" max="${max}" placeholder="0" onchange="saveResponse('${scoreId}', this.value)"><span>/${max}</span></div> |`;
    });
    
    // Render the rest of the markdown
    html = renderMarkdownContent(html);
    
    return html;
}

// Basic markdown content rendering
function renderMarkdownContent(content) {
    let html = content;
    
    // Headers
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
    
    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    
    // Italic
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    
    // Horizontal rules
    html = html.replace(/^---+$/gm, '<hr>');
    
    // Tables
    html = html.replace(/^\|(.+)\|$/gm, (match, content) => {
        const cells = content.split('|').map(cell => cell.trim());
        const isHeader = cells.some(cell => /^[-:]+$/.test(cell));
        if (isHeader) return ''; // Skip separator row
        
        const cellTag = 'td';
        const cellsHtml = cells.map(cell => `<${cellTag}>${cell}</${cellTag}>`).join('');
        return `<tr>${cellsHtml}</tr>`;
    });
    
    // Wrap consecutive table rows
    html = html.replace(/(<tr>[\s\S]*?<\/tr>\n?)+/g, (match) => {
        // Check if first row should be header
        const rows = match.trim().split('\n').filter(r => r.trim());
        if (rows.length > 0) {
            rows[0] = rows[0].replace(/<td>/g, '<th>').replace(/<\/td>/g, '</th>');
        }
        return `<table>${rows.join('\n')}</table>`;
    });
    
    // Lists - basic handling
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
    
    // Numbered lists
    html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
    
    // Paragraphs - wrap loose text
    html = html.split('\n\n').map(block => {
        block = block.trim();
        if (!block) return '';
        if (block.startsWith('<')) return block;
        return `<p>${block}</p>`;
    }).join('\n');
    
    return html;
}

// Toggle reveal sections
function toggleReveal(id) {
    const content = document.getElementById(id);
    const button = content.previousElementSibling;
    content.classList.toggle('visible');
    button.classList.toggle('expanded');
}

// Save response
let saveTimeout;
function autoSave(id, value) {
    clearTimeout(saveTimeout);
    document.getElementById('save-status').textContent = 'Saving...';
    saveTimeout = setTimeout(() => {
        saveResponse(id, value);
    }, 500);
}

function saveResponse(id, value) {
    responses[id] = value;
    localStorage.setItem('vc-training-responses', JSON.stringify(responses));
    document.getElementById('save-status').textContent = 'All changes saved';
}

function saveChoice(id, checked) {
    responses[id] = checked;
    localStorage.setItem('vc-training-responses', JSON.stringify(responses));
}

// Restore responses for an item
function restoreResponses(itemId) {
    // Find all inputs that belong to this item
    document.querySelectorAll(`[id^="${itemId}-"]`).forEach(input => {
        const value = responses[input.id];
        if (value !== undefined) {
            if (input.type === 'checkbox') {
                input.checked = value;
            } else {
                input.value = value;
            }
        }
    });
}

// Toggle completion
function toggleComplete() {
    const checkbox = document.getElementById('mark-complete');
    const module = CURRICULUM[currentModule];
    const item = module.items[currentItemIndex];
    
    if (checkbox.checked) {
        completedItems.add(item.id);
    } else {
        completedItems.delete(item.id);
    }
    
    // Update nav item
    const navItem = document.querySelector(`.nav-item[data-module="${currentModule}"][data-index="${currentItemIndex}"]`);
    if (navItem) {
        navItem.classList.toggle('completed', checkbox.checked);
    }
    
    updateProgressBadges();
    saveProgress();
}

// Navigation
function navigatePrev() {
    if (currentItemIndex > 0) {
        loadExercise(currentModule, currentItemIndex - 1);
    }
}

function navigateNext() {
    const module = CURRICULUM[currentModule];
    if (currentItemIndex < module.items.length - 1) {
        loadExercise(currentModule, currentItemIndex + 1);
    }
}

// Progress persistence
function loadProgress() {
    try {
        const savedResponses = localStorage.getItem('vc-training-responses');
        if (savedResponses) {
            responses = JSON.parse(savedResponses);
        }
        
        const savedCompleted = localStorage.getItem('vc-training-completed');
        if (savedCompleted) {
            completedItems = new Set(JSON.parse(savedCompleted));
        }
    } catch (e) {
        console.error('Failed to load progress:', e);
    }
}

function saveProgress() {
    localStorage.setItem('vc-training-completed', JSON.stringify([...completedItems]));
}

// Export progress
function exportProgress() {
    const data = {
        responses: responses,
        completed: [...completedItems],
        exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vc-training-progress-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Reset progress
function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem('vc-training-responses');
        localStorage.removeItem('vc-training-completed');
        responses = {};
        completedItems = new Set();
        location.reload();
    }
}
