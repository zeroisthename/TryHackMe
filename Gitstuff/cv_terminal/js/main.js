/**
 * Cyber-Shell Terminal Logic
 */

const RESUME_DATA = {
    whoami: `Yashwin Nivas Reddy Chada
Cybersecurity Master's Student & Cloud Specialist.
Expertise in vulnerability assessment, incident response, and secure DevOps practices.
--------------------------------------------------------------------------------`,
    
    about: `EDUCATION:
REVA University, Bangalore, India
Bachelor of Science (Hons), Cloud Computing & Big Data.
Currently pursuing a Master's in Cybersecurity.

BIO:
Cybersecurity master's student with a cloud computing and big data background.
Interested in vulnerability assessment, incident response, cloud security, and DevOps practices.
--------------------------------------------------------------------------------`,
    
    skills: `TECHNICAL ARSENAL:
[Languages]
- Python (3 years)
- C++ (1 year)
- Golang (6 months)

[Security]
- Penetration testing, Vulnerability assessment
- Threat analysis, Risk assessment
- GDPR, ISO 27001, Privacy & Digital Ethics
- Network Security, Incident Response
- Digital Forensics, Log analysis, Threat detection
- SIEM fundamentals

[Cloud & DevOps]
- AWS, Azure, Docker, Kubernetes
- Ansible, Terraform, Git, GitLab
- CI/CD pipeline automation
- Linux administration, OpenStack
- Disaster recovery
--------------------------------------------------------------------------------`,
    
    experience: `PROFESSIONAL EXPERIENCE:
Cloud Intern
- Created practical AWS and Azure lab manuals to support cloud learning and customer enablement.
- Supported customer deployments by helping build CI/CD pipeline automation.
- Audited lab guides for technical accuracy, consistency, and usability.
- Delivered online presentations on cloud infrastructure provisioning for customers.
--------------------------------------------------------------------------------`,
    
    projects: `SECURITY PROJECTS:
1. Semi-Paralyzed Patient Monitoring Device Using IoT
   - Developed an IoT monitoring device using gyro sensors, Arduino Uno, and Wi-Fi to detect subtle body movements.
   - Mapped movement signals to patient needs and sent alerts to caregiver.

2. Automating DevOps Using GitLab
   - Built an automated GitLab CI/CD pipeline with YAML and AWS EC2 to deploy a live web server.
   - Connected GitHub code updates with GitLab deployment flow to simplify releases.
--------------------------------------------------------------------------------`,
    
    certs: `CERTIFICATIONS:
- TryHackMe: Cybersecurity Operations and Incident Response (2025)
- TryHackMe: Ethical Hacking and Penetration Testing (2025)
- Microsoft: Azure Fundamentals (AZ-900) (2023)
- Microsoft: Introduction to Programming Using Python (2022)
- KodeKloud: Kubernetes - Beginners (2022)
- KodeKloud: Git (2022)
--------------------------------------------------------------------------------`,
    
    contact: `CONTACT INFORMATION:
Email: Yashwinreddy15@gmail.com
Phone: +91 9606883003
Location: Bangalore, India
--------------------------------------------------------------------------------`,
    
    help: `AVAILABLE COMMANDS:
  whoami     - Display professional summary
  about      - Display education and bio
  skills     - List technical skills
  experience - List professional experience
  projects   - List security projects
  certs      - List certifications
  contact    - Display contact information
  clear      - Clear the terminal screen
  sudo       - Try it if you dare...
  
Try typing one of the commands above or just type 'help'.`
};

const BOOT_SEQUENCE = [
    { text: "[  OK  ] Loading kernel... v5.15.0-generic", delay: 400 },
    { text: "[  OK  ] Initializing security modules...", delay: 600 },
    { text: "[  OK  ] Mounting /dev/sda1 (SecureRoot)", delay: 500 },
    { text: "[  OK  ] Starting SSH daemon...", delay: 700 },
    { text: "[  OK  ] Establishing encrypted tunnel...", delay: 600 },
    { text: "[  OK  ] Authentication successful. Access Granted.", delay: 800 },
    { text: "
Welcome to Yashwin's Secure Shell v2.0", delay: 1000 },
    { text: "Type 'help' to see available commands.", delay: 500 },
    { text: "
", delay: 200 }
];

async function typeText(element, text, speed = 20) {
    const div = document.createElement('div');
    element.appendChild(div);
    
    for (let i = 0; i < text.length; i++) {
        div.textContent += text.charAt(i);
        await new Promise(resolve => setTimeout(resolve, speed));
        // Auto-scroll to bottom
        window.scrollTo(0, document.body.scrollHeight);
    }
    return div;
}

async function runBootSequence() {
    const output = document.getElementById('output');
    for (const step of BOOT_SEQUENCE) {
        await typeText(output, step.text, 10);
    }
    document.getElementById('input-line').classList.remove('hidden');
    // The input line is hidden by default in my HTML, let me fix that or make it hidden.
    // Wait, I didn't make it hidden in HTML. Let's make it hidden first.
}

document.addEventListener('DOMContentLoaded', () => {
    const output = document.getElementById('output');
    const input = document.getElementById('command-input');
    const inputLine = document.getElementById('input-line');

    // Initialize boot sequence
    runBootSequence();

    input.addEventListener('keydown', async (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim().toLowerCase();
            const fullCommand = `yashwin@cyber-shell:~$ ${input.value}`;
            
            // Log the command
            const cmdLog = document.createElement('div');
            cmdLog.className = "text-green-200 font-bold";
            cmdLog.textContent = fullCommand;
            output.appendChild(cmdLog);
            
            input.value = '';

            if (command === 'clear') {
                output.innerHTML = '';
                return;
            }

            if (command === 'sudo') {
                const resp = await typeText(output, "Permission denied: You are not the root user.");
                return;
            }

            if (RESUME_DATA[command]) {
                await typeText(output, RESUME_DATA[command], 15);
            } else if (command !== '') {
                await typeText(output, `Command not found: ${command}. Type 'help' for a list of available commands.`);
            }
        });
    });
});
