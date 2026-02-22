import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Setup.css';

type Platform = 'windows' | 'mac' | 'linux';

export const Setup = () => {
  const [platform, setPlatform] = useState<Platform>('windows');

  const steps = {
    windows: [
      {
        title: 'Download rekordbox',
        content: 'Visit the Pioneer DJ website and download the latest version of rekordbox. Create a free Pioneer DJ account if you don\'t have one.',
        link: 'https://rekordbox.com/en/download/'
      },
      {
        title: 'Install rekordbox',
        content: 'Run the downloaded installer and follow the on-screen instructions. Accept the license agreement and choose your installation location.',
      },
      {
        title: 'Install DDJ-FLX4 Driver',
        content: 'Download and install the DDJ-FLX4 driver from Pioneer DJ\'s support page. This ensures your controller communicates properly with your computer.',
        link: 'https://www.pioneerdj.com/en/support/software/ddj-flx4/'
      },
      {
        title: 'Connect Your Controller',
        content: 'Connect the DDJ-FLX4 to your computer using the included USB cable. Make sure to use a USB port directly on your computer, not through a hub.',
      },
      {
        title: 'Launch rekordbox',
        content: 'Open rekordbox. It should automatically detect your DDJ-FLX4. You\'ll see the controller name in the audio settings.',
      },
      {
        title: 'Configure Audio',
        content: 'Go to Preferences > Audio and select "DDJ-FLX4" as your audio device. Set the sample rate to 44.1kHz or 48kHz for best performance.',
      },
      {
        title: 'Import Music',
        content: 'Drag and drop music files or folders into rekordbox\'s Collection. The software will analyze your tracks for BPM, key, and waveform data.',
      },
      {
        title: 'Test Your Setup',
        content: 'Load a track to a deck and press play! Make sure sound comes through your speakers or headphones. Adjust the master volume if needed.',
      },
      {
        title: 'Update Firmware',
        content: 'Check for DDJ-FLX4 firmware updates on Pioneer DJ\'s support page. Firmware updates can add new features and fix bugs. Follow the updater tool instructions carefully.',
        link: 'https://www.pioneerdj.com/en/support/software/ddj-flx4/'
      },
      {
        title: 'Pair Bluetooth (Optional)',
        content: 'To use the Bluetooth input, press and hold the Bluetooth button on the back of the DDJ-FLX4 until the LED flashes. Then find "DDJ-FLX4" in your phone\'s Bluetooth settings and connect.',
      }
    ],
    mac: [
      {
        title: 'Download rekordbox',
        content: 'Visit the Pioneer DJ website and download the macOS version of rekordbox. Create a free Pioneer DJ account if you don\'t have one.',
        link: 'https://rekordbox.com/en/download/'
      },
      {
        title: 'Install rekordbox',
        content: 'Open the downloaded DMG file and drag rekordbox to your Applications folder. You may need to allow the app in System Preferences > Security.',
      },
      {
        title: 'No Driver Needed',
        content: 'Great news! macOS doesn\'t require a separate driver for the DDJ-FLX4. The controller works out of the box.',
      },
      {
        title: 'Connect Your Controller',
        content: 'Connect the DDJ-FLX4 to your Mac using the included USB cable. If using USB-C, use a quality USB-C to USB-A adapter.',
      },
      {
        title: 'Launch rekordbox',
        content: 'Open rekordbox from your Applications folder. Grant any permissions it requests for microphone or audio access.',
      },
      {
        title: 'Configure Audio',
        content: 'Go to Preferences > Audio and select "DDJ-FLX4" as your audio device. Ensure the output channels are correctly assigned.',
      },
      {
        title: 'Import Music',
        content: 'Drag and drop music files or import from Apple Music. rekordbox will analyze your tracks automatically.',
      },
      {
        title: 'Test Your Setup',
        content: 'Load a track and hit play! If you don\'t hear sound, check that your Mac\'s audio output is set to the DDJ-FLX4 or your speakers.',
      },
      {
        title: 'Update Firmware',
        content: 'Check for DDJ-FLX4 firmware updates on Pioneer DJ\'s support page. The macOS updater tool will guide you through the process.',
        link: 'https://www.pioneerdj.com/en/support/software/ddj-flx4/'
      },
      {
        title: 'Pair Bluetooth (Optional)',
        content: 'Press and hold the Bluetooth button on the back of the DDJ-FLX4 until the LED flashes. Open System Settings > Bluetooth on your Mac and connect to "DDJ-FLX4".',
      }
    ],
    linux: [
      {
        title: 'Important Note',
        content: 'rekordbox doesn\'t officially support Linux. However, you can use alternatives like Mixxx, which is free and open-source.',
      },
      {
        title: 'Install Mixxx',
        content: 'Install Mixxx from your distribution\'s package manager or download from the official website. It supports the DDJ-FLX4.',
        link: 'https://mixxx.org/download/'
      },
      {
        title: 'Connect Your Controller',
        content: 'Connect the DDJ-FLX4 via USB. Linux should recognize it as a class-compliant USB audio device.',
      },
      {
        title: 'Configure Mixxx',
        content: 'Open Mixxx preferences and select the DDJ-FLX4 as your controller. You may need to download or create a mapping file.',
      },
      {
        title: 'Set Up Audio',
        content: 'Configure the audio output in Mixxx preferences. Select the DDJ-FLX4 for master output or route through JACK/PulseAudio.',
      },
      {
        title: 'Import Music',
        content: 'Add your music folders to Mixxx\'s library. The software will scan and analyze your tracks.',
      },
      {
        title: 'Test Your Setup',
        content: 'Load a track and test all the controls. Refer to Mixxx documentation for DDJ-FLX4-specific features.',
      }
    ]
  };

  return (
    <div className="page setup-page">
      <div className="container">
        <div className="setup-header">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
          </Link>
          <h1>Setup Guide</h1>
          <p>Get your DDJ-FLX4 ready to use</p>
        </div>

        <div className="platform-tabs">
          <button
            className={`platform-tab ${platform === 'windows' ? 'active' : ''}`}
            onClick={() => setPlatform('windows')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
            </svg>
            Windows
          </button>
          <button
            className={`platform-tab ${platform === 'mac' ? 'active' : ''}`}
            onClick={() => setPlatform('mac')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            macOS
          </button>
          <button
            className={`platform-tab ${platform === 'linux' ? 'active' : ''}`}
            onClick={() => setPlatform('linux')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.504 0c-.155 0-.311.001-.465.003-.653.014-1.304.087-1.936.223-.636.138-1.25.34-1.834.604-.585.265-1.137.594-1.638.981a7.13 7.13 0 0 0-1.336 1.354c-.389.5-.726 1.055-.988 1.648-.263.593-.461 1.22-.589 1.859-.13.64-.195 1.298-.195 1.961 0 .223.004.447.012.671-.065 1.215-.08 2.431-.046 3.647.02.698.06 1.396.118 2.093.059.697.136 1.394.231 2.088.095.694.208 1.385.339 2.073.262 1.374.627 2.719 1.088 4.022.23.652.495 1.289.792 1.908.298.619.629 1.218.993 1.796.364.577.762 1.132 1.191 1.66.43.527.891 1.027 1.379 1.496.489.47 1.006.908 1.549 1.313.543.404 1.113.773 1.705 1.103.592.33 1.208.621 1.841.871.634.25 1.287.459 1.954.624.668.166 1.35.289 2.041.368.691.078 1.39.113 2.092.104.703-.009 1.405-.063 2.1-.16.696-.098 1.383-.24 2.057-.426a14.04 14.04 0 0 0 1.966-.679c.633-.27 1.245-.59 1.833-.955.587-.365 1.15-.775 1.683-1.227a11.2 11.2 0 0 0 1.457-1.473c.437-.536.838-1.107 1.198-1.706.36-.6.678-1.226.952-1.872.274-.647.505-1.314.69-1.995.186-.681.327-1.377.422-2.08.095-.703.144-1.413.148-2.125.004-.712-.038-1.424-.125-2.131a16.3 16.3 0 0 0-.375-2.088 18.5 18.5 0 0 0-.626-2.022c-.247-.66-.54-1.302-.878-1.918a11.8 11.8 0 0 0-1.135-1.764 10.3 10.3 0 0 0-1.401-1.544c-.515-.467-1.073-.888-1.667-1.258-.593-.37-1.222-.69-1.878-.956-.656-.266-1.34-.479-2.042-.636-.701-.157-1.42-.258-2.148-.302-.728-.044-1.462-.03-2.192.041-.73.071-1.452.2-2.157.385-.706.185-1.394.427-2.057.722-.663.295-1.299.645-1.9 1.044-.6.4-1.163.85-1.68 1.346-.517.495-.987 1.036-1.403 1.614-.416.579-.78 1.195-1.085 1.841-.306.646-.554 1.321-.742 2.015-.188.693-.315 1.404-.382 2.123-.067.719-.073 1.444-.019 2.167.054.722.17 1.44.346 2.141.175.7.41 1.385.7 2.044.29.66.635 1.293 1.03 1.891.395.598.84 1.16 1.329 1.68a10.8 10.8 0 0 0 1.606 1.428" />
            </svg>
            Linux
          </button>
        </div>

        <div className="setup-steps">
          {steps[platform].map((step, index) => (
            <motion.div
              key={`${platform}-${index}`}
              className="setup-step card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="step-number">{index + 1}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.content}</p>
                {step.link && (
                  <a href={step.link} target="_blank" rel="noopener noreferrer" className="step-link">
                    Visit Link
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="setup-footer glass">
          <div className="footer-content">
            <h3>Ready to Start Learning?</h3>
            <p>Once your controller is set up, begin your DJ journey!</p>
            <Link to="/lesson/1" className="btn btn-primary">
              Start First Lesson
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
