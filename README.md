# TryHackMe Project Repository

Welcome to my personal cybersecurity and development repository. This workspace contains various security tools, guides, and projects aimed at improving my defensive and offensive security skills.

## 📂 Project Contents

### 1. 🛡️ Security Guides
Comprehensive markdown guides for common cybersecurity tools and concepts:
*   **[John the Ripper Guide](john_the_ripper_guide.md):** End-to-end guide on using John the Ripper for password cracking, including hash extraction techniques.
*   **[Hashcat Guide](hashcat_guide.md):** Beginner's guide to utilizing GPU power for high-speed password cracking.
*   **[Linux Filesystem Guide](linux_filesystem_guide.md):** A field guide to navigating the Linux root (`/`) directory, focusing on security audits and pentesting.

### 2. 💻 Terminal CV
*   **[Terminal-Style CV](cv_terminal/index.html):** An interactive, terminal-based personal resume. It simulates a Linux shell environment where users can query professional information via terminal commands.

### 3. 🎲 Tools
*   **[Dice Roller](dice/roll.py):** A simple Python script to simulate a 6-sided die roll.

### 4. 📝 Vulnerability Assessment
*   **[Scan Logs](vulnerability_logs/scan_log.md):** Logs and documentation of vulnerability assessment activities conducted on internal targets.

---

## 🚀 How to Use

### Running the Terminal CV
The terminal CV is built with HTML, Tailwind CSS, and vanilla JavaScript. 
1. Host it locally using Python:
   ```bash
   python3 -m http.server 8000 --directory ./cv_terminal
   ```
2. Open `http://localhost:8000` in your web browser.

---

## ⚠️ Ethical Disclaimer
This repository is for educational and authorized testing purposes only. **Only use these tools and techniques on systems you own or have explicit written permission to test.** Unauthorized access is illegal. 🛡️
