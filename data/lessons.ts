export interface LessonStep {
  id: string;
  title: string;
  content: string;
  iconName: string;
  iconFamily: 'Ionicons' | 'MaterialIcons' | 'Feather' | 'MaterialCommunityIcons';
  type: 'info' | 'interactive' | 'quiz' | 'success';
  quizOptions?: { label: string; correct: boolean }[];
  interactivePrompt?: string;
}

export interface Lesson {
  id: string;
  title: string;
  steps: LessonStep[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  iconName: string;
  iconFamily: 'Ionicons' | 'MaterialIcons' | 'Feather' | 'MaterialCommunityIcons';
  estimatedMinutes: number;
  lessons: Lesson[];
}

export const modules: Module[] = [
  {
    id: 'phone-basics',
    title: 'Using Your Phone',
    description: '5 lessons about phone basics',
    iconName: 'phone-portrait-outline',
    iconFamily: 'Ionicons',
    estimatedMinutes: 15,
    lessons: [
      {
        id: 'what-is-button',
        title: 'What is a Button?',
        steps: [
          {
            id: 'step-1',
            title: 'What is a Button?',
            content: 'A button is something you can press on your screen. When you press it, something happens.',
            iconName: 'touch-app',
            iconFamily: 'MaterialIcons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Try Pressing a Button',
            content: 'Press the green button below to see what happens.',
            iconName: 'gesture-tap',
            iconFamily: 'MaterialCommunityIcons',
            type: 'interactive',
            interactivePrompt: 'Press the button!',
          },
          {
            id: 'step-3',
            title: 'Great Job!',
            content: 'You pressed a button! Buttons help you do things on your phone.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'understanding-icons',
        title: 'Understanding Icons',
        steps: [
          {
            id: 'step-1',
            title: 'What are Icons?',
            content: 'Icons are small pictures that represent actions. They help you find things quickly.',
            iconName: 'apps',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'The Home Icon',
            content: 'This house icon takes you to the main screen. It is called the Home button.',
            iconName: 'home',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Which is the Home icon?',
            content: 'Can you pick the icon that takes you home?',
            iconName: 'help-circle',
            iconFamily: 'Ionicons',
            type: 'quiz',
            quizOptions: [
              { label: 'House', correct: true },
              { label: 'Gear', correct: false },
            ],
          },
          {
            id: 'step-4',
            title: 'Well Done!',
            content: 'You can now recognize the Home icon. Icons make your phone easier to use.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'scrolling',
        title: 'Scrolling Safely',
        steps: [
          {
            id: 'step-1',
            title: 'What is Scrolling?',
            content: 'Scrolling means moving up and down on your screen to see more things.',
            iconName: 'swap-vertical',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'How to Scroll',
            content: 'Place your finger on the screen and slide it up to see what is below.',
            iconName: 'gesture-swipe-up',
            iconFamily: 'MaterialCommunityIcons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'You Learned to Scroll!',
            content: 'Scrolling helps you see all the information on a page. Take your time.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'typing-basics',
        title: 'Typing on Screen',
        steps: [
          {
            id: 'step-1',
            title: 'The Keyboard',
            content: 'When you tap a text area, a keyboard appears. You can type letters one at a time.',
            iconName: 'keypad-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Take Your Time',
            content: 'There is no rush. Type each letter carefully. You can always fix mistakes.',
            iconName: 'time-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Typing Complete!',
            content: 'You are ready to type messages and search for things on your phone.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'volume-brightness',
        title: 'Volume and Brightness',
        steps: [
          {
            id: 'step-1',
            title: 'Adjusting Volume',
            content: 'Use the buttons on the side of your phone to make sounds louder or softer.',
            iconName: 'volume-high',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Screen Brightness',
            content: 'If your screen is too dim or bright, you can change it in Settings.',
            iconName: 'sunny',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'All Done!',
            content: 'You can now control how your phone sounds and looks. Great progress!',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
    ],
  },
  {
    id: 'internet-basics',
    title: 'Internet Basics',
    description: '4 lessons about the internet',
    iconName: 'globe-outline',
    iconFamily: 'Ionicons',
    estimatedMinutes: 12,
    lessons: [
      {
        id: 'what-is-internet',
        title: 'What is the Internet?',
        steps: [
          {
            id: 'step-1',
            title: 'The Internet',
            content: 'The internet connects computers and phones around the world so they can share information.',
            iconName: 'globe-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Using the Internet',
            content: 'You use the internet to read news, watch videos, send messages, and much more.',
            iconName: 'library-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Good to Know!',
            content: 'The internet is a helpful tool. You are already using it right now!',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'web-browser',
        title: 'Using a Web Browser',
        steps: [
          {
            id: 'step-1',
            title: 'What is a Browser?',
            content: 'A browser is an app that lets you visit websites. Safari and Chrome are browsers.',
            iconName: 'compass-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'The Address Bar',
            content: 'The bar at the top of the browser is where you type a website address.',
            iconName: 'link-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Browser Basics Done!',
            content: 'You now know what a browser is and how to find the address bar.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'searching-online',
        title: 'Searching Online',
        steps: [
          {
            id: 'step-1',
            title: 'How to Search',
            content: 'Type what you want to find into the search bar. Use simple words.',
            iconName: 'search',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Reading Results',
            content: 'After searching, you will see a list of results. Tap the one that looks most helpful.',
            iconName: 'list-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Search Expert!',
            content: 'You can now search for anything online. Practice makes perfect.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'email-basics',
        title: 'Email Basics',
        steps: [
          {
            id: 'step-1',
            title: 'What is Email?',
            content: 'Email is like sending a letter, but through the internet. It arrives instantly.',
            iconName: 'mail-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Parts of an Email',
            content: 'Every email has a "To" field for the address, a "Subject" for the topic, and space to write.',
            iconName: 'create-outline',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Email Ready!',
            content: 'You understand the basics of email. Ask someone to help you send your first one.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
    ],
  },
  {
    id: 'online-safety',
    title: 'Staying Safe Online',
    description: '3 lessons about online safety',
    iconName: 'shield-checkmark-outline',
    iconFamily: 'Ionicons',
    estimatedMinutes: 10,
    lessons: [
      {
        id: 'passwords',
        title: 'What is a Password?',
        steps: [
          {
            id: 'step-1',
            title: 'Passwords Keep You Safe',
            content: 'A password is a secret word or phrase. It protects your accounts like a key protects your house.',
            iconName: 'lock-closed',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Good Passwords',
            content: 'A strong password is long and has letters, numbers, and symbols. Do not use your name or birthday.',
            iconName: 'key',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Which is safer?',
            content: 'Pick the stronger password:',
            iconName: 'help-circle',
            iconFamily: 'Ionicons',
            type: 'quiz',
            quizOptions: [
              { label: 'MyDog123', correct: false },
              { label: 'Sunset!Rain42$', correct: true },
            ],
          },
          {
            id: 'step-4',
            title: 'Password Pro!',
            content: 'Never share your password with anyone. Write it down and keep it somewhere safe.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'safe-links',
        title: 'Recognizing Safe Links',
        steps: [
          {
            id: 'step-1',
            title: 'What is a Link?',
            content: 'A link is text you can tap to go to another page. Some links are safe, and some are not.',
            iconName: 'link',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'Safe Links',
            content: 'Safe links come from websites you know and trust. Look for the lock icon in your browser.',
            iconName: 'shield-checkmark',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'Unsafe Links',
            content: 'Be careful with links from unknown people. If something feels wrong, do not tap it.',
            iconName: 'warning',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-4',
            title: 'Stay Safe!',
            content: 'When in doubt, ask someone you trust before tapping a link. You are learning to be safe!',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
      {
        id: 'personal-info',
        title: 'Protecting Your Info',
        steps: [
          {
            id: 'step-1',
            title: 'Personal Information',
            content: 'Your name, address, phone number, and birthday are personal. Be careful who you share them with.',
            iconName: 'person-circle',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-2',
            title: 'When to Share',
            content: 'Only share personal info on trusted websites. Look for the lock icon in your browser.',
            iconName: 'shield',
            iconFamily: 'Ionicons',
            type: 'info',
          },
          {
            id: 'step-3',
            title: 'You Are Protected!',
            content: 'You know how to keep your information safe. Always think before sharing online.',
            iconName: 'checkmark-circle',
            iconFamily: 'Ionicons',
            type: 'success',
          },
        ],
      },
    ],
  },
];
