# Spark Expo CTF: Boot2Root VM Hardening & Event Infrastructure

**Event:** Spark Expo 2026, Department of Information Technology, University of Sargodha
**Dates:** 28 Sep – 1 Oct 2026
**My role:** Head of CTF (challenge design, VM hardening, CTFd setup, live hosting)
**Format:** Solo, machine-based Boot2Root (jeopardy-style flags), ~10 participants, used as a Red Team selection round (NaSCon preparation)

> All flag values, credentials and passwords in this repository are redacted. This write-up documents the *engineering decisions*, not a step-by-step solution.

---

## 1. Goal

Run a fair, isolated and repeatable Red Team selection challenge for roughly 10 students, with one shared live scoreboard, using a vulnerable VM that already has public walkthroughs online.

That last point drove most of the work. A public Boot2Root image is only a usable competition target if (a) the known solve path no longer works as published, and (b) there are no *unintended* shortcuts to root that skip the designed chain.

## 2. Base VM

- **Image:** VulnHub *JIS-CTF: VulnUpload* (Ubuntu 16.04-era, Apache 2.4.18, OpenSSH 7.2p2, kernel 4.4.0-72).
- **Earlier candidates:** *Temple of Doom: 1* (primary) and *Pinky's Palace v1* (fallback). Customizing Temple of Doom did not work out, so I switched to JIS-CTF: VulnUpload.
- **Baseline recon** (`nmap -sV -p-`): only two open ports, 22/tcp (SSH) and 80/tcp (HTTP).
- **Baseline solve:** I solved the untouched VM end to end first and kept it as a clean reference, so every later change could be compared against a known-good chain.

## 3. Challenge design

Five chained flags, solo mode, **750 points total**. In CTFd each challenge unlocks only after the previous one is solved, so the order is enforced by the platform.

| # | Stage | Points |
|---|-------|--------|
| 1 | Recon and service discovery | 50 |
| 2 | Web content discovery | 100 |
| 3 | Initial foothold (web application weakness → code execution as the web user) | 150 |
| 4 | Lateral movement to a local user via information found on the host | 200 |
| 5 | Privilege escalation to root via a **custom GTFOBins-style path** | 250 |

(The initial proposal was 50/100/150/150/200 = 650. After testing I rebalanced to 50/100/150/200/250 = 750 so the harder late stages are worth more.)

## 4. Hardening: removing unintended root paths

The base image is from 2017 and frozen, so it ships with local privilege-escalation bugs that bypass the intended chain. While auditing my clone (`find / -perm -4000` plus version checks), I found three paths that gave root without going through the designed route:

| Unintended path | CVE | Component | Status |
|---|---|---|---|
| PwnKit | CVE-2021-4034 | `pkexec` | Confirmed exploitable on the clone, mitigated (SUID bit removed), re-tested: no longer works |
| Baron Samedit | CVE-2021-3156 | `sudo` 1.8.16 | Identified, mitigated, re-tested |
| Dirty Sock | CVE-2019-7304 | `snapd` 2.22.6 | Identified, mitigated, re-tested |

All three were re-verified during blind testing to make sure the fixes held *and* the intended path still worked. The point is not only closing holes, but closing them **without breaking the intended chain**.

## 5. Customization

Because public walkthroughs exist, I changed the parts a participant could copy-paste from one:

- **Web paths renamed** (flag directory, admin area, upload directory), with `index.php` and `robots.txt` updated to match so the intended discovery step still works.
- **Service moved from port 80 to port 8080**, which turns port discovery into part of the recon flag.
- **Flags re-created** in a uniform event format, and moved to new locations on the filesystem.
- **New privilege-escalation route:** the original path was replaced with a custom SUID copy of a standard binary (`find`) placed at a non-obvious path, exploitable the way GTFOBins describes. This is the intended path to root and the final flag.
- **Scope decision:** I did not obfuscate banners or version strings. Port-based discovery was kept as the intended recon step, so changing banners would have added noise without adding challenge.

## 6. Testing method

I worked in phases and never modified the original:

1. Test the original VM (baseline)
2. Document its configuration
3. Clone it
4. Modify **only the clone**
5. Blind-test the clone as if I were a participant
6. Take a clean snapshot (`SparkExpo_Final_Ready`, then `..._v2` after fixes)
7. Clone per-participant instances from the snapshot
8. Integrate with CTFd
9. Dry run (time-limited, see limitations)

Blind testing caught real bugs:

- **A silent `sed` failure:** one flag replacement did not apply because hidden, non-standard characters from a PDF copy-paste broke the exact-match pattern. I switched to a regex that matches the flag *pattern* instead of the literal old string.
- **A typo in the final flag file** (`FALG` instead of `FLAG`), found only because I solved the whole chain from scratch.
- **A permissions "fix" that broke the design:** I locked down a file readable by the web user, then found that readability is the *intended* hint path. I reverted the change. Lesson: confirm whether something is a bug or the design before fixing it.
- **Uploaded web shells stop responding after about 30 minutes** (periodic cleanup on the VM). Re-uploading under a new name fixes it; I documented this for staff.

CTFd was end-to-end tested with a **non-admin test account** (not the admin view), confirming chained unlocking and score progression 50 → 750 across all five flags.

## 7. Infrastructure and isolation

The university did not approve hosting on lab PCs, so the architecture changed late:

```
 Participant laptop (one per person)               Organizer laptop
 ┌────────────────────────────────────┐          ┌────────────────────┐
 │  Kali VM  ──(Host-only adapter)──► │          │  CTFd scoreboard   │
 │  JIS-CTF clone (target VM)         │          │  (user mode/solo)  │
 └────────────────────────────────────┘          └─────────▲──────────┘
      isolated per laptop, no cross-participant              │
      network                                    laptop hotspot / venue WiFi
                                                 (browser on host OS → CTFd)
```

- Each participant worked on **their own laptop** with a Kali VM and a private copy of the target on a VirtualBox **Host-only** network, so participants could not see or interfere with each other.
- I imported the VMs myself, so no VM files were handed out.
- **CTFd** stayed centrally hosted on my laptop and was reached over a Wi-Fi hotspot from each participant's host browser.
- Participants were told to keep their own mobile data as backup in case the hotspot slowed under many simultaneous connections.
- **Integrity rule:** attacks had to be network-based. Flag sharing and offline/disk access (e.g. mounting the `.vdi`) were grounds for disqualification.

## 8. Limitations and what I would change next time

- Hosting constraints and a same-day setup meant a **full dry run was only possible time permitting**, not guaranteed.
- Banner and version strings were intentionally left unchanged; a harder variant could obfuscate them.
- The base image is old; a purpose-built VM would avoid chasing n-day bugs at all.
- Running everything from one organizer laptop is a single point of failure for scoring.

## 9. Skills demonstrated

Linux hardening and CVE triage · privilege-escalation analysis (SUID, GTFOBins) · attack-surface review · CTFd configuration (user mode, challenge dependencies) · VirtualBox networking (host-only, NAT) · test planning and blind testing · event operations under constraints
