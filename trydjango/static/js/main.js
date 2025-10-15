// Interactive Terminal System
class InteractiveTerminal {
    constructor() {
        this.terminal = document.getElementById('terminal');
        this.commandInput = document.getElementById('commandInput');
        this.commandHistory = [];
        this.historyIndex = -1;
        this.currentPath = '~';
        
        this.commands = {
            'help': this.help.bind(this),
            '--help': this.help.bind(this),
            'whoami': this.whoami.bind(this),
            'skills': this.skills.bind(this),
            'projects': this.projects.bind(this),
            'experience': this.experience.bind(this),
            'education': this.education.bind(this),
            'contact': this.contact.bind(this),
            'python': this.python.bind(this),
            'ls': this.ls.bind(this),
            'pwd': this.pwd.bind(this),
            'cat': this.cat.bind(this),
            'clear': this.clear.bind(this),
            'history': this.history.bind(this),
            'echo': this.echo.bind(this),
            'date': this.date.bind(this),
            'uname': this.uname.bind(this),
            'uptime': this.uptime.bind(this),
            'ps': this.ps.bind(this),
            'ping': this.ping.bind(this),
            'curl': this.curl.bind(this),
            'git': this.git.bind(this),
            'npm': this.npm.bind(this),
            'pip': this.pip.bind(this),
            'docker': this.docker.bind(this),
            'neofetch': this.neofetch.bind(this)
        };
        
        this.setupEventListeners();
        this.focusInput();
    }
    
