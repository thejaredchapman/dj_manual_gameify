import type { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 1,
    title: 'Controller Layout',
    description: 'Get familiar with every button, knob, and fader on your DDJ-FLX4',
    category: 'Beginner Basics',
    xp: 100,
    steps: [
      {
        title: 'Welcome to Your DDJ-FLX4!',
        content: `Congratulations on starting your DJ journey! The **Pioneer DDJ-FLX4** is a professional-grade controller that's perfect for beginners and experienced DJs alike.

Before we dive into mixing, let's take a tour of your equipment. Understanding where everything is will make learning much easier!

The DDJ-FLX4 is divided into several main sections that we'll explore one by one.`,
        image: 'full-controller.jpg',
        tips: ['Take your time to look at your physical controller as we go through each section', 'Don\'t worry about memorizing everything - we\'ll practice with each part in later lessons']
      },
      {
        title: 'The Jog Wheels',
        content: `The two large circular wheels on either side are your **jog wheels**. These are your primary tools for controlling your music.

**What they do:**
- **Scratch mode**: Touch the top surface to scratch like a vinyl record
- **Pitch bend**: Touch the outer edge to temporarily speed up or slow down the track
- **Search**: Hold SHIFT and rotate to quickly scan through a track

The left jog wheel controls **Deck 1**, and the right controls **Deck 2**.`,
        image: 'jog-wheels.jpg',
        highlightParts: ['jog-wheels'],
        tips: ['The jog wheels are touch-sensitive - the top platter responds to your touch', 'Practice gentle touches first before attempting scratches']
      },
      {
        title: 'Transport Controls',
        content: `Below each jog wheel, you'll find the **transport controls**. These are the basic playback buttons.

**Play/Pause (▶/❚❚)**: Start or stop the track
**Cue**: Sets a cue point and returns to it when pressed
**SHIFT + Cue**: Returns to the beginning of the track

These buttons glow when active - Play lights up when a track is playing, and Cue shows where your cue point is set.`,
        image: 'transport-controls.jpg',
        highlightParts: ['transport-controls'],
        tips: ['The CUE button is your safety net - it instantly returns you to a known point', 'Double-tap CUE while holding to set a new cue point']
      },
      {
        title: 'Tempo Faders',
        content: `The vertical sliders next to each jog wheel are the **tempo faders** (also called pitch faders).

**Moving up**: Slows down the track
**Moving down**: Speeds up the track
**Center position**: Original tempo (0%)

The tempo range typically goes from -8% to +8% (adjustable in software).

This is crucial for **beatmatching** - matching the speed of two tracks so they play in sync.`,
        image: 'tempo-controls.jpg',
        highlightParts: ['tempo-controls'],
        tips: ['Small adjustments make big differences - move the fader slowly', 'The center detent helps you find the original tempo']
      },
      {
        title: 'Performance Pads',
        content: `The 8 rubberized pads on each deck are your **performance pads**. They're incredibly versatile!

**Default modes:**
- **Hot Cue**: Jump to saved points in your track (1-8)
- **Beat Loop**: Create instant loops of different lengths
- **Beat Jump**: Jump forward/backward by beat increments
- **Sampler**: Trigger sound samples

Press the mode buttons above the pads to switch between functions.`,
        image: 'performance-pads.jpg',
        highlightParts: ['performance-pads'],
        tips: ['Hot Cues are your best friend for quick mixing', 'You can customize pad colors in rekordbox']
      },
      {
        title: 'The Mixer Section',
        content: `The center of your controller is the **mixer section**. This is where the magic of blending tracks happens.

**Key components:**
- **Channel faders**: Control volume for each deck (up = louder)
- **Crossfader**: Blend between Deck 1 (left) and Deck 2 (right)
- **EQ knobs**: Three knobs per channel (HI, MID, LOW)
- **TRIM knobs**: Adjust input volume before the channel fader

The mixer is where you'll spend most of your time during a set!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Keep your channel faders at about 70-80% and use TRIM for fine adjustments', 'The crossfader can be set to different curves in software settings']
      },
      {
        title: 'EQ Knobs Deep Dive',
        content: `Each channel has three **EQ (equalizer) knobs**:

**HI (High/Treble)**: Controls high frequencies - cymbals, hi-hats, vocal clarity
**MID (Middle)**: Controls mid frequencies - vocals, synths, most instruments
**LOW (Low/Bass)**: Controls low frequencies - kick drums, basslines

**Center position (12 o'clock)**: No change
**Turn left**: Cut/reduce that frequency
**Turn right**: Boost that frequency

EQ mixing is essential for smooth transitions!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Cutting frequencies is usually safer than boosting', 'Try "EQ swapping" - cut bass on one track while boosting on another']
      },
      {
        title: 'Browser Section',
        content: `The browser controls help you navigate your music library without touching your computer.

**LOAD buttons**: Load selected track to Deck 1 or Deck 2
**Browse encoder**: Rotate to scroll through tracks, press to select folders
**BACK button**: Go up one folder level

Quick tip: Double-press LOAD to instantly load and play!`,
        image: 'browser-section.jpg',
        highlightParts: ['browser-section'],
        tips: ['Organize your music in playlists before your set', 'Use the browse encoder to preview tracks in your headphones']
      },
      {
        title: 'Headphone Section',
        content: `Professional DJs use headphones to preview the next track before the audience hears it.

**HEADPHONES CUE buttons**: Select which deck(s) to hear in headphones
**HEADPHONES LEVEL knob**: Headphone volume
**HEADPHONES MIX knob**: Blend between CUE (preview) and MASTER (what audience hears)

This is how DJs "pre-listen" and beatmatch without the crowd hearing mistakes!`,
        image: 'headphone-section.jpg',
        highlightParts: ['headphone-section'],
        tips: ['Keep one ear on the headphones and one on the speakers (or use split cue)', 'Start with headphone mix fully on CUE to clearly hear your next track']
      },
      {
        title: 'Effects Section',
        content: `The **FX section** lets you add creative effects to your mix!

**Beat FX**: Tempo-synced effects (Echo, Reverb, Flanger, etc.)
**FX SELECT**: Choose which effect to use
**FX LEVEL/DEPTH knob**: Control intensity of the effect
**FX ON button**: Activate/deactivate the effect

Effects can transform a simple transition into something spectacular!`,
        image: 'fx-section.jpg',
        highlightParts: ['fx-section'],
        tips: ['Start with Echo and Reverb - they\'re the most forgiving', 'Less is more - subtle effects often sound better than heavy ones']
      },
      {
        title: 'Smart CFX (Color FX)',
        content: `The DDJ-FLX4 features **Smart CFX** - a powerful one-knob effect system unique to this controller!

**How Smart CFX works:**
- One knob per channel controls a sophisticated effect chain
- Turn **left** from center: Applies one effect (e.g., Dub Echo)
- Turn **right** from center: Applies a different effect (e.g., Noise)
- **Center position**: Effect off (dry signal)

**Available Smart CFX presets:**
- Dub Echo / Noise
- Pitch / Vinyl Brake
- Sweep / Filter

Smart CFX makes it easy to add professional-sounding effects without complex setup!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Smart CFX is located above the channel faders', 'Experiment with each direction to learn the different effects']
      },
      {
        title: 'MERGE FX',
        content: `**MERGE FX** is a flagship feature of the DDJ-FLX4 that creates instant, professional transitions!

**What MERGE FX does:**
- Combines multiple effects into one button press
- Creates dramatic build-ups and transitions automatically
- Syncs perfectly with the beat

**How to use:**
1. Press the **MERGE FX** button
2. The outgoing track gets dramatic effects applied
3. Release at the right moment - the new track drops in!

**MERGE FX presets include:**
- **Cool**: Smooth, echo-based wind-down
- **Break**: Stutter-style breakdown effect
- **Thump**: Bass-heavy build and drop

This is perfect for beginners who want pro-sounding transitions!`,
        tips: ['MERGE FX is great for genre transitions', 'Practice the timing of the release for maximum impact', 'You can customize MERGE FX presets in rekordbox settings']
      },
      {
        title: 'Deck 3 & 4 Access',
        content: `Your DDJ-FLX4 can control **four decks**, not just two!

**How to access Deck 3 & 4:**
- Hold the **SHIFT** button and press the **Deck Select** button
- Deck 1 switches to Deck 3, Deck 2 switches to Deck 4
- The software display updates to show the active deck

**Why use 4 decks?**
- Layer samples or acapellas on Decks 3/4
- Prepare your next-next track in advance
- Create mashups with multiple tracks
- Use one deck as a dedicated sampler

The physical controls remain the same - only the deck assignment changes.`,
        tips: ['Start with 2 decks and graduate to 4 when comfortable', 'Color coding in rekordbox helps track which deck is active']
      },
      {
        title: 'Connections & Power',
        content: `The DDJ-FLX4 is designed for maximum portability and flexibility!

**USB Bus Power:**
- No separate power adapter needed
- Powers directly from your laptop via USB
- Just one cable for audio, MIDI, and power!

**Bluetooth Input:**
- Built-in Bluetooth receiver for audio input
- Connect a phone to play tracks through the controller
- Great for backing tracks or requests from friends

**Outputs:**
- **Master out**: RCA outputs for speakers
- **Headphone out**: 3.5mm and 6.35mm (1/4") jacks
- **PC Master Out**: Route master audio back to your computer for recording/streaming

**USB Connection:**
- USB-B port connects to your computer
- Works with USB-C adapters for newer laptops`,
        tips: ['Use the included USB cable for best reliability', 'Bluetooth has slight latency - not ideal for beatmatching but great for casual playback', 'The dual headphone jacks mean you don\'t need an adapter']
      }
    ],
    quiz: [
      {
        question: 'What are the two main functions of the jog wheels?',
        options: ['Volume control and EQ', 'Scratching and pitch bend', 'Loading tracks and browsing', 'Effects and sampling'],
        correctAnswer: 1,
        explanation: 'Jog wheels are used for scratching (touching the top platter) and pitch bending (touching the outer edge) to manipulate the track.'
      },
      {
        question: 'What does the TRIM knob control?',
        options: ['Effect intensity', 'Input volume before the channel fader', 'Tempo/speed of the track', 'Headphone volume'],
        correctAnswer: 1,
        explanation: 'The TRIM knob adjusts the input gain/volume before the signal reaches the channel fader, helping you match levels between different tracks.'
      },
      {
        question: 'Which knob controls the bass frequencies?',
        options: ['HI', 'MID', 'LOW', 'TRIM'],
        correctAnswer: 2,
        explanation: 'The LOW EQ knob controls bass frequencies like kick drums and basslines.'
      },
      {
        question: 'What does MERGE FX do on the DDJ-FLX4?',
        options: ['Adjusts EQ on both channels', 'Creates instant professional transitions with combined effects', 'Merges two tracks into one file', 'Controls the headphone volume'],
        correctAnswer: 1,
        explanation: 'MERGE FX combines multiple effects into one button press to create dramatic, professional-sounding transitions automatically synced to the beat.'
      },
      {
        question: 'How does the DDJ-FLX4 receive power?',
        options: ['Batteries only', 'Separate power adapter', 'USB bus power from your laptop', 'Wireless charging'],
        correctAnswer: 2,
        explanation: 'The DDJ-FLX4 is USB bus powered, meaning it draws power directly from your laptop through the USB cable - no separate power adapter needed!'
      }
    ]
  },
  {
    id: 2,
    title: 'Loading Tracks',
    description: 'Learn to navigate your music library and load tracks to your decks',
    category: 'Beginner Basics',
    xp: 100,
    steps: [
      {
        title: 'Choosing Your DJ Software',
        content: `The DDJ-FLX4 works with **multiple DJ software** options:

**rekordbox (recommended for beginners):**
- Free with DDJ-FLX4 (Hardware Unlock)
- Full-featured professional DJ software
- Built by Pioneer DJ specifically for their hardware

**Serato DJ Lite:**
- Also unlocked free with the DDJ-FLX4
- Popular in hip-hop and scratch DJ communities
- Simpler interface, great for beginners

**Other compatible software:**
- **djay by Algoriddim** - works with Spotify/Apple Music streaming
- **Virtual DJ** - extensive feature set with free tier
- **Mixxx** - free, open-source (great for Linux)

This course focuses on rekordbox, but the DJ concepts apply to all software!`,
        tips: ['Try both rekordbox and Serato to see which you prefer', 'The DDJ-FLX4 unlocks paid features in both rekordbox and Serato for free']
      },
      {
        title: 'Preparing Your Music Library',
        content: `Before you can mix, you need music! Let's learn how to get tracks into rekordbox and onto your decks.

**Step 1: Import Music**
In rekordbox, you can:
- Drag and drop files/folders into the collection
- Use File > Import > Music Files
- Import from iTunes/Apple Music

rekordbox will analyze your tracks for BPM, key, and waveform data.

**Supported audio formats:**
- MP3 (most common)
- AAC/M4A
- WAV (highest quality, larger files)
- FLAC (lossless compression)
- AIFF`,
        tips: ['Let rekordbox fully analyze new tracks before playing them', 'Keep your music organized in playlists by genre, energy, or event', '320kbps MP3 or lossless formats sound best on club systems']
      },
      {
        title: 'Navigating with the Browser',
        content: `Use the controller's browser section to find your music:

**Browse Encoder:**
- Rotate to scroll through your library
- Press to open a folder or select a playlist
- SHIFT + rotate for faster scrolling

**BACK button:** Go up one folder level

Your rekordbox library structure appears in the software - playlists, folders, and the full collection.`,
        image: 'browser-section.jpg',
        highlightParts: ['browser-section'],
        tips: ['Create a "Next Up" playlist for tracks you want to play soon', 'Use rekordbox\'s related tracks feature to find similar songs']
      },
      {
        title: 'Loading to Deck 1',
        content: `Found a track you want to play? Let's load it to Deck 1!

**To load a track:**
1. Browse to select your track
2. Press the **LOAD** button for Deck 1 (left side)

The track will load and the waveform will appear on screen. The jog wheel display will show track info.

**Quick Load:** Double-press LOAD to load AND start playing immediately!`,
        image: 'browser-section.jpg',
        highlightParts: ['browser-section'],
        tips: ['Always check the BPM before loading - it helps plan your mix', 'You can see the track\'s key to mix harmonically']
      },
      {
        title: 'Understanding the Waveform',
        content: `Once loaded, you'll see the track's **waveform** in rekordbox:

**Colors indicate frequency:**
- **Blue**: Low frequencies (bass, kick)
- **Green/Yellow**: Mid frequencies (vocals, synths)
- **Red/Orange**: High frequencies (hi-hats, cymbals)

**White vertical lines**: Beat markers (downbeats)
**Zoomed waveform**: Shows detail around playhead
**Overview waveform**: Shows entire track

This visual helps you see what's coming and time your mixes!`,
        tips: ['Look for "drops" - moments where the bass kicks in', 'White lines help you see phrase changes (usually every 32 beats)']
      },
      {
        title: 'Cueing in Headphones',
        content: `Before your audience hears a track, YOU should hear it first!

**To preview in headphones:**
1. Press the **CUE button** for Deck 1 (in headphone section)
2. Adjust **HEADPHONES LEVEL** for comfortable volume
3. Set **HEADPHONES MIX** toward CUE to hear only the new track

Now you can listen privately while Deck 2 plays for the audience!`,
        image: 'headphone-section.jpg',
        highlightParts: ['headphone-section'],
        tips: ['Professional DJs ALWAYS preview before mixing in', 'You can cue both decks simultaneously to hear them together']
      },
      {
        title: 'Loading to Deck 2',
        content: `Now let's load a second track for mixing:

1. Browse to find another track
2. Press the **LOAD** button for Deck 2 (right side)
3. Press **CUE** for Deck 2 in the headphone section

You now have two tracks ready - one playing for the audience, one ready in your headphones!`,
        image: 'browser-section.jpg',
        highlightParts: ['browser-section'],
        tips: ['Choose tracks with similar BPM for easier mixing', 'Check the key compatibility for harmonic mixing']
      },
      {
        title: 'Track Information Display',
        content: `rekordbox shows important information for each loaded track:

**On screen:**
- Track title and artist
- BPM (beats per minute)
- Key (for harmonic mixing)
- Time elapsed and remaining
- Waveform with beat grid

**On controller jog wheels:**
- Current track position
- Playback status

Use this info to make smart mixing decisions!`,
        tips: ['BPM difference of 3-4 is usually easy to mix', 'Compatible keys make mixes sound more musical']
      },
      {
        title: 'Using Bluetooth Input',
        content: `The DDJ-FLX4 has a built-in **Bluetooth receiver** for audio input!

**How to connect:**
1. Press and hold the **Bluetooth button** on the back of the controller
2. The Bluetooth LED will flash
3. Find "DDJ-FLX4" in your phone's Bluetooth settings
4. Pair and connect!

**What you can do:**
- Play music from your phone through the controller's speakers
- Mix phone audio with your DJ tracks
- Take song requests directly from a phone
- Use streaming services like Spotify for casual listening

**Important:** Bluetooth audio has slight latency (~200ms), so it's not ideal for live beatmatching. Use it for background music or casual mixing.`,
        tips: ['Bluetooth is great for house parties where friends want to play songs', 'The Bluetooth volume is controlled separately from your deck volumes']
      },
      {
        title: 'Practice: Load and Preview',
        content: `Time to practice! Try this exercise:

1. Load a track to Deck 1 and press Play
2. Find another track and load it to Deck 2
3. Preview Deck 2 in your headphones
4. Notice the BPM and key of both tracks

Don't worry about mixing yet - just get comfortable loading and previewing!

In the next lessons, we'll learn to play and control these tracks.`,
        tips: ['Repeat this exercise with different genres', 'Try to find tracks within 5 BPM of each other']
      }
    ],
    quiz: [
      {
        question: 'What should you do before loading a track to mix?',
        options: ['Just load it and play', 'Preview it in your headphones first', 'Turn up the volume all the way', 'Apply an effect'],
        correctAnswer: 1,
        explanation: 'Professional DJs always preview tracks in headphones before mixing them in, to check BPM, find a good starting point, and ensure it works with the current track.'
      },
      {
        question: 'What do the colors in the waveform represent?',
        options: ['Volume levels', 'Frequency content (bass, mids, highs)', 'Effect status', 'Track popularity'],
        correctAnswer: 1,
        explanation: 'Waveform colors show frequency content: blue for bass, green/yellow for mids, and red/orange for highs.'
      },
      {
        question: 'Which DJ software options are unlocked for free with the DDJ-FLX4?',
        options: ['Only rekordbox', 'rekordbox and Serato DJ Lite', 'Only Serato DJ Pro', 'Traktor Pro'],
        correctAnswer: 1,
        explanation: 'The DDJ-FLX4 provides free hardware unlock for both rekordbox and Serato DJ Lite, giving you two professional DJ software options at no extra cost.'
      }
    ]
  },
  {
    id: 3,
    title: 'Playback Control',
    description: 'Master play, pause, cue points, and tempo control',
    category: 'Beginner Basics',
    xp: 150,
    steps: [
      {
        title: 'Play and Pause',
        content: `Let's start with the basics - playing and pausing your tracks!

**Play/Pause Button (▶/❚❚):**
- Press once to **play** - track starts from current position
- Press again to **pause** - track stops at current position

The button lights up when the track is playing.

Unlike a regular music player, pausing doesn't lose your position - you can pause and resume exactly where you left off.`,
        image: 'transport-controls.jpg',
        highlightParts: ['transport-controls'],
        tips: ['Practice tapping Play/Pause to get a feel for the button response', 'Watch the jog wheel - it spins when playing!']
      },
      {
        title: 'The Cue Button',
        content: `The **CUE button** is one of your most important tools!

**Basic functions:**
- **Press and hold**: Plays from cue point, stops when released
- **Press and release**: Returns to cue point and stops
- **Press while stopped**: Sets a new cue point at current position

Think of it as a "save point" in a video game - you can always return to it!`,
        image: 'transport-controls.jpg',
        highlightParts: ['transport-controls'],
        tips: ['Set your cue point at the beginning of a phrase or drop', 'Use cue to "stutter" the beginning of a track for effect']
      },
      {
        title: 'Setting Good Cue Points',
        content: `A well-placed cue point makes mixing easier!

**Great places for cue points:**
- First beat of a phrase
- Just before a drop or buildup
- Start of a vocal section
- Beginning of a breakdown

**To set a cue point:**
1. Pause the track
2. Use the jog wheel to find your exact spot
3. Press CUE to set it

The more precise your cue point, the better your mixes will be!`,
        tips: ['Zoom in on the waveform for precise placement', 'The downbeat (first beat of a bar) is usually the best spot']
      },
      {
        title: 'Understanding Tempo',
        content: `**Tempo** is how fast a track plays, measured in **BPM** (beats per minute).

**Common BPM ranges:**
- Hip-Hop: 85-115 BPM
- House: 120-130 BPM
- Techno: 130-150 BPM
- Drum & Bass: 160-180 BPM

To mix two tracks smoothly, they need to be at the same tempo - this is called **beatmatching**.`,
        tips: ['rekordbox shows the BPM on the waveform display', 'Tracks within 3-4 BPM are easier to mix together']
      },
      {
        title: 'Using the Tempo Fader',
        content: `The **tempo fader** changes how fast your track plays:

**Moving UP (toward you)**: Slows down the track
**Moving DOWN (away from you)**: Speeds up the track
**Center**: Original tempo (0%)

**On the display:**
- Shows tempo change as percentage (+2.5%, -1.3%, etc.)
- Shows current BPM after adjustment

Start with small movements - a little goes a long way!`,
        image: 'tempo-controls.jpg',
        highlightParts: ['tempo-controls'],
        tips: ['The center detent clicks when you hit 0% - useful for returning to original tempo', 'Watch the BPM display as you move the fader']
      },
      {
        title: 'Pitch Bend with Jog Wheels',
        content: `Need to make tiny, temporary speed adjustments? Use the **jog wheel edges**!

**Pitch bending:**
- **Push forward** (away from you): Temporarily speed up
- **Pull back** (toward you): Temporarily slow down
- **Release**: Returns to normal tempo

This is different from the tempo fader - pitch bending is temporary and snaps back when you let go.

Use this to nudge beats into alignment!`,
        image: 'jog-wheels.jpg',
        highlightParts: ['jog-wheels'],
        tips: ['Gentle touches work best - don\'t shove the jog wheel', 'Practice small nudges while watching the beat grid']
      },
      {
        title: 'SYNC Button',
        content: `The **SYNC** button is a helpful tool for beginners!

**What SYNC does:**
- Automatically matches the BPM of both tracks
- Aligns the beat grids
- Keeps tracks locked together

**To use:**
1. Have a track playing on one deck
2. Press SYNC on the other deck
3. Both tracks are now tempo-matched!

While purists prefer manual beatmatching, SYNC is perfectly valid - many pro DJs use it!`,
        tips: ['SYNC works best with properly analyzed tracks', 'Even with SYNC, you may need to nudge for perfect alignment']
      },
      {
        title: 'Practice Exercise',
        content: `Let's put it all together! Try this:

**Exercise 1: Play and Cue**
1. Load a track and press Play
2. Press Pause about 30 seconds in
3. Press CUE - you jump back to your cue point!

**Exercise 2: Tempo Control**
1. Play a track at normal speed
2. Move the tempo fader down 5% - notice it speeds up
3. Return to center (0%)

**Exercise 3: Pitch Bend**
1. While playing, gently touch the jog wheel edge
2. Push forward - track speeds up momentarily
3. Release - it returns to normal`,
        tips: ['Take your time - muscle memory comes with practice', 'Try these exercises with different genres']
      }
    ],
    quiz: [
      {
        question: 'What happens when you press and hold the CUE button?',
        options: ['The track pauses', 'The track plays from the cue point and stops when released', 'A new cue point is set', 'The track speed doubles'],
        correctAnswer: 1,
        explanation: 'Pressing and holding CUE plays the track from the cue point, but it stops as soon as you release the button. This is useful for previewing your cue point.'
      },
      {
        question: 'What\'s the difference between tempo fader and pitch bend (jog wheel)?',
        options: ['They do the same thing', 'Tempo fader is permanent, pitch bend is temporary', 'Pitch bend is permanent, tempo fader is temporary', 'Tempo fader changes key, pitch bend changes BPM'],
        correctAnswer: 1,
        explanation: 'The tempo fader makes a lasting change to the track speed, while pitch bending with the jog wheel is temporary - the speed returns to normal when you release.'
      },
      {
        question: 'What BPM range is typical for House music?',
        options: ['85-115 BPM', '120-130 BPM', '160-180 BPM', '70-85 BPM'],
        correctAnswer: 1,
        explanation: 'House music typically ranges from 120-130 BPM. Knowing BPM ranges for different genres helps you select compatible tracks for mixing.'
      }
    ]
  },
  {
    id: 4,
    title: 'Volume & EQ Control',
    description: 'Learn to control volume levels and shape your sound with EQ',
    category: 'Mixing Fundamentals',
    xp: 150,
    steps: [
      {
        title: 'Understanding Signal Flow',
        content: `Before mixing, let's understand how sound flows through your mixer:

**Signal path:**
1. **Track plays** → Signal enters the channel
2. **TRIM** → Adjusts input level
3. **EQ** → Shapes the frequency balance
4. **Channel Fader** → Controls channel volume
5. **Crossfader** → Blends between channels
6. **Master** → Final output to speakers

Each stage affects the sound - mastering them all is key!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Problems at early stages get worse down the line', 'Start with good TRIM settings for best results']
      },
      {
        title: 'Setting TRIM Levels',
        content: `The **TRIM** (or GAIN) knob sets your input level - this is step one for every track!

**How to set TRIM:**
1. Load your track and play it
2. Watch the **level meters** in rekordbox
3. Adjust TRIM so peaks hit around **0 dB** (just below red)

**Why it matters:**
- Too low = weak sound, hard to mix
- Too high = distortion (clipping)

Different tracks are recorded at different volumes - TRIM evens them out.`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Set TRIM during the loudest part of the track', 'Red on the meters means distortion - turn it down!']
      },
      {
        title: 'Channel Faders',
        content: `The **channel faders** control how loud each deck is in your mix:

**Full up**: Maximum volume for that channel
**Full down**: Silence
**Middle**: Reduced volume

**Pro technique:**
- Keep faders around 70-80% and use TRIM for fine adjustment
- This gives you room to push louder if needed

The channel fader is your primary volume control during mixing!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Never slam faders all the way - it sounds abrupt', 'Practice smooth fader movements']
      },
      {
        title: 'The Crossfader',
        content: `The **crossfader** blends between your two channels:

**All the way left**: Only Deck 1 is heard
**All the way right**: Only Deck 2 is heard
**Center**: Both decks at equal volume

**Crossfader styles:**
- **Smooth curve**: Gradual blend, good for house/techno
- **Sharp curve**: Quick cut, good for hip-hop/scratch

You can change the curve in rekordbox settings!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['For smooth transitions, move the crossfader slowly', 'You can mix without the crossfader using just channel faders']
      },
      {
        title: 'Smart Fader (FLX4 Exclusive)',
        content: `The DDJ-FLX4 introduces **Smart Fader** - an intelligent crossfader feature!

**What Smart Fader does:**
- Automatically applies effects as you move the crossfader
- Creates smooth, professional transitions with just fader movement
- No need to manually trigger effects during transitions

**How it works:**
1. Enable Smart Fader in rekordbox settings
2. Move the crossfader from one side to the other
3. Effects are automatically applied to the outgoing track
4. The incoming track fades in cleanly

**Smart Fader effects include:**
- Echo trails on the outgoing track
- Filter sweeps during the transition
- Volume ducking and EQ adjustments

This is a game-changer for beginners who want pro-sounding transitions without juggling multiple controls!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Smart Fader doesn\'t replace learning manual transitions - it\'s a tool to help you sound great while learning', 'You can customize which effects Smart Fader applies in rekordbox']
      },
      {
        title: 'EQ Basics: The Low Knob',
        content: `The **LOW** EQ controls bass frequencies (kick drums, basslines):

**Turn right (+)**: More bass
**Center (0)**: No change
**Turn left (-)**: Less bass (cut)

**Why cut bass?**
- Two basslines playing together = muddy sound
- Cutting bass on one track makes room for the other
- "Bass swap" is a classic transition technique!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Cutting is usually better than boosting', 'Full bass cut (turned all the way left) removes most low end']
      },
      {
        title: 'EQ Basics: The MID Knob',
        content: `The **MID** EQ controls mid frequencies (vocals, synths, most instruments):

**Turn right (+)**: Brings out vocals and melodies
**Center (0)**: No change
**Turn left (-)**: Pushes vocals back, more "distant" sound

**When to adjust:**
- Cut MID to reduce vocal clashing
- Cut MID during breakdowns for effect
- Boost MID to highlight melodic elements`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Mids carry most of the "character" of a track', 'Be subtle with MID adjustments - they\'re very noticeable']
      },
      {
        title: 'EQ Basics: The HI Knob',
        content: `The **HI** EQ controls high frequencies (hi-hats, cymbals, crispness):

**Turn right (+)**: Brighter, more energetic
**Center (0)**: No change
**Turn left (-)**: Darker, muffled sound

**Creative uses:**
- Cut HI for a "filtered" buildup effect
- Gradually bring in HI during transitions
- Swap HI between tracks for smooth blends`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Two tracks with full HI can sound harsh together', 'HI cut before a drop is a classic DJ technique']
      },
      {
        title: 'Practice: Level Matching',
        content: `Let's practice setting up two tracks at the same level:

**Exercise:**
1. Load Track A to Deck 1, adjust TRIM to 0 dB peaks
2. Load Track B to Deck 2, adjust TRIM to 0 dB peaks
3. Play both tracks with faders up
4. They should be roughly the same volume!

If one is louder, adjust its TRIM until they match. This is called **gain staging** and it's essential for smooth mixes.`,
        tips: ['Your ears are the final judge - meters are just a guide', 'Check levels during the loudest sections of each track']
      }
    ],
    quiz: [
      {
        question: 'What should you adjust FIRST when loading a new track?',
        options: ['Channel fader', 'TRIM/Gain', 'EQ', 'Crossfader'],
        correctAnswer: 1,
        explanation: 'TRIM (gain) should be set first to establish proper input level. This ensures the signal is neither too quiet nor distorted before it reaches other controls.'
      },
      {
        question: 'Why do DJs "cut" the bass when mixing?',
        options: ['To make tracks louder', 'To prevent two basslines playing together and sounding muddy', 'To add effects', 'Bass sounds bad'],
        correctAnswer: 1,
        explanation: 'Cutting bass on one track prevents two basslines from clashing and creating a muddy sound. This is called "bass swapping" and is fundamental to clean mixes.'
      },
      {
        question: 'What does the DDJ-FLX4\'s Smart Fader feature do?',
        options: ['Automatically adjusts volume', 'Applies effects automatically during crossfader transitions', 'Syncs the BPM of both tracks', 'Records your mix'],
        correctAnswer: 1,
        explanation: 'Smart Fader automatically applies professional effects (like echo trails and filter sweeps) as you move the crossfader, making transitions sound polished with minimal effort.'
      }
    ]
  },
  {
    id: 5,
    title: 'Beatmatching Basics',
    description: 'Learn to align beats and match tempos between tracks',
    category: 'Mixing Fundamentals',
    xp: 200,
    steps: [
      {
        title: 'What is Beatmatching?',
        content: `**Beatmatching** is the art of making two tracks play at the same tempo with their beats aligned.

**When tracks are beatmatched:**
- The kicks hit at the same time
- The groove flows seamlessly
- Transitions sound professional

**When beats don't match:**
- You hear a "galloping" or "flamming" effect
- The mix sounds amateur
- Dancers get confused

This is THE fundamental DJ skill!`,
        tips: ['Every professional DJ knows how to beatmatch', 'It takes practice but becomes second nature']
      },
      {
        title: 'Understanding the Beat Grid',
        content: `rekordbox shows a **beat grid** on each track's waveform:

**White vertical lines**: These mark the beats
**Thick lines**: Downbeats (beat 1 of each bar)
**Numbers**: Beat count (1, 2, 3, 4)

When two beat grids align, the tracks are "in sync."

You can zoom in on the waveform to see exact beat positions.`,
        tips: ['Properly analyzed tracks have accurate beat grids', 'You can manually adjust beat grids in rekordbox if needed']
      },
      {
        title: 'Using SYNC (The Easy Way)',
        content: `The **SYNC** button is the fastest way to beatmatch:

**How to use:**
1. Start playing Track A (this becomes the "master")
2. Load Track B on the other deck
3. Press **SYNC** on Track B
4. Track B now matches Track A's tempo!

**What SYNC does:**
- Adjusts the tempo fader automatically
- Aligns the beat grid

SYNC is a valid tool - don't let anyone tell you otherwise!`,
        tips: ['SYNC works best on properly analyzed tracks', 'You may still need to nudge for perfect alignment']
      },
      {
        title: 'Manual Beatmatching: Hearing the Difference',
        content: `To beatmatch manually, you need to **hear** when tracks are out of sync.

**Listen for:**
- **In sync**: Clean, punchy kicks
- **Drifting apart**: "Flamming" - hearing double hits
- **Very off**: Obvious galloping/clash

**Practice this:**
1. Play two tracks together (slightly different tempos)
2. Listen for the flamming effect
3. One track's kick will sound like it's "chasing" the other

Train your ears to hear this - it's the key to manual beatmatching!`,
        tips: ['Use your headphones to hear both tracks clearly', 'Focus on the kick drum to hear sync issues']
      },
      {
        title: 'Manual Beatmatching: Tempo Adjustment',
        content: `Once you hear tracks are out of sync, use the **tempo fader** to fix it:

**If Track B is too slow** (its kicks are behind):
- Move tempo fader DOWN (faster)
- The kicks will start catching up

**If Track B is too fast** (its kicks are ahead):
- Move tempo fader UP (slower)
- The kicks will fall back

Make small adjustments and listen to the result!`,
        image: 'tempo-controls.jpg',
        highlightParts: ['tempo-controls'],
        tips: ['Small adjustments - 0.5% can make a big difference', 'Watch the BPM display to see how much you\'ve changed']
      },
      {
        title: 'Manual Beatmatching: Nudging',
        content: `Even with matched tempos, beats can drift out of alignment. Use **nudging** to fix this:

**Jog wheel nudging:**
- **Push forward**: Temporarily speeds up (pushes beats ahead)
- **Pull back**: Temporarily slows down (pulls beats back)

**When to nudge:**
- Track B kicks are late → push forward
- Track B kicks are early → pull back

Nudging is temporary - the tempo stays the same after you release!`,
        image: 'jog-wheels.jpg',
        highlightParts: ['jog-wheels'],
        tips: ['Gentle nudges work best', 'Nudge during less obvious parts of the music']
      },
      {
        title: 'The Visual Method',
        content: `You can also beatmatch visually using the waveforms:

**Watch the beat grids:**
1. Play both tracks
2. Look at the moving playheads
3. The beat lines should stay aligned

**If they're drifting:**
- Lines moving apart → Track B too slow/fast
- Lines bunching together → Tempo difference

The visual method is a great backup for your ears!`,
        tips: ['Don\'t rely only on visuals - your ears are the final judge', 'Some DJs prefer to beatmatch by ear alone']
      },
      {
        title: 'Practice: Beatmatching Exercise',
        content: `Time to practice! Here's a step-by-step exercise:

**Setup:**
1. Load two tracks with similar BPM (within 3-4)
2. Play Track A, set a cue point on Track B

**Manual practice:**
1. Start Track B from the cue point
2. Listen for flamming
3. Adjust tempo fader to match speeds
4. Use jog wheel to nudge into alignment

**Goal:** Keep both tracks in sync for 30+ seconds!`,
        tips: ['Start with tracks that are VERY close in BPM', 'Don\'t get frustrated - this takes time to learn']
      }
    ],
    quiz: [
      {
        question: 'What does "flamming" sound like?',
        options: ['Perfect sync', 'Double/delayed hits from misaligned beats', 'Just the bass frequencies', 'An echo effect'],
        correctAnswer: 1,
        explanation: 'Flamming is the sound of two kicks hitting at slightly different times - like a "double hit" or drumroll effect. It indicates the beats are not properly aligned.'
      },
      {
        question: 'When should you use nudging vs tempo adjustment?',
        options: ['Nudging for tempo, adjustment for alignment', 'Tempo for permanent speed match, nudging for temporary alignment fixes', 'They do the same thing', 'Only use SYNC instead'],
        correctAnswer: 1,
        explanation: 'The tempo fader makes permanent speed changes to match BPMs. Nudging (jog wheel) is for temporary adjustments to align beats that have drifted, without changing the overall tempo.'
      }
    ]
  },
  {
    id: 6,
    title: 'Your First Transition',
    description: 'Put it all together and complete your first mix!',
    category: 'Mixing Fundamentals',
    xp: 250,
    steps: [
      {
        title: 'What Makes a Good Transition?',
        content: `A great transition is seamless - the audience shouldn't notice when one track becomes another.

**Elements of a good transition:**
- Beats are perfectly matched
- Volumes are balanced
- Frequencies don't clash (EQ!)
- Timing feels natural

**The goal:** Create one continuous musical journey, not two separate songs.`,
        tips: ['Listen to DJ mixes to hear professional transitions', 'Every transition is an opportunity to tell a story']
      },
      {
        title: 'Choosing When to Transition',
        content: `Timing is everything! Music is structured in **phrases** (usually 8, 16, or 32 bars).

**Best places to start a transition:**
- End of a phrase (before a new section starts)
- During a breakdown (less busy = easier to mix)
- Outro of Track A overlapping Intro of Track B

**Avoid:**
- Middle of a verse or hook
- During the drop (too much energy to manage)
- Random spots (sounds unprofessional)`,
        tips: ['Count beats: 1-2-3-4, 2-2-3-4, etc. to track phrases', 'Watch the waveform for structural changes']
      },
      {
        title: 'Prepare Your Mix',
        content: `Let's set up for your first transition:

**Step 1: Get Track A Playing**
- Load a track to Deck 1
- Set TRIM for proper levels
- Let it play

**Step 2: Prepare Track B**
- Load a track to Deck 2 (similar BPM)
- Set TRIM for matching levels
- Set a cue point at a good starting spot (start of a phrase)
- Preview in headphones`,
        tips: ['Choose tracks in the same genre for your first mix', 'The intro of Track B is often the easiest starting point']
      },
      {
        title: 'Match the Beats',
        content: `Before you bring Track B in, match those beats!

**Use SYNC or manual beatmatching:**
1. Press SYNC on Deck 2, OR
2. Adjust tempo fader until BPMs match

**While previewing in headphones:**
1. Press Play on Track B
2. Listen for flamming
3. Nudge if needed to align

Both tracks should now be in perfect sync!`,
        tips: ['It\'s easier to beatmatch while only YOU can hear Track B', 'Take your time - the audience doesn\'t know you\'re preparing']
      },
      {
        title: 'The Basic Transition',
        content: `Now for the actual mix! Here's a simple technique:

**Step 1: Wait for the right moment**
- Track A should be approaching the end of a phrase

**Step 2: Start Track B at the phrase change**
- Hit Play right on the downbeat
- Track B's channel fader should be down

**Step 3: Gradually raise Track B's fader**
- Smoothly bring it up over 8-16 bars
- Both tracks are now playing together

**Step 4: Lower Track A's fader**
- Smoothly bring it down
- Track B is now the main track!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['Practice the timing of hitting Play on the downbeat', 'Smooth fader movements = smooth transition']
      },
      {
        title: 'Adding EQ to Your Transition',
        content: `Make your transition even smoother with EQ!

**The "Bass Swap" technique:**
1. As Track B comes in, cut its LOW EQ (turn left)
2. Both tracks play, but only Track A has bass
3. At the right moment, swap: boost Track B's LOW, cut Track A's LOW
4. This cleanly transfers the bass to the new track

**Result:** No muddy double bass, clean transition!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['The bass swap usually happens at a phrase change', 'You can also swap MID or HI for different effects']
      },
      {
        title: 'Completing the Transition',
        content: `Finish your mix cleanly:

**Final steps:**
1. Track A fader is now down (or nearly down)
2. Track B is playing solo with full EQ
3. Track A can be stopped and unloaded
4. Prepare your next track!

**Congratulations!** You've just completed a DJ transition.

Now it's about repetition and refinement.`,
        tips: ['Don\'t rush the ending - let Track A fade naturally', 'Start preparing your next track early']
      },
      {
        title: 'Practice Session',
        content: `Time to practice! Try mixing between two tracks several times:

**Exercise:**
1. Set up Track A and Track B
2. Mix from A to B using the techniques you learned
3. Then find Track C and mix from B to C
4. Keep the music going!

**Goals:**
- 3 clean transitions in a row
- Try different transition lengths (short, medium, long)
- Experiment with EQ swapping`,
        tips: ['Record your practice sessions to hear what works', 'Every mistake is a learning opportunity']
      }
    ],
    quiz: [
      {
        question: 'What is the "bass swap" technique?',
        options: ['Playing both tracks\' bass at once', 'Cutting bass on incoming track, then swapping which track has bass', 'Removing all bass from the mix', 'Using effects on bass'],
        correctAnswer: 1,
        explanation: 'Bass swap involves cutting the bass on your incoming track so both can play without muddiness, then at the right moment swapping which track has the bass - cutting it on the outgoing track while bringing it in on the incoming track.'
      },
      {
        question: 'When is the best time to start a transition?',
        options: ['During the drop', 'At any random point', 'At the end of a phrase or during a breakdown', 'Only at the very end of the track'],
        correctAnswer: 2,
        explanation: 'Starting transitions at phrase boundaries (ends of 8, 16, or 32 bar sections) or during breakdowns sounds most natural because these are natural transition points in the music.'
      }
    ]
  },
  {
    id: 7,
    title: 'EQ Transitions',
    description: 'Advanced techniques for smooth frequency-based mixing',
    category: 'Creative Techniques',
    xp: 200,
    steps: [
      {
        title: 'Beyond Basic Bass Swap',
        content: `You've learned the bass swap - now let's explore more EQ techniques!

**EQ transitions use frequency manipulation to:**
- Create smooth, undetectable blends
- Build tension and release
- Add creativity to your mixes

The three EQ bands (HI, MID, LOW) are your paintbrushes!`,
        tips: ['Every track responds differently to EQ', 'Practice hearing how EQ changes affect the sound']
      },
      {
        title: 'The Full Frequency Swap',
        content: `Instead of just swapping bass, swap ALL frequencies:

**Technique:**
1. Track B starts with all EQs cut (or nearly cut)
2. Gradually bring in HI on Track B, cut HI on Track A
3. Then swap the MIDs
4. Finally swap the LOW
5. Track A's EQs are now cut, Track B has full sound

This creates an ultra-smooth "morph" between tracks!`,
        image: 'mixer-section.jpg',
        highlightParts: ['mixer-section'],
        tips: ['This works best over 16-32 bars', 'The order (HI → MID → LOW) can be varied']
      },
      {
        title: 'The Filter Effect with EQ',
        content: `Create a filter-like effect using just your EQs:

**High-pass filter simulation:**
1. Slowly cut the LOW
2. Then cut the MID
3. Only HI remains - sounds "filtered"

**Low-pass filter simulation:**
1. Cut the HI
2. Then cut the MID
3. Only LOW remains - sounds "muffled"

Use this to create buildups before drops!`,
        tips: ['Combine with volume changes for more impact', 'Some DJs prefer actual filter knobs, but EQ works too']
      },
      {
        title: 'EQ for Energy Control',
        content: `EQ isn't just for transitions - use it to control energy:

**Building energy:**
- Cut bass and mids
- Gradually reintroduce them
- Full bass = DROP!

**Reducing energy:**
- Slowly cut highs for a darker vibe
- Remove bass to "deflate" the track

Master DJs constantly adjust EQ throughout their sets.`,
        tips: ['Watch the dance floor - are people engaging?', 'Subtle EQ moves keep the mix interesting']
      },
      {
        title: 'Practice: EQ Transition',
        content: `Try this comprehensive EQ transition:

1. Track A playing, Track B ready (beatmatched)
2. Cut ALL EQ on Track B
3. Start Track B playing (audience can't hear it)
4. Over 16 bars, gradually swap each frequency
5. End with Track B full and Track A cut

Focus on smooth, gradual knob movements!`,
        tips: ['Record your practice to hear the transitions', 'Try different swap orders to find your style']
      }
    ],
    quiz: [
      {
        question: 'In a full frequency swap, what\'s typically swapped first?',
        options: ['LOW (bass)', 'MID', 'HI (highs)', 'All at once'],
        correctAnswer: 2,
        explanation: 'Typically HI frequencies are swapped first because they\'re less noticeable than bass. This lets the incoming track blend in subtly before the bass swap.'
      },
      {
        question: 'How can you simulate a high-pass filter using EQ knobs?',
        options: ['Boost all EQ knobs', 'Cut LOW, then MID - leaving only HI', 'Turn all knobs to center', 'Only adjust the HI knob'],
        correctAnswer: 1,
        explanation: 'By cutting the LOW first, then the MID, you progressively remove lower frequencies leaving only the highs - simulating a high-pass filter sweep using just your EQ knobs.'
      }
    ]
  },
  {
    id: 8,
    title: 'Effects & FX',
    description: 'Add creative flair with built-in effects',
    category: 'Creative Techniques',
    xp: 200,
    steps: [
      {
        title: 'Introduction to Beat FX',
        content: `Your DDJ-FLX4 includes powerful **Beat FX** (beat-synchronized effects):

**Available effects:**
- **Echo**: Repeating delays synced to the beat
- **Reverb**: Spacious, room-like ambience
- **Flanger**: Jet-like swooshing sound
- **Filter**: Low-pass/high-pass sweeps
- **And more...**

Effects add excitement and creativity to your mixes!`,
        image: 'fx-section.jpg',
        highlightParts: ['fx-section'],
        tips: ['Less is more - don\'t overuse effects', 'Effects work best at specific moments']
      },
      {
        title: 'Using Echo',
        content: `**Echo** is one of the most useful effects:

**How it works:**
- Repeats the audio at beat intervals
- Creates "delay trails" that sync with the music

**Great uses:**
- End of phrases - let vocals echo out
- Transitions - echo the outgoing track
- Breakdowns - add atmosphere

**Controls:**
- Beat selector: 1/4, 1/2, 1 beat echo timing
- Level/Depth: Amount of echo`,
        tips: ['1-beat echo is great for vocals', 'Release the effect before the drop for impact']
      },
      {
        title: 'Using Reverb',
        content: `**Reverb** adds space and atmosphere:

**How it works:**
- Creates the sound of a room/hall
- Sustains and "washes out" the sound

**Great uses:**
- Breakdowns - create a distant, ethereal feel
- Before drops - add tension
- Transitions - blend tracks smoothly

**Tip:** Reverb + cut EQ = dramatic filter-like effect`,
        tips: ['Heavy reverb can muddy your mix', 'Cut the reverb before busy sections']
      },
      {
        title: 'Using Flanger',
        content: `**Flanger** creates a sweeping, jet-like sound:

**How it works:**
- Creates a "comb filter" effect
- Swooshes up and down through frequencies

**Great uses:**
- Buildups - increase tension
- Transitions - add movement
- Brief moments - just a touch of flavor

**Warning:** Flanger is very noticeable - use sparingly!`,
        tips: ['A short flanger sweep can be very effective', 'Try applying it to just one deck']
      },
      {
        title: 'Effect Timing',
        content: `WHEN you apply effects matters as much as WHICH effect:

**Best moments for effects:**
- **Phrase endings**: Echo the last beat
- **Buildups**: Filter or reverb to create tension
- **Drops**: Brief effect right before the drop
- **Transitions**: Any effect to smooth the blend

**Avoid:**
- Effects during drops (too busy)
- Effects during vocals (distracting)
- Constant effects (fatiguing)`,
        tips: ['Watch pro DJs to see their timing', 'Practice timing effects to the music structure']
      },
      {
        title: 'Smart CFX Deep Dive',
        content: `Let's explore the DDJ-FLX4's **Smart CFX** in detail for creative effects!

**How Smart CFX differs from Beat FX:**
- Beat FX: Select effect → adjust depth → toggle on/off
- Smart CFX: One knob controls everything - just turn it!

**Smart CFX is per-channel:**
- Each channel has its own Smart CFX knob
- Apply different effects to each deck simultaneously
- Great for layered effect textures

**Practical uses during a set:**
1. **Transitions**: Slowly turn Smart CFX on the outgoing track for a filtered exit
2. **Builds**: Use the Noise effect to build energy before a drop
3. **Breakdowns**: Apply subtle Dub Echo during calm sections
4. **Live remixing**: Combine Smart CFX with EQ cuts for unique sounds

**Tip:** Smart CFX and Beat FX can be used simultaneously for complex effect chains!`,
        tips: ['Smart CFX is the quickest way to add effects live', 'Return the knob to center to instantly kill the effect']
      },
      {
        title: 'MERGE FX in Practice',
        content: `Let's practice using **MERGE FX** for transitions!

**Step-by-step MERGE FX transition:**
1. Have Track A playing and Track B cued up and beatmatched
2. Select your preferred MERGE FX preset
3. When you're ready to transition, press the **MERGE FX button**
4. The effect builds on Track A
5. At the peak moment, **release** the button
6. Track B starts playing - the transition is complete!

**Customizing MERGE FX:**
- Open rekordbox Preferences > Controller > MERGE FX
- Choose which effects are in the chain
- Adjust the intensity and duration
- Save custom presets for different genres

**When to use MERGE FX vs manual transitions:**
- MERGE FX: Quick genre changes, party sets, energy shifts
- Manual: Subtle blends, long mixes, technical sets`,
        tips: ['Practice the timing of the release - it makes or breaks the transition', 'MERGE FX works great combined with hot cues for dramatic drops']
      },
      {
        title: 'Jog Cutter',
        content: `The **Jog Cutter** feature turns your jog wheel into a scratch performance tool!

**What Jog Cutter does:**
- Creates scratch-like effects by moving the jog wheel
- Automatically cuts the audio in rhythm
- No turntablist skills required!

**How to use:**
1. Enable Jog Cutter mode (check rekordbox settings)
2. Touch and move the jog wheel platter
3. The controller automatically creates rhythmic cut patterns
4. Combine with crossfader movements for more expression

**Creative applications:**
- Add scratch-style fills during transitions
- Create stutter effects on vocals
- Add percussive elements to builds
- Perform "scratches" without years of practice!`,
        tips: ['Jog Cutter is great for hip-hop and bass music styles', 'Practice with the track paused first to hear the effect clearly']
      },
      {
        title: 'Practice: Effect Basics',
        content: `Try these effect exercises:

**Exercise 1: Echo Out**
1. Play a track
2. At the end of a phrase, turn on Echo
3. Listen to the echo tail
4. Turn off before the next section

**Exercise 2: Reverb Buildup**
1. Before a drop, turn on Reverb
2. Also cut some EQ for more drama
3. Cut both right at the drop

**Exercise 3: Transition Effect**
1. During a transition, add Echo to outgoing track
2. Let it echo out as new track takes over

**Exercise 4: Smart CFX Practice**
1. Play a track and slowly turn the Smart CFX knob right
2. Listen to the effect build
3. Return to center
4. Now try turning left - different effect!

**Exercise 5: MERGE FX Transition**
1. Beatmatch two tracks
2. Press and hold MERGE FX
3. Feel the build
4. Release at a phrase boundary!`,
        tips: ['Record yourself and listen back critically', 'Develop your own effect style over time', 'Try combining Smart CFX with Beat FX for layered effects']
      }
    ],
    quiz: [
      {
        question: 'When is the best time to use effects?',
        options: ['Constantly throughout the set', 'At phrase endings, buildups, and transitions', 'Only during drops', 'Never - they\'re unprofessional'],
        correctAnswer: 1,
        explanation: 'Effects work best at strategic moments like phrase endings, buildups, and transitions. Using them constantly is fatiguing, and during busy sections (like drops) they can clutter the mix.'
      },
      {
        question: 'What makes Smart CFX different from traditional Beat FX?',
        options: ['Smart CFX is louder', 'Smart CFX uses one knob to control the entire effect with left/right directions', 'Smart CFX only works on Deck 1', 'There is no difference'],
        correctAnswer: 1,
        explanation: 'Smart CFX simplifies effect control to a single knob per channel - turn left for one effect, right for another. Beat FX requires selecting an effect, adjusting depth, and toggling on/off separately.'
      },
      {
        question: 'What does Jog Cutter create?',
        options: ['Tempo changes', 'Automatic scratch-like rhythmic effects using the jog wheel', 'Loop extensions', 'Key changes'],
        correctAnswer: 1,
        explanation: 'Jog Cutter creates automatic scratch-like and rhythmic cut effects when you move the jog wheel, making it easy to add turntablist-style fills without advanced scratch skills.'
      }
    ]
  },
  {
    id: 9,
    title: 'Hot Cues & Loops',
    description: 'Master hot cues and loops for creative mixing',
    category: 'Creative Techniques',
    xp: 250,
    steps: [
      {
        title: 'Understanding Hot Cues',
        content: `**Hot Cues** are saved points in your track that you can jump to instantly:

**What makes them powerful:**
- Jump to ANY point in the track instantly
- Up to 8 hot cues per track
- Saved in rekordbox (persistent)
- Each pad = one hot cue

**Uses:**
- Jump to the drop
- Skip intros
- Create remixes on the fly`,
        image: 'performance-pads.jpg',
        highlightParts: ['performance-pads'],
        tips: ['Set hot cues during track preparation', 'Color-code your hot cues for quick recognition']
      },
      {
        title: 'Setting Hot Cues',
        content: `**To set a hot cue:**
1. Make sure you're in Hot Cue mode (press the mode button)
2. Play to your desired position
3. Press an unlit pad - hot cue is now set!

**To jump to a hot cue:**
- Just press the lit pad - instant jump!

**To delete a hot cue:**
- Hold SHIFT + press the pad

**Pro tip:** Set hot cues in rekordbox while preparing tracks.`,
        image: 'performance-pads.jpg',
        highlightParts: ['performance-pads'],
        tips: ['Pad 1 is often set at the drop', 'Set hot cues on downbeats for easier mixing']
      },
      {
        title: 'Hot Cue Strategies',
        content: `**Common hot cue placements:**
- **Pad 1**: Start of the intro
- **Pad 2**: First drop
- **Pad 3**: Breakdown
- **Pad 4**: Second drop
- **Pad 5-8**: Vocal parts, builds, outros

**Live performance uses:**
- Skip long intros when mixing
- Jump directly to the drop for energy
- Restart sections that the crowd loved`,
        tips: ['Develop a consistent system across all tracks', 'Different genres might need different strategies']
      },
      {
        title: 'Understanding Loops',
        content: `**Loops** repeat a section of music continuously:

**How they work:**
- Set a start point and end point
- Music repeats between these points
- Great for extending sections

**Beat Loops:**
- Instant loops of set lengths (1, 2, 4, 8 beats)
- Perfect for performance
- Press once to start, again to exit`,
        tips: ['Loops keep time with the beat grid', 'Use loops to extend a section while you prepare the next track']
      },
      {
        title: 'Creating Beat Loops',
        content: `**To create a beat loop:**
1. Switch to Beat Loop pad mode
2. While playing, press a pad:
   - Pad 1: 1/8 beat loop
   - Pad 2: 1/4 beat loop
   - Pad 3: 1/2 beat loop
   - Pad 4: 1 beat loop
   - etc.
3. Press same pad again to exit loop

**Beat loops are quantized** - they snap to the beat automatically!`,
        image: 'performance-pads.jpg',
        highlightParts: ['performance-pads'],
        tips: ['4 or 8 beat loops are most musical', 'Short loops (1/4 beat) create "stutter" effects']
      },
      {
        title: 'Loop Techniques',
        content: `**Creative loop uses:**

**Extend a section:**
- Drop a 4-bar loop during the outro
- Gives you time to beatmatch the next track

**Build tension:**
- Start with a long loop, then halve it repeatedly
- 8 beats → 4 beats → 2 beats → 1 beat → DROP!

**Create breakdowns:**
- Loop a calm section while cutting EQ
- Release the loop for the drop`,
        tips: ['Practice the "loop halving" buildup technique', 'Loops work great with effects']
      },
      {
        title: 'Practice: Hot Cues & Loops',
        content: `**Exercise 1: Set up a track with hot cues**
1. Load a track
2. Set hot cues at: intro, drop, breakdown, outro
3. Practice jumping between them

**Exercise 2: Loop extension**
1. Play a track toward the end
2. Create an 8-beat loop
3. While looping, load and beatmatch another track
4. Exit the loop when ready to transition

**Exercise 3: Tension build**
1. Create a 4-beat loop
2. Halve it every 4 bars (4→2→1→1/2)
3. Release on a drop!`,
        tips: ['These techniques take practice', 'Combine hot cues, loops, and effects for advanced performances']
      }
    ],
    quiz: [
      {
        question: 'What is the "loop halving" technique used for?',
        options: ['Making the track quieter', 'Building tension before a drop', 'Fixing beatmatching errors', 'Changing the key'],
        correctAnswer: 1,
        explanation: 'Loop halving (going from 8 to 4 to 2 to 1 beat loops) creates increasing tension as the repeated section gets shorter and more intense, perfect for building up to a drop.'
      },
      {
        question: 'How many hot cues can you set per track on the DDJ-FLX4?',
        options: ['4', '8', '16', 'Unlimited'],
        correctAnswer: 1,
        explanation: 'The DDJ-FLX4 has 8 performance pads, allowing you to set up to 8 hot cues per track. Each pad corresponds to one hot cue point that is saved in your DJ software.'
      },
      {
        question: 'What is a practical use for looping during a live set?',
        options: ['To make the track louder', 'To extend a section while preparing the next track', 'To change the key of the track', 'To add reverb'],
        correctAnswer: 1,
        explanation: 'Looping a section (like an outro or breakdown) gives you extra time to find, load, and beatmatch your next track without the current track ending.'
      }
    ]
  },
  {
    id: 10,
    title: 'Advanced Transitions',
    description: 'Learn professional-level mixing techniques',
    category: 'Advanced Mastery',
    xp: 300,
    steps: [
      {
        title: 'Beyond the Basics',
        content: `You've learned the fundamentals - now let's explore advanced transitions!

**What makes transitions "advanced":**
- Multiple techniques combined
- Creative use of effects and loops
- Energy manipulation
- Seamless key matching

These techniques separate good DJs from great ones!`,
        tips: ['Master the basics before attempting advanced techniques', 'Watch tutorials from professional DJs']
      },
      {
        title: 'The Double Drop',
        content: `**Double Drop:** Playing the drops of both tracks simultaneously!

**How to do it:**
1. Beatmatch both tracks perfectly
2. Cue both tracks just before their drops
3. Start them at the same moment
4. Both drops hit together = massive energy!

**Requirements:**
- Tracks must be in compatible keys
- Drops should complement each other
- Precise timing is crucial`,
        tips: ['This works best with tracks in the same or harmonically compatible keys', 'Practice getting the timing perfect']
      },
      {
        title: 'The Spinback',
        content: `**Spinback:** Dramatically stopping a track like a vinyl record!

**How to do it:**
1. At the right moment, quickly spin the jog wheel backward
2. The track will "scratch" to a stop
3. Immediately bring in the next track!

**When to use:**
- Genre changes
- Surprise moments
- Energy shifts

**Warning:** This is very noticeable - use it purposefully!`,
        image: 'jog-wheels.jpg',
        highlightParts: ['jog-wheels'],
        tips: ['Practice the spinback motion', 'Have the next track ready to play instantly']
      },
      {
        title: 'Tempo Riding',
        content: `**Tempo Riding:** Gradually changing the tempo throughout your set.

**Why do it:**
- Naturally build energy (speed up)
- Cool down the dance floor (slow down)
- Bridge between genres with different BPMs

**How:**
- Each new track is slightly faster/slower
- Change by 1-2 BPM per track
- 120 BPM → 130 BPM over 10 tracks = smooth ride up

**The crowd won't even notice!**`,
        tips: ['Plan your tempo journey in advance', 'Some software can show a "BPM history" to track your progress']
      },
      {
        title: 'MERGE FX Transitions',
        content: `**MERGE FX** takes your transitions to the next level with one-button professional effects!

**Advanced MERGE FX techniques:**

**The Genre Switch:**
1. Use MERGE FX to dramatically end one genre
2. While effects build, hot cue to the drop of a different genre
3. Release MERGE FX right on the new track's first beat

**The Fake-Out:**
1. Trigger MERGE FX as if transitioning
2. Instead of switching, release back to the SAME track
3. Great for building suspense on the dance floor!

**Combining with other techniques:**
- MERGE FX + Hot Cue = Instant drop transitions
- MERGE FX + Loop = Extended builds
- MERGE FX + EQ cut = Extra dramatic tension

**Pro tip:** Different MERGE FX presets suit different genres:
- "Cool" for house and techno
- "Break" for bass music and dubstep
- "Thump" for hip-hop and trap`,
        tips: ['Practice each MERGE FX preset to know their character', 'MERGE FX can rescue you if a manual transition goes wrong']
      },
      {
        title: 'Harmonic Mixing',
        content: `**Harmonic Mixing:** Mixing tracks that are in compatible musical keys.

**Why it matters:**
- Tracks sound musical together
- Avoids clashing dissonance
- Creates emotional journeys

**The Camelot Wheel:**
- Each key has a number (1-12) and letter (A or B)
- Compatible keys: same number, or +1/-1
- Example: 8A mixes well with 7A, 8A, 9A, and 8B

rekordbox shows the key of every analyzed track!`,
        tips: ['Learn the Camelot system', 'Use rekordbox key analysis to find compatible tracks']
      },
      {
        title: 'Practice: Advanced Techniques',
        content: `Try these advanced exercises:

**Exercise 1: Energy Build**
1. Start with a track at 125 BPM
2. Mix through 3-4 tracks, each 2-3 BPM faster
3. End around 135 BPM
4. Notice the energy difference!

**Exercise 2: Spinback Practice**
1. Play a track
2. At a phrase end, spin back
3. Instantly start the next track

**Exercise 3: Key Matching**
1. Note your playing track's key
2. Find a compatible key track
3. Mix them and hear how musical it sounds!`,
        tips: ['Advanced techniques take lots of practice', 'Record yourself and analyze what works']
      }
    ],
    quiz: [
      {
        question: 'What is "tempo riding"?',
        options: ['Playing as fast as possible', 'Gradually changing tempo throughout a set to build or reduce energy', 'Using SYNC exclusively', 'Playing at exactly 128 BPM'],
        correctAnswer: 1,
        explanation: 'Tempo riding is the technique of gradually increasing or decreasing the BPM over multiple tracks to build energy or cool down the dance floor naturally without the audience noticing.'
      },
      {
        question: 'In the Camelot wheel system, which keys are compatible with 8A?',
        options: ['Only 8A', '7A, 8A, 9A, and 8B', 'All keys', '1A through 12A'],
        correctAnswer: 1,
        explanation: 'In the Camelot system, compatible keys are the same number (8A), adjacent numbers (7A, 9A), and the same number with the other letter (8B). This gives you four compatible options for harmonic mixing.'
      },
      {
        question: 'What is a "double drop" transition?',
        options: ['Dropping the volume twice', 'Playing the drops of both tracks simultaneously', 'Using two effects at once', 'Loading two tracks at the same time'],
        correctAnswer: 1,
        explanation: 'A double drop is when you align and play the drops of both tracks at the same time for massive combined energy. It requires precise beatmatching and compatible keys.'
      }
    ]
  },
  {
    id: 11,
    title: 'Phrasing & Structure',
    description: 'Understand musical structure for perfect transitions',
    category: 'Advanced Mastery',
    xp: 300,
    steps: [
      {
        title: 'Music Structure 101',
        content: `Understanding **musical structure** makes you a much better DJ!

**Basic units:**
- **Beat**: Single count (1, 2, 3, 4)
- **Bar**: 4 beats
- **Phrase**: Usually 8 bars (32 beats)
- **Section**: Multiple phrases (intro, verse, chorus, etc.)

Most electronic music follows **32-bar phrases** for major changes.`,
        tips: ['Count along: 1-2-3-4, 2-2-3-4, 3-2-3-4...', 'Watch the waveform for visual phrase indicators']
      },
      {
        title: 'Common Song Structures',
        content: `**Typical electronic music structure:**

1. **Intro** (16-32 bars): Minimal elements, builds
2. **Buildup** (8-16 bars): Tension rises
3. **Drop** (32-64 bars): Main energy, full elements
4. **Breakdown** (16-32 bars): Energy reduction
5. **Second Drop** (32-64 bars): Return of energy
6. **Outro** (16-32 bars): Elements remove, fades

Transitions work best at **section boundaries**!`,
        tips: ['Different genres have different structures', 'Listen to tracks and identify their sections']
      },
      {
        title: 'Phrase Matching',
        content: `**Phrase Matching:** Starting your incoming track so its phrases align with the outgoing track.

**Why it matters:**
- Music has natural tension/release cycles
- Aligned phrases = musical transitions
- Misaligned = awkward moments

**How to do it:**
- Count the phrases of your playing track
- Start the new track at the beginning of a phrase
- Their structures will align naturally!`,
        tips: ['This is why DJs count bars', 'Practice counting until it becomes automatic']
      },
      {
        title: 'The 32-Beat Rule',
        content: `**The 32-Beat Rule:** Most transitions should start at a 32-beat interval.

**In practice:**
- Wait for the start of a new phrase (beat 1 of 32)
- Start your mix there
- The music will feel natural

**How to find beat 1:**
- Listen for new elements entering
- Watch for changes in the waveform
- Count up to 32, then reset`,
        tips: ['Modern music is very predictable structurally', 'The 32-beat rule works for 90% of electronic music']
      },
      {
        title: 'Reading Waveforms for Structure',
        content: `The waveform shows musical structure visually:

**Visual indicators:**
- **Thicker sections**: Drops (louder, more frequencies)
- **Thinner sections**: Breakdowns (quieter)
- **Repeating patterns**: Loops or stable sections
- **Color changes**: Frequency content changes

Learn to "read" the waveform to predict what's coming!`,
        tips: ['Zoom out to see the full track structure', 'Patterns repeat - once you see one, you\'ll know what\'s next']
      },
      {
        title: 'Practice: Counting Phrases',
        content: `**Exercise 1: Basic Counting**
1. Play any electronic track
2. Count: "1-2-3-4, 2-2-3-4, 3-2-3-4..."
3. Notice changes at 8 and 32 counts

**Exercise 2: Structure Mapping**
1. Listen to a track start to finish
2. Note when sections change (intro, drop, etc.)
3. Count how many bars each section is

**Exercise 3: Phrase-Matched Mix**
1. Count your playing track
2. At bar 25, start counting down
3. At bar 32, start your new track
4. Phrases should align!`,
        tips: ['Counting becomes automatic with practice', 'Use your free hand to tap along']
      }
    ],
    quiz: [
      {
        question: 'How many beats are typically in a phrase in electronic music?',
        options: ['8', '16', '32', '64'],
        correctAnswer: 2,
        explanation: 'Most electronic music uses 32-beat (8-bar) phrases as the fundamental structural unit. Major changes in the music typically happen at these boundaries.'
      },
      {
        question: 'Which section of a typical electronic track is best for starting a transition?',
        options: ['The drop (maximum energy)', 'The intro or outro (minimal elements)', 'The breakdown only', 'Any random point'],
        correctAnswer: 1,
        explanation: 'Intros and outros are designed for mixing - they have minimal elements that won\'t clash with the other track. Breakdowns can also work, but intros/outros are the most natural transition points.'
      }
    ]
  },
  {
    id: 12,
    title: 'Final Challenge',
    description: 'Put everything together in a comprehensive DJ challenge',
    category: 'Advanced Mastery',
    xp: 1000,
    steps: [
      {
        title: 'The Final Challenge',
        content: `Congratulations on reaching the final lesson!

**Your challenge:** Create a 15-minute mini-set that demonstrates all your skills.

**Requirements:**
- Minimum 4 tracks
- At least 3 different transition techniques
- Use of EQ, effects, and hot cues
- Proper phrasing and structure

This is your graduation project!`,
        tips: ['Plan your set before recording', 'Choose tracks that flow well together']
      },
      {
        title: 'Challenge Part 1: Track Selection',
        content: `**Step 1: Choose your tracks**

**Consider:**
- BPM compatibility (within 5-10 BPM range)
- Key compatibility (use Camelot wheel)
- Energy flow (build up, peak, cool down?)
- Mix points (where will you transition?)

**Prepare:**
- Set hot cues on all tracks
- Know each track's structure
- Plan your transition points`,
        tips: ['Quality over quantity - choose tracks you know well', 'Write down your set order']
      },
      {
        title: 'Challenge Part 2: The Mix',
        content: `**Step 2: Execute your mix**

**Requirements for each transition:**
1. Proper beatmatching
2. EQ management (no clashing frequencies)
3. Smooth volume control
4. Appropriate timing (phrase-matched)

**Use at least ONE of each:**
- Basic fade transition
- EQ swap transition
- Creative transition (effects, loops, hot cues)

Record your set!`,
        tips: ['It\'s okay to restart if something goes wrong', 'Focus on clean execution over complexity']
      },
      {
        title: 'Challenge Part 3: Self-Evaluation',
        content: `**Step 3: Listen back critically**

**Check for:**
- [ ] Were beats aligned throughout?
- [ ] Were transitions smooth?
- [ ] Did energy flow naturally?
- [ ] Were there any clashing frequencies?
- [ ] Did you use techniques from this course?

**Be honest:** What went well? What needs work?

Every DJ is constantly improving!`,
        tips: ['Take notes as you listen', 'Don\'t be too hard on yourself - learning is a process']
      },
      {
        title: 'Graduation & Next Steps',
        content: `**You did it!** You've completed the DDJ-FLX4 Master Trainer!

**What you've learned:**
- Controller layout and functions
- Track loading and playback
- Volume, EQ, and mixing
- Beatmatching and transitions
- Effects, hot cues, and loops
- Musical structure and phrasing
- Advanced techniques

**Your DJ journey continues:**
- Practice regularly
- Record and analyze your sets
- Explore new genres and techniques
- Connect with other DJs
- Play for friends, then bigger audiences!`,
        tips: ['The best DJs never stop learning', 'Play music you love - your passion shows']
      },
      {
        title: 'Recording Your Mix',
        content: `**Document your progress by recording your sets!**

**Recording in rekordbox:**
1. Click the **REC** button in the rekordbox interface
2. Choose your recording quality (WAV for best, MP3 for smaller files)
3. Press Play and start your mix
4. Press REC again to stop when finished
5. Find your recording in rekordbox's Recording panel

**Using PC Master Out (DDJ-FLX4 feature):**
- The DDJ-FLX4 routes master audio back to your computer via USB
- Use any recording software (Audacity, OBS, etc.)
- Great for live streaming to Twitch, YouTube, or Mixcloud

**Why record yourself:**
- Hear mistakes you didn't notice while mixing
- Track your improvement over time
- Share your mixes with friends and online
- Build a portfolio for potential gigs

**Sharing platforms:**
- **Mixcloud**: Specifically for DJ mixes (handles licensing)
- **SoundCloud**: Popular for DJ mixes and original music
- **YouTube**: Great for video + audio sets`,
        tips: ['Record every practice session - storage is cheap!', 'Listen back the next day with fresh ears', 'Compare your latest recording to one from a month ago to see your growth']
      },
      {
        title: 'Resources & Community',
        content: `**Continue learning:**

**Online resources:**
- YouTube DJ tutorials
- DJ forums and communities
- rekordbox tutorials on Pioneer's site
- r/Beatmatch on Reddit (beginner-friendly)
- DJ TechTools articles and tutorials

**Practice ideas:**
- Themed mixes (genres, eras, moods)
- Mashups and edits
- Live streaming practice sessions
- B2B (back-to-back) with a friend
- Genre challenges - mix genres you don't usually play

**DDJ-FLX4 specific resources:**
- Pioneer DJ support page for firmware updates
- rekordbox community forums
- FLX4 tutorial videos on Pioneer DJ's YouTube

**Building your DJ career:**
- Start with house parties and small gatherings
- Create an online presence with recorded mixes
- Network with other DJs and promoters
- Consider open deck nights at local venues

**Remember:** Every legendary DJ started exactly where you are now.

**Now get out there and make people dance!**`,
        tips: ['Join local DJ communities', 'Consider DJ software courses for more advanced features', 'Keep your DDJ-FLX4 firmware updated for the latest features']
      }
    ],
    quiz: [
      {
        question: 'What\'s the most important thing for a successful DJ performance?',
        options: ['Having the most expensive equipment', 'Playing only popular tracks', 'Practice, preparation, and reading your audience', 'Using as many effects as possible'],
        correctAnswer: 2,
        explanation: 'The most important aspects of DJing are practice (to build skills), preparation (knowing your tracks and planning sets), and reading your audience (adapting to what works for them).'
      },
      {
        question: 'After completing this course, what should you do?',
        options: ['Stop practicing', 'Buy more equipment immediately', 'Continue practicing, record sets, and keep learning', 'Only play for large crowds'],
        correctAnswer: 2,
        explanation: 'Learning to DJ is a continuous journey. Continue practicing regularly, record your sets to identify areas for improvement, and keep exploring new techniques and music.'
      }
    ]
  }
];
