# Workspace Project Instructions (Gemini.md)

Welcome to the Penetration Testing and CTF Lab workspace! This file outlines the conventions, workflows, tools, and organization standards for this repository.

## 1. Workspace Overview
This workspace is designed for conducting security assessments, performing TryHackMe CTF challenges, and documenting local labs.

Key directories:
- `Gitstuff/`: Contains active lab notes, Obsidian vaults, screenshots, and writeups.
- `work/`: Temporary or active working directory for exploits, hashes, and active target files.
- `Repos/`: Cloned security repositories and custom tooling.
- `SecLists/`: Reference wordlists for fuzzing and credential brute-forcing.

## 2. Standard Toolset
The following tools are installed and configured in this environment:
- **Reconnaissance & Port Scanning:** `nmap`
- **Directory & VHost Enumeration:** `gobuster`, `ffuf`
- **Active Directory / SMB Enumeration:** `enum4linux`
- **Brute Force & Password Cracking:** `hydra`, `john` (Jack the Ripper)
- **Privilege Escalation Assistance:** `linpeas.sh`

## 3. Workflows & Conventions
To maintain structure and efficiency during lab exercises, adhere to the following conventions:

### Reconnaissance & Enumeration
1. **Target Scanning:** Always initiate a targeted port scan and save the results for reference:
   ```bash
   nmap -sC -sV -oN work/nmap_initial.txt <TARGET_IP>
   ```
2. **Web Enumeration:** Run `gobuster` or `ffuf` against discovered web servers:
   ```bash
   gobuster dir -u http://<TARGET_IP> -w /home/zero/SecLists/Discovery/Web-Content/common.txt -o work/gobuster.txt
   ```

### Privilege Escalation & Exploit Development
- Run `linpeas.sh` to identify privilege escalation vectors.
- Place all temporary files, extracted hashes, or public exploits in the `work/` directory.
- Avoid modifying the core tool directories directly.

### Documenting Findings
- Keep detailed write-ups and notes inside the `Gitstuff/` directory using Markdown format.
- Screenshots can be stored inside `Pictures/Screenshots/` and referenced from notes.

## 4. Security & Commit Guidelines
- **Credentials & Keys:** Do not commit private keys (e.g., SSH keys like `kay_id_rsa` or `id_rsa`) or active/live target credentials to remote repositories.
- **Git Hygiene:** Only stage and commit documented write-ups, custom scripts, or lab notes. Avoid committing system caches, package managers, dotfiles, or full temporary directories unless explicitly requested.