    setupEventListeners() {
        this.commandInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.executeCommand(this.commandInput.value.trim());
                this.commandInput.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory('up');
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory('down');
            } else if (e.key === 'Tab') {
                e.preventDefault();
                this.autocomplete();
            }
        });
        
        // Keep terminal focused
        this.terminal.addEventListener('click', () => this.focusInput());
        document.addEventListener('click', (e) => {
            if (this.terminal.contains(e.target)) {
                this.focusInput();
            }
        });
        
        // Initial welcome message
        setTimeout(() => {
            this.addLine('success', 'Welcome to nyxcipher terminal! Type "help" to get started.');
            this.addLine('', '');
        }, 500);
    }
    
    focusInput() {
        setTimeout(() => this.commandInput.focus(), 0);
    }
    
    executeCommand(input) {
        if (!input) return;
        
        this.commandHistory.unshift(input);
        this.historyIndex = -1;
        
        // Add command to terminal
        this.addLine('command-history', `nyxcipher@python-backend:${this.currentPath}$ ${input}`);
        
        const [command, ...args] = input.split(' ');
        
        if (this.commands[command]) {
            this.commands[command](args);
        } else {
            this.addLine('error', `Command not found: ${command}. Type 'help' for available commands.`);
        }
        
        this.scrollToBottom();
        this.createNewPrompt();
    }
    
    addLine(className, content) {
        const line = document.createElement('div');
        line.className = `terminal-line output ${className}`;
        line.textContent = content;
        this.terminal.insertBefore(line, this.terminal.lastElementChild);
    }
    
    createNewPrompt() {
        // Remove the existing input line
        const lastLine = this.terminal.lastElementChild;
        if (lastLine && lastLine.querySelector('.command-input')) {
            lastLine.remove();
        }
        
        const promptLine = document.createElement('div');
        promptLine.className = 'terminal-line';
        promptLine.innerHTML = `
            <span class="prompt">nyxcipher@python-backend:${this.currentPath}$</span>
            <input type="text" class="command-input" autocomplete="off">
            <span class="cursor">█</span>
        `;
        
        this.terminal.appendChild(promptLine);
        this.commandInput = promptLine.querySelector('.command-input');
        
        // Re-attach event listeners
        this.commandInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.executeCommand(this.commandInput.value.trim());
                this.commandInput.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory('up');
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory('down');
            } else if (e.key === 'Tab') {
                e.preventDefault();
                this.autocomplete();
            }
        });
        
        this.focusInput();
    }
    
    scrollToBottom() {
        this.terminal.scrollTop = this.terminal.scrollHeight;
    }
    
    navigateHistory(direction) {
        if (direction === 'up' && this.historyIndex < this.commandHistory.length - 1) {
            this.historyIndex++;
            this.commandInput.value = this.commandHistory[this.historyIndex];
        } else if (direction === 'down' && this.historyIndex > -1) {
            this.historyIndex--;
            this.commandInput.value = this.historyIndex >= 0 ? this.commandHistory[this.historyIndex] : '';
        }
    }
    
    autocomplete() {
        const input = this.commandInput.value;
        const matches = Object.keys(this.commands).filter(cmd => cmd.startsWith(input));
        
        if (matches.length === 1) {
            this.commandInput.value = matches[0];
        } else if (matches.length > 1) {
            this.addLine('', matches.join('  '));
            this.scrollToBottom();
            this.createNewPrompt();
            this.commandInput.value = input;
        }
    }
    
    // Command implementations
    help() {
        const helpText = `Available commands:

Personal Info:
  whoami        - Display user information
  skills        - List technical skills
  projects      - Show recent projects
  experience    - Display work experience
  education     - Show education background
  contact       - Get contact information

System Commands:
  ls           - List directory contents
  pwd          - Print working directory
  cat <file>   - Display file contents
  clear        - Clear terminal screen
  history      - Show command history
  echo <text>  - Display text
  date         - Show current date and time
  uname        - System information
  uptime       - System uptime
  ps           - Show running processes

Development Tools:
  python       - Python information
  git          - Git status and info
  pip          - Python package manager info
  docker       - Docker information
  npm          - Node package manager
  ping <host>  - Network connectivity test
  curl <url>   - Make HTTP requests
  neofetch     - System information display

Type any command followed by --help for detailed usage.
Use Tab for autocompletion, Up/Down arrows for history.`;
        
        this.addLine('', helpText);
    }
    
    whoami() {
        this.addLine('success', 'Senior Python Backend Engineer');
        this.addLine('', 'Specializing in AI systems and scalable architecture');
        this.addLine('', 'Building intelligent applications that solve real-world problems');
        this.addLine('', '');
        this.addLine('warning', '🐍 Python enthusiast since 2018');
        this.addLine('warning', '🤖 AI/ML infrastructure architect');
        this.addLine('warning', '☁️  Cloud-native development expert');
    }
    
    skills(args) {
        if (args.includes('--list') || args.length === 0) {
            this.addLine('success', '=== Technical Skills ===');
            this.addLine('', '');
            this.addLine('', '🐍 Python Ecosystem:');
            this.addLine('', '   • Django, FastAPI, Flask');
            this.addLine('', '   • Celery, asyncio, multiprocessing');
            this.addLine('', '   • SQLAlchemy, Pydantic, Pytest');
            this.addLine('', '');
            this.addLine('', '🤖 AI/ML Frameworks:');
            this.addLine('', '   • TensorFlow, PyTorch, scikit-learn');
            this.addLine('', '   • Transformers, OpenCV, NumPy/Pandas');
            this.addLine('', '   • MLflow, Weights & Biases, Kubeflow');
            this.addLine('', '');
            this.addLine('', '💾 Databases & Storage:');
            this.addLine('', '   • PostgreSQL, MongoDB, Redis');
            this.addLine('', '   • Elasticsearch, ClickHouse, S3');
            this.addLine('', '');
            this.addLine('', '☁️  Infrastructure & DevOps:');
            this.addLine('', '   • AWS (EC2, Lambda, ECS, RDS)');
            this.addLine('', '   • Docker, Kubernetes, Terraform');
            this.addLine('', '   • CI/CD (Jenkins, GitHub Actions)');
        }
    }
    
    projects() {
        this.addLine('success', '=== Recent Projects ===');
        this.addLine('', '');
        this.addLine('warning', '[1] AI Model Serving Platform');
        this.addLine('', '    High-performance FastAPI backend serving ML models');
        this.addLine('', '    Tech: Python, FastAPI, Redis, PostgreSQL, Docker');
        this.addLine('', '');
        this.addLine('warning', '[2] Real-time Analytics Engine');
        this.addLine('', '    Distributed system handling millions of events/second');
        this.addLine('', '    Tech: Python, Kafka, Celery, MongoDB, Kubernetes');
        this.addLine('', '');
        this.addLine('warning', '[3] Neural Network Training Infrastructure');
        this.addLine('', '    MLOps platform with automated hyperparameter tuning');
        this.addLine('', '    Tech: Python, PyTorch, MLflow, AWS, Terraform');
        this.addLine('', '');
        this.addLine('', 'Type "cat project<number>.md" for detailed information');
    }
    
    experience() {
        this.addLine('success', '=== Work Experience ===');
        this.addLine('', '');
        this.addLine('warning', 'Senior Python Backend Engineer (2022-Present)');
        this.addLine('', '• Lead AI infrastructure team of 5 engineers');
        this.addLine('', '• Built ML model serving platform handling 10M+ requests/day');
        this.addLine('', '• Reduced model inference latency by 60% through optimization');
        this.addLine('', '');
        this.addLine('warning', 'Backend Engineer (2020-2022)');
        this.addLine('', '• Developed microservices architecture for fintech platform');
        this.addLine('', '• Implemented real-time data processing pipelines');
        this.addLine('', '• Achieved 99.9% uptime across all services');
        this.addLine('', '');
        this.addLine('warning', 'Junior Python Developer (2018-2020)');
        this.addLine('', '• Built REST APIs using Django and Flask');
        this.addLine('', '• Optimized database queries reducing response time by 40%');
        this.addLine('', '• Implemented automated testing and CI/CD pipelines');
    }
    
    education() {
        this.addLine('success', '=== Education & Certifications ===');
        this.addLine('', '');
        this.addLine('warning', 'M.S. Computer Science (2018)');
        this.addLine('', '• Specialization: Machine Learning & Distributed Systems');
        this.addLine('', '• Thesis: "Scalable Deep Learning Model Deployment"');
        this.addLine('', '');
        this.addLine('warning', 'B.S. Software Engineering (2016)');
        this.addLine('', '• Minor: Mathematics');
        this.addLine('', '• Magna Cum Laude, GPA: 3.8/4.0');
        this.addLine('', '');
        this.addLine('warning', 'Certifications:');
        this.addLine('', '• AWS Certified Solutions Architect');
        this.addLine('', '• TensorFlow Developer Certificate');
        this.addLine('', '• Kubernetes Administrator (CKA)');
    }
    
    python(args) {
        if (args.includes('--version')) {
            this.addLine('success', 'Python 3.11.5 (main, Aug 24 2023, 15:18:16)');
            this.addLine('', '[GCC 11.4.0] on linux');
        } else {
            this.addLine('', '🐍 Python Development Environment:');
            this.addLine('success', '   Version: Python 3.11.5');
            this.addLine('', '   Virtual Env: Activated');
            this.addLine('', '   Package Manager: pip 23.2.1');
            this.addLine('', '   Favorite Framework: FastAPI');
            this.addLine('', '   Testing: pytest + coverage');
            this.addLine('', '   Code Quality: black, flake8, mypy');
        }
    }
    
    contact() {
        this.addLine('success', '=== Contact Information ===');
        this.addLine('', '');
        this.addLine('warning', '📧 Email: nyxcipher@pythonbackend.dev');
        this.addLine('warning', '💼 LinkedIn: linkedin.com/in/nyxcipher');
        this.addLine('warning', '🐙 GitHub: github.com/nyxcipher');
        this.addLine('warning', '🐦 Twitter: @nyxcipher_py');
        this.addLine('', '');
        this.addLine('', '💡 Currently available for:');
        this.addLine('', '   • Python backend development projects');
        this.addLine('', '   • AI/ML infrastructure consulting');
        this.addLine('', '   • System architecture reviews');
        this.addLine('', '   • Technical mentoring');
    }
    
    ls() {
        this.addLine('', 'project1.md  project2.md  project3.md  resume.pdf');
        this.addLine('', 'skills.json  experience.txt  certificates/  blog/');
    }
    
    pwd() {
        this.addLine('', `/home/nyxcipher${this.currentPath}`);
    }
    
    cat(args) {
        if (!args.length) {
            this.addLine('error', 'cat: missing file operand');
            return;
        }
        
        const file = args[0];
        const files = {
            'project1.md': `# AI Model Serving Platform

A high-performance Python backend for serving machine learning models at scale.

## Features
- FastAPI framework for high-performance APIs
- Redis caching for model predictions
- PostgreSQL for metadata and logging
- Docker containerization
- Kubernetes orchestration
- Automatic model versioning

## Performance
- 1000+ requests/second per instance
- <50ms average response time
- 99.9% uptime SLA`,
            
            'project2.md': `# Real-time Analytics Engine

Distributed data processing pipeline handling millions of events per second.

## Architecture
- Python microservices with Kafka
- Celery for async task processing
- MongoDB for event storage
- Kubernetes orchestration
- Real-time dashboards

## Scale
- 10M+ events processed daily
- Sub-second processing latency
- Auto-scaling based on load`,
            
            'project3.md': `# Neural Network Training Infrastructure

MLOps platform for training and deploying deep learning models.

## Features
- Automated hyperparameter tuning
- Distributed training on GPU clusters
- Model versioning and deployment
- A/B testing for model performance
- Monitoring and alerting

## Tech Stack
- Python, PyTorch, MLflow
- AWS EC2, S3, Lambda
- Terraform for infrastructure`,
            
            'skills.json': `{
  "languages": ["Python", "SQL", "JavaScript", "Bash"],
  "frameworks": ["Django", "FastAPI", "Flask", "TensorFlow", "PyTorch"],
  "databases": ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
  "cloud": ["AWS", "Docker", "Kubernetes"],
  "tools": ["Git", "Jenkins", "Terraform", "pytest"]
}`,
            
            'resume.pdf': 'This is a binary file. Use a PDF viewer to open.',
            
            'experience.txt': `Senior Python Backend Engineer (2022-Present)
- Lead AI infrastructure team
- Built ML serving platform
- 60% latency improvement

Backend Engineer (2020-2022)  
- Microservices architecture
- Real-time data pipelines
- 99.9% uptime achieved

Junior Python Developer (2018-2020)
- REST API development
- Database optimization
- CI/CD implementation`
        };
        
        if (files[file]) {
            this.addLine('', files[file]);
        } else {
            this.addLine('error', `cat: ${file}: No such file or directory`);
        }
    }
    
    clear() {
        // Keep only the current input line
        const currentInput = this.terminal.lastElementChild;
        this.terminal.innerHTML = '';
        this.terminal.appendChild(currentInput);
        this.scrollToBottom();
    }
    
    history() {
        this.addLine('', '=== Command History ===');
        this.commandHistory.slice().reverse().forEach((cmd, index) => {
            this.addLine('', `${index + 1}: ${cmd}`);
        });
    }
    
    echo(args) {
        this.addLine('', args.join(' '));
    }
    
    date() {
        this.addLine('', new Date().toString());
    }
    
    uname() {
        this.addLine('', 'Linux nyxcipher-backend 5.15.0 #1 SMP Python x86_64 GNU/Linux');
    }
    
    uptime() {
        this.addLine('', 'System uptime: 42 days, 13:37, load average: 0.15, 0.10, 0.08');
    }
    
    ps() {
        this.addLine('', 'PID    COMMAND');
        this.addLine('', '1337   python main.py');
        this.addLine('', '1338   redis-server');
        this.addLine('', '1339   postgres');
        this.addLine('', '1340   nginx');
    }
    
    neofetch() {
        const asciiArt = `        .-/+oossssoo+/-.
    \`:+ssssssssssssssssss+:\`
  -+ssssssssssssssssssyyssss+-
.osssssssssssssssssssdMMMNysssso.
ossssssssssssssssssyhhdMMMMNysssso
ssssssssssssssssssyhhdMMMMNysssssss
ssssssssssssssssssyhhdMMMMNysssssss

nyxcipher@python-backend
OS: Ubuntu 22.04 LTS
Kernel: 5.15.0-python
Shell: bash 5.1.16
CPU: Intel i9-12900K (24) @ 3.20GHz
Memory: 32GB DDR4
Python: 3.11.5
Favorite Editor: VS Code
Current Project: AI Model Serving Platform`;
        
        this.addLine('success', asciiArt);
    }
    
    git(args) {
        if (args.includes('status')) {
            this.addLine('', 'On branch main');
            this.addLine('', 'Your branch is up to date with \'origin/main\'.');
            this.addLine('success', 'nothing to commit, working tree clean');
        } else if (args.includes('log')) {
            this.addLine('', 'commit a1b2c3d (HEAD -> main, origin/main)');
            this.addLine('', 'Author: nyxcipher <nyxcipher@pythonbackend.dev>');
            this.addLine('', 'Date: Mon Oct 21 14:30:00 2024 +0000');
            this.addLine('', '');
            this.addLine('', '    feat: implement interactive terminal system');
        } else {
            this.addLine('', 'git version 2.34.1');
            this.addLine('', 'Usage: git status | git log | git branch');
        }
    }
    
    pip(args) {
        if (args.includes('list')) {
            this.addLine('', 'Package         Version');
            this.addLine('', '-----------------------');
            this.addLine('', 'fastapi         0.104.1');
            this.addLine('', 'tensorflow      2.13.0');
            this.addLine('', 'torch           2.0.1');
            this.addLine('', 'django          4.2.7');
            this.addLine('', 'celery          5.3.4');
            this.addLine('', 'redis           5.0.1');
            this.addLine('', 'pytest          7.4.3');
        } else {
            this.addLine('', 'pip 23.2.1 from /usr/local/lib/python3.11/site-packages/pip (python 3.11)');
        }
    }
    
    docker(args) {
        this.addLine('', 'Docker version 24.0.6, build ed223bc');
        this.addLine('', '');
        this.addLine('', 'Running containers:');
        this.addLine('success', '  • ml-api-server (python:3.11-slim)');
        this.addLine('success', '  • redis-cache (redis:7-alpine)');
        this.addLine('success', '  • postgres-db (postgres:15)');
    }
    
    ping(args) {
        if (!args.length) {
            this.addLine('error', 'ping: usage error: destination required');
            return;
        }
        this.addLine('', `PING ${args[0]} (8.8.8.8): 56 data bytes`);
        this.addLine('success', `64 bytes from ${args[0]}: icmp_seq=1 ttl=64 time=12.3 ms`);
    }
    
    curl(args) {
        if (!args.length) {
            this.addLine('error', 'curl: no URL specified!');
            return;
        }
        this.addLine('', `Fetching ${args[0]}...`);
        this.addLine('success', '200 OK - Response received successfully');
    }
    
    npm() {
        this.addLine('', '9.8.1');
        this.addLine('warning', 'Note: Python developer primarily uses pip, not npm');
    }
}

