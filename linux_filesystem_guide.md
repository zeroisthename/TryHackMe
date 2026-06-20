# 📂 Navigating the Linux Filesystem: A Field Guide to "/"

Welcome to the root of everything! In Linux, everything starts at `/`. Understanding this structure is like knowing the layout of a massive, secure building.

---

## 🗺️ The Map: Directory Layout

| Directory | Analogy | Purpose |
| :--- | :--- | :--- |
| `/bin` | The Toolbox | Essential command-line binaries (e.g., `ls`, `cat`, `cp`). |
| `/sbin` | The Admin Toolbox | System administration binaries (e.g., `iptables`, `fdisk`). |
| `/etc` | The Filing Cabinet | System-wide configuration files (The "brain" of settings). |
| `/home` | Personal Lockers | User home directories (Where your files live). |
| `/root` | The VIP Suite | The home directory for the root (superuser) user. |
| `/var` | The Journal | Variable data: logs, spools, caches (changes often). |
| `/tmp` | The Scrapbook | Temporary files (Cleared on reboot). |
| `/dev` | The Hardware Closet | Device files (representing hardware like hard drives/USB). |
| `/proc` | The Sensor Array | A "virtual" directory representing running processes/system info. |
| `/usr` | The Warehouse | User applications, libraries, documentation. |

---

## 🧠 How to Remember Them (The "System Logic")

Don't memorize—understand the purpose:
1. **Executable?** If it's a tool, it's in `/bin` or `/usr/bin`. If it's an admin tool, it's in `/sbin`.
2. **Config?** It's in `/etc`. (Think "Et Cetera" of configuration).
3. **Changing Data?** It's in `/var`. (Think "Variable").
4. **My Stuff?** It's in `/home`.

---

## ⚠️ The Danger Zones: Vulnerable & Sensitive

If you are auditing a system, these are the directories you need to watch.

### 1. `/etc` (The #1 Target)
*   **Why:** Contains configuration files that control the system.
*   **Vulnerabilities:** 
    *   `/etc/shadow`: Stores password hashes. If a user can read this, they can crack passwords.
    *   `/etc/passwd`: Stores user account information (often world-readable, but useful for enumeration).
    *   `/etc/sudoers`: Determines who can run commands as root.

### 2. `/var` (The Leak Zone)
*   **Why:** Contains logs.
*   **Vulnerabilities:**
    *   `/var/log`: Logs can contain sensitive information, cleartext credentials, or reveal how the system was attacked.
    *   `/var/www`: If running a web server, this contains the website files. Misconfigurations here are common entry points.

### 3. `/tmp` (The Playground)
*   **Why:** World-writable by default.
*   **Vulnerabilities:** 
    *   Attackers often use this directory to drop malicious scripts or tools because it's the only place they have guaranteed write access.

---

## 🕵️‍♂️ Offensive Enumeration Checklist (Pentester)

When you "break in," you immediately check these to escalate privileges or exfiltrate data:

1. **`ls -la /etc`**: Enumerate cron jobs (`/etc/cron.*`), configuration files, and check permissions on `/etc/shadow` and `/etc/sudoers`.
2. **`ls -la /home/`**: Enumerate users and look for hidden files (`.ssh/`, `.bash_history`) in their home directories.
3. **`find / -perm -4000 2>/dev/null`**: Look for **SUID binaries**. These run with the permissions of the file owner (often root). These are the "Holy Grail" of privilege escalation.
4. **`cat /proc/version` or `cat /etc/issue`**: Enumerate OS version and kernel information to find relevant exploits.

---

## 🛡️ Defensive Monitoring Checklist (SOC/Blue Team)

When you are protecting the system, you use the filesystem to find signs of intrusion:

1. **`tail -f /var/log/auth.log`**: (Or `secure`) Monitor for failed SSH login attempts or unusual `sudo` usage.
2. **`ls -ltR /etc/`**: Periodically audit configuration files to detect unauthorized changes.
3. **`ls -lt /var/log`**: Look for recently modified logs, which might indicate an attacker trying to cover their tracks.
4. **`find / -mtime -1`**: Find files modified in the last 24 hours. Look for unexpected new files in `/bin`, `/sbin`, or user home directories.
5. **`ps aux`**: Monitor running processes. Compare them against the baseline to find hidden or malicious background services.

---

## 🛡️ Quick Security Advice
*   **Principle of Least Privilege:** Never give a user write access to `/etc` or `/bin`.
*   **Monitor `/tmp`**: Set the `sticky bit` on directories to prevent users from deleting each other's files.
*   **Protect `/etc/shadow`**: Ensure this file is only readable by `root` (Permissions should be `640` or `400`).

**Knowledge is your best defense. Explore, but explore carefully! 🛡️**
