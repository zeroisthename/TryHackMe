# ⚡ The Speed Demon: A Beginner’s Guide to Hashcat

Welcome, Digital Speed Racer! 🏎️💨 While John the Ripper is your "digital locksmith," **Hashcat** is your **"GPU-Powered Robot Army."**

If you have a hash that's slow to crack on your CPU, you send it to the Hashcat Robot Factory. Your Graphics Card (GPU) is the factory floor where thousands of tiny robots work in parallel to guess passwords at superhuman speeds!

---

## 🛠️ The "GPU Robot Army" Analogy
Imagine you're trying to find the combination to a vault.
- **John the Ripper (CPU)** is like one really smart person trying combinations one by one.
- **Hashcat (GPU)** is like an army of 5,000 robots, each trying a different combination simultaneously. 

Hashcat is all about *raw power*.

---

## 🏗️ The 3 Stages of the Assault

### Stage 1: The Recon (Identify the Hash)
Before the robots start, you must know what *kind* of lock you are attacking. Hashcat needs to know the "Mode" (`-m`).
- *Example:* Is it MD5? (`-m 0`) Is it SHA-256? (`-m 1400`)?
- **Tool:** Use `hashid` or online hash-identifier sites to figure out the hash mode number.

### Stage 2: The Prep (Get Your Intel)
1. **The Hash:** Extract the hash into a clean text file (`hash.txt`).
2. **The Blueprint (Wordlist or Mask):** This tells the robots what to guess.
    - **Wordlist:** A list of words (e.g., `rockyou.txt`).
    - **Mask:** A pattern (e.g., "I know the password is 4 letters, and it ends in '123'").

### Stage 3: The Assault (Command Execution)
This is where the magic happens.
```bash
hashcat -m [hash-mode] -a [attack-mode] hash.txt [wordlist-or-mask]
```

---

## 🚀 Popular Attack Modes (The `-a` flag)

### 1. Dictionary Attack (`-a 0`)
The robots go through a pre-written list of words (the most popular method).
```bash
hashcat -m 0 -a 0 hash.txt rockyou.txt
```

### 2. Mask Attack (`-a 3`) - *THE SPECIAL SAUCE* 🍕
This is where Hashcat shines. If you know the password structure, you don't need a wordlist!
- `?l` = lowercase letter
- `?u` = uppercase letter
- `?d` = digit
- `?s` = symbol

**Example:** You know the password is 6 digits long:
```bash
hashcat -m 0 -a 3 hash.txt ?d?d?d?d?d?d
```

---

## 📋 Use Cases
- **Password Recovery:** "I forgot the password to my own encrypted backup!"
- **Security Auditing:** Checking if users in your company are using weak passwords.
- **Penetration Testing:** Testing system defenses against brute-force attacks.

---

## ⚠️ Important Information & "Cyber Jail"
- **Hardware is King:** Hashcat is designed to use **GPUs**. If you try to run it on a CPU, the robots go on strike (it will be extremely slow).
- **Heat Management:** Cracking can make your GPU very hot. Ensure your computer has good cooling!
- **Ethical Warning:** **NEVER run Hashcat against passwords you do not own or have written permission to test.** Cracking unauthorized accounts is illegal. Use these skills to build stronger defenses, not to cause trouble. 🛡️

---

## 📋 Quick Reference Cheat Sheet

| Goal | Command |
| :--- | :--- |
| **Dictionary Attack** | `hashcat -m [mode] -a 0 hash.txt wordlist.txt` |
| **Mask Attack** | `hashcat -m [mode] -a 3 hash.txt ?l?l?d?d?d` |
| **Show Results** | `hashcat -m [mode] hash.txt --show` |
| **Check GPUs** | `hashcat -I` |

**Go forth and crack (responsibly)! 🕵️‍♂️**
