# ZEROID Orbit Smash V1

**Break the tower, build a streak and let chat pick the next challenge.** Play by hand or let Auto Play find openings while you host a stream.

[Download the complete game](https://github.com/rookdevstudio/ZEROID-Orbit-Smash/archive/refs/heads/main.zip) · [தமிழ் வழிகாட்டி](TAMIL.md) · [Streaming setup](#streaming-setup) · [Chat commands](#chat-commands) · [Build and test](#build-and-test)

<p align="center">
  <img src="screenshots/home.png" width="31%" alt="Orbit Smash home screen with Auto Play and Manual choices">
  <img src="screenshots/rush.png" width="31%" alt="Fire Rush in Neon City with a local HOST command above the ball">
  <img src="screenshots/finish.png" width="31%" alt="The ball reaches the checkered finish with flags and confetti">
</p>

*Captured from the game on a local test profile. The HOST badge comes from a local power test. WAIT means chat was disconnected during capture.*

## Play in a minute

1. Download the ZIP and choose **Extract All**. Keep the HTML, JS, CSS and Media folder together.
2. On Windows, open **OrbitSmash.exe**. The launcher opens a local window in Edge or Chrome. You can also open **OrbitSmash.html** directly. No installer, Unity, server or npm packages are needed for local play.
3. On a fresh profile the game starts in **Auto Play** with the toolbar hidden. Click **Enable sound** if asked. Press **C** to show controls and **H** to open Host desk.
4. To play yourself, press **C** if the toolbar is hidden, click the house icon and select **Manual**. Hold the left mouse button, touch or Space to dive through colored plates. Release before dark sections to bounce safely.

**தமிழில் தொடங்க** · ZIP-ஐ முழுவதும் பிரித்து `OrbitSmash.exe` திறக்கவும். தானாக விளையாடத் தொடங்கும். நீங்களே விளையாட **C → வீடு சின்னம் → Manual** தேர்வு செய்யவும். [முழு தமிழ் வழிகாட்டி](TAMIL.md)

## Controls

| Input | What happens |
| --- | --- |
| Hold mouse, touch or Space | Dive in Manual. Release to bounce |
| P | Pause or resume. The pause menu can restart or switch modes |
| H | Open Host desk for live chat, sound, visuals and launch settings |
| C | Toggle the clean stream view |
| F | Preview the race finish during normal play. F or Esc exits early |
| S / M | Toggle master sound / music |
| 1 through 9 | Test the nine powers locally without sending messages |
| Speed button | Cycle 1×, 1.5×, 2× and 0.75× in normal play |

## How a tower works

Each tower has four waves and 168–368 plates. Speed, turns and dark sections change as you climb. Reinforced locks appear from level 6. Every fifth tower ends in a three-hit Gold Core. Break the last plate to tear through the ribbon, land on the checkered platform and see your medal before the next tower starts.

**Fire Rush** needs consecutive breaks. Aim for 7 at levels 1–8, 8 at 9–16, 9 at 17–24 and 10 from level 25. A bounce, damage or a hit that leaves armor intact resets the streak. Once lit, the next 15 hits can break dark plates, locks and cores. Keep holding in Manual. Bouncing ends the rush.

- **Manual** starts with three hearts. Hitting a dark sector outside a rush costs a heart. One revive costs 45 coins.
- **Auto Play** waits for a safe opening. Switch windows freely. H shows the most recent background play time, plates and powers. In Manual, changing focus releases a held dive.
- **Rewards** start with 60 coins. Marked pickups give one coin and gold plates give three. Three rushes in a tower earn a 30-coin bonus. Use coins for 12 collectible skins including the starter. Six trail choices are free.
- **Tasks** rotate daily. Claim earned rewards on the Tasks screen. Auto and Manual have separate level and best-score records with a shared wallet.

<p align="center">
  <img src="screenshots/manual.png" width="36%" alt="Manual mode with three hearts and ink on a yellow plate">
  <img src="screenshots/skins.png" width="36%" alt="The twelve collectible ball skins and their coin prices">
</p>

### Events

| Event | Objective | First win each day |
| --- | --- | ---: |
| Gold Sprint | Collect 85 coins in 45 seconds with triple pickups | 180 coins |
| Last Heart | Break 45 plates on a single heart | 220 coins |
| Chain Reaction | Reach a 14-hit streak in 50 seconds | 260 coins |

Events run at normal speed in Manual with chat powers and revives disabled. Timed challenges start on the first dive. Repeat wins pay 25 coins. Rewards reset at local midnight.

## Streaming setup

![Host desk showing live controls, local power tests and audio settings](screenshots/host.png)

### Streamer.bot

1. Start Streamer.bot on the game PC and connect the channel you plan to monitor. The game listens for YouTube, Twitch and Kick chat.
2. In the WebSocket Server settings, use the local address `127.0.0.1`, port `8080` and path `/`. Start the server. The game client expects `ws://127.0.0.1:8080/` without authentication. Keep this service local. A server that requires authentication needs a compatible client.
3. Open the game and press **H**. Turn on **Accept live commands**. A green **CHAT ON** confirms the event subscription. Check the streaming dashboard separately to confirm you are live. **WAIT** means the game is waiting for the connection. **OFF** means listening is disabled.
4. Test **2** locally for ice. Then try `!ice` from a connected channel in an active normal game. A real viewer badge appears when the power activates. The local test shows HOST. In Manual, dive once to start.
5. The game subscribes to `YouTube.Message`, `Twitch.ChatMessage` and `Kick.ChatMessage` itself. No per-command Streamer.bot action or chat reply is needed.

### Chat commands

| Test key | Type in chat | Effect |
| --- | --- | --- |
| 1 | `!fire` | Reduces the streak target by up to two for 12 seconds. Earn the rush by breaking plates |
| 2 | `!ice` | Slows rotation for 6 seconds |
| 3 | `!gold` | Makes up to six upcoming plates gold |
| 4 | `!boom` | Clears dark sectors on up to four plates |
| 5 | `!fast` | Speeds up play for 6 seconds |
| 6 | `!slow` | Slows play for 6 seconds |
| 7 | `!rainbow` | Doubles break points for 6 seconds |
| 8 | `!reverse` | Reverses rotation for 6 seconds |
| 9 | `!mega` | Enlarges the ball and doubles points for 6 seconds |

Send one command per message. The cooldown is four seconds per viewer. The queue holds 24 powers for up to 65 seconds each. Powers wait through celebrations or when too few plates remain. Double points do not stack.

**Wave 4 vote** · Each account gets one vote per platform per tower. `!sun` adds eight early gold plates to the next tower. `!moon` doubles points for its first 30 plates. A tie gives no perk. Continue into the next tower to use the result.

### OBS and audio

1. Add a **Window Capture** source for **ZEROID • Orbit Smash V1**. Press **C** to hide the controls. For a vertical scene, crop the center to 9∶16 and fit to 1080 × 1920.
2. Capture game audio once. In **H → Audio** use **Test impact sound** and check the OBS meter. Initial game sound is 68% and music is 26%. Use **M** to mute music if you lack broadcast rights.
3. Leave the game open behind other applications. Minimizing may freeze the picture in Window Capture. A suspended browser tab or sleeping PC interrupts play. No OBS WebSocket connection is required.

### Saves and viewer privacy

Progress and sound settings stay in browser local storage. To retain a save, back up the game first and keep the same file path and browser profile. Avoid running duplicate windows on one profile. Changing profiles, private browsing or clearing browser data may reset progress.

Host desk can hide viewer badges or photos. When enabled, profile pictures load from supported platform hosts if supplied in the chat event. Otherwise the badge uses an initial. The game keeps up to 32 portraits in memory. The newest activated power gets badge priority.

## Build and test

| File | Purpose |
| --- | --- |
| [OrbitSmash.html](OrbitSmash.html) and [Orbit.css](Orbit.css) | Game canvas, host controls, menus and layout |
| [Play.js](Play.js) | Physics, rendering, audio, saves, WebSocket events and background clock |
| [Media](Media) | Sound effects, music, display font and game icon |
| [Source/Launcher.cs](Source/Launcher.cs) | Windows app launcher with optional `--auto` and `--check` arguments |
| [Source/verify.cjs](Source/verify.cjs) | Node.js simulation and regression checks |

Run these optional checks from the repository root with a recent Node.js installation.

```powershell
node --check Play.js
node Source/verify.cjs
```

The tests simulate 100 towers, manual play, rewards, events, finish transitions, votes, viewer badges and background timing. Chat messages are simulated. Check your real channel and OBS before a broadcast.

To rebuild the Windows launcher, use PowerShell from the project root with the .NET Framework C# compiler installed.

```powershell
& "$env:WINDIR\Microsoft.NET\Framework\v4.0.30319\csc.exe" /nologo /target:winexe /platform:anycpu /optimize+ /win32icon:Source\orbit.ico /out:OrbitSmash.exe /reference:System.Windows.Forms.dll Source\Launcher.cs
Start-Process .\OrbitSmash.exe -ArgumentList '--check' -Wait -PassThru
```

The check returns 0 when project files and a supported browser are found, 1 for missing game files or 2 if Edge and Chrome were not found.

## Credits

Created by **rookdevstudio** for **ZEROID**. See [asset credits](CREDITS.md) before reusing media or broadcasting music.