// Terminal control functions
function closeTerminal() {
    document.querySelector('.terminal-section').style.display = 'none';
}

function minimizeTerminal() {
    const content = document.querySelector('.terminal-content');
    content.style.display = content.style.display === 'none' ? 'block' : 'none';
}

function maximizeTerminal() {
    const terminal = document.querySelector('.terminal-section');
    terminal.style.position = terminal.style.position === 'fixed' ? 'relative' : 'fixed';
    terminal.style.top = terminal.style.position === 'fixed' ? '0' : 'auto';
    terminal.style.left = terminal.style.position === 'fixed' ? '0' : 'auto';
    terminal.style.width = terminal.style.position === 'fixed' ? '100vw' : 'auto';
    terminal.style.height = terminal.style.position === 'fixed' ? '100vh' : 'auto';
    terminal.style.zIndex = terminal.style.position === 'fixed' ? '9999' : 'auto';
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize terminal
    const terminal = new InteractiveTerminal();
    
    // Photo upload functionality
    document.getElementById('photoUpload').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profilePic').src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
});

// Typing animation
const typingElement = document.querySelector('.typing-text');
const texts = [
    'Scaling AI systems.',
    'Building robust Python APIs.',
    'Architecting ML pipelines.',
    'Optimizing backend performance.'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }

    const speed = isDeleting ? 50 : 100;
    setTimeout(typeText, speed);
}

// Start typing animation
setTimeout(typeText, 1000);

// Smooth project card loading
setTimeout(() => {
    const loadingEl = document.querySelector('.loading');
    if (loadingEl) {
        loadingEl.style.display = 'none';
        document.querySelectorAll('.project-card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
}, 2000);


// Navigation highlighting
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');

        // Only block default if it's an anchor link (starts with "#")
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelectorAll('.nav a').forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Smooth scroll to section
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
