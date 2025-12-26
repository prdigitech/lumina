const DUMMY_BOOKS = [
  // Children's Books
  { id: 'CH-001', name: 'The Little Explorer', author: 'Alice Wonderland', genre: 'Adventure', language: 'English', isTranslated: false, isChildren: true, subject: 'Literature' },
  { id: 'CH-002', name: 'Moonlight Stories', author: 'Bob Builder', genre: 'Bedtime', language: 'English', isTranslated: false, isChildren: true, subject: 'Literature' },
  { id: 'CH-003', name: 'Curiosity Cat', author: 'Cathy Meow', genre: 'Educational', language: 'English', isTranslated: true, isChildren: true, subject: 'Science' },
  { id: 'CH-004', name: 'Dragon Wings', author: 'David Fire', genre: 'Fantasy', language: 'English', isTranslated: false, isChildren: true, subject: 'Fantasy' },
  { id: 'CH-005', name: 'Forest Friends', author: 'Emma Green', genre: 'Nature', language: 'Spanish', isTranslated: true, isChildren: true, subject: 'Nature' },
  { id: 'CH-006', name: 'Robot Rover', author: 'Frank Tech', genre: 'Sci-Fi', language: 'English', isTranslated: false, isChildren: true, subject: 'Science' },
  { id: 'CH-007', name: 'Alphabet Soup', author: 'Gina Read', genre: 'Learning', language: 'French', isTranslated: true, isChildren: true, subject: 'Education' },
  { id: 'CH-008', name: 'Happy Hippo', author: 'Harry Laugh', genre: 'Humor', language: 'English', isTranslated: false, isChildren: true, subject: 'Humor' },
  { id: 'CH-009', name: 'Ice Cream Island', author: 'Ivy Sweet', genre: 'Adventure', language: 'English', isTranslated: false, isChildren: true, subject: 'Adventure' },
  { id: 'CH-010', name: 'Jungle Jam', author: 'Jack Drum', genre: 'Music', language: 'Spanish', isTranslated: true, isChildren: true, subject: 'Music' },

  // Translated Books
  { id: 'TR-001', name: 'The Wind in the Reeds', author: 'Kenji Sato', genre: 'Poetry', language: 'Japanese', isTranslated: true, isChildren: false, subject: 'Literature' },
  { id: 'TR-002', name: 'Beyond the Alps', author: 'Maria Rossi', genre: 'Biography', language: 'Italian', isTranslated: true, isChildren: false, subject: 'History' },
  { id: 'TR-003', name: 'Arctic Echoes', author: 'Nils Berg', genre: 'Thriller', language: 'Swedish', isTranslated: true, isChildren: false, subject: 'Fiction' },
  { id: 'TR-004', name: 'Saharan Sands', author: 'Omar Sharif', genre: 'History', language: 'Arabic', isTranslated: true, isChildren: false, subject: 'History' },
  { id: 'TR-005', name: 'Parisian Nights', author: 'Pierre Luc', genre: 'Romance', language: 'French', isTranslated: true, isChildren: false, subject: 'Fiction' },
  { id: 'TR-006', name: 'Amazon Spirit', author: 'Rosa Silva', genre: 'Environment', language: 'Portuguese', isTranslated: true, isChildren: false, subject: 'Science' },
  { id: 'TR-007', name: 'Berlin Walls', author: 'Stefan Zweig', genre: 'Politics', language: 'German', isTranslated: true, isChildren: false, subject: 'Politics' },
  { id: 'TR-008', name: 'Madrid Mornings', author: 'Tomas Ortiz', genre: 'Travel', language: 'Spanish', isTranslated: true, isChildren: false, subject: 'Travel' },
  { id: 'TR-009', name: 'Beijing Tales', author: 'Wang Wei', genre: 'Folklore', language: 'Chinese', isTranslated: true, isChildren: false, subject: 'History' },
  { id: 'TR-010', name: 'Moscow Winter', author: 'Yuri Gagarin', genre: 'Memoir', language: 'Russian', isTranslated: true, isChildren: false, subject: 'History' },

  // Subject: Science & Tech
  { id: 'ST-001', name: 'Quantum Leap', author: 'Stephen Hawking', genre: 'Physics', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-002', name: 'Genetics Today', author: 'Jane Watson', genre: 'Biology', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-003', name: 'AI Horizons', author: 'Alan Turing', genre: 'Technology', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-004', name: 'Space Explorer', author: 'Neil Strong', genre: 'Astronomy', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-005', name: 'Code Masters', author: 'Grace Hopper', genre: 'Computing', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-006', name: 'Chemistry Magic', author: 'Marie Curie', genre: 'Chemistry', language: 'French', isTranslated: true, isChildren: false, subject: 'Science' },
  { id: 'ST-007', name: 'Robot Future', author: 'Isaac Asimov', genre: 'Robotics', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-008', name: 'Electric World', author: 'Nikola Tesla', genre: 'Engineering', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-009', name: 'Deep Sea Life', author: 'Sylvia Earle', genre: 'Oceanography', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },
  { id: 'ST-010', name: 'Green Energy', author: 'Rachel Carson', genre: 'Ecology', language: 'English', isTranslated: false, isChildren: false, subject: 'Science' },

  // Subject: History
  { id: 'HI-001', name: 'Ancient Empires', author: 'Herodotus', genre: 'History', language: 'English', isTranslated: true, isChildren: false, subject: 'History' },
  { id: 'HI-002', name: 'Medieval Life', author: 'Barbara Tuchman', genre: 'History', language: 'English', isTranslated: false, isChildren: false, subject: 'History' },
  { id: 'HI-003', name: 'World War II', author: 'Winston Churchill', genre: 'History', language: 'English', isTranslated: false, isChildren: false, subject: 'History' },
  { id: 'HI-004', name: 'Renaissance Art', author: 'Vasari', genre: 'History', language: 'Italian', isTranslated: true, isChildren: false, subject: 'History' },
  { id: 'HI-005', name: 'Modern Times', author: 'Paul Johnson', genre: 'History', language: 'English', isTranslated: false, isChildren: false, subject: 'History' },
  { id: 'HI-006', name: 'Guns & Steel', author: 'Jared Diamond', genre: 'Anthropology', language: 'English', isTranslated: false, isChildren: false, subject: 'History' },
  { id: 'HI-007', name: 'Silk Roads', author: 'Peter Frankopan', genre: 'History', language: 'English', isTranslated: false, isChildren: false, subject: 'History' },
  { id: 'HI-008', name: 'Samurai Codes', author: 'Inazo Nitobe', genre: 'History', language: 'Japanese', isTranslated: true, isChildren: false, subject: 'History' },
  { id: 'HI-009', name: 'Pyramids Rise', author: 'Zahi Hawass', genre: 'History', language: 'English', isTranslated: false, isChildren: false, subject: 'History' },
  { id: 'HI-010', name: 'The Great Game', author: 'Peter Hopkirk', genre: 'History', language: 'English', isTranslated: false, isChildren: false, subject: 'History' },

  // General Fiction/Language Focus
  { id: 'LF-001', name: 'The Old Man', author: 'Ernest Hemingway', genre: 'Classic', language: 'English', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-002', name: 'Don Quixote', author: 'Cervantes', genre: 'Classic', language: 'Spanish', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-003', name: 'The Stranger', author: 'Albert Camus', genre: 'Philosophy', language: 'French', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-004', name: 'One Hundred Years', author: 'Gabriel Garcia Marquez', genre: 'Magic Realism', language: 'Spanish', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-005', name: 'Faust', author: 'Goethe', genre: 'Drama', language: 'German', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-006', name: 'The Brothers', author: 'Dostoevsky', genre: 'Classic', language: 'Russian', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-007', name: 'Divina Commedia', author: 'Dante Alighieri', genre: 'Epic', language: 'Italian', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-008', name: 'Metamorphosis', author: 'Franz Kafka', genre: 'Absurdist', language: 'German', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-009', name: 'The Iliad', author: 'Homer', genre: 'Epic', language: 'Greek', isTranslated: false, isChildren: false, subject: 'Literature' },
  { id: 'LF-010', name: 'Blindness', author: 'Jose Saramago', genre: 'Fiction', language: 'Portuguese', isTranslated: false, isChildren: false, subject: 'Literature' },

  // Variety Books
  { id: 'VB-001', name: 'Mindfulness', author: 'Thich Nhat Hanh', genre: 'Self-help', language: 'English', isTranslated: true, isChildren: false, subject: 'Philosophy' },
  { id: 'VB-002', name: 'Cooking Italy', author: 'Gennaro Contaldo', genre: 'Cooking', language: 'English', isTranslated: false, isChildren: false, subject: 'Lifestyle' },
  { id: 'VB-003', name: 'Photography 101', author: 'Ansel Adams', genre: 'Art', language: 'English', isTranslated: false, isChildren: false, subject: 'Art' },
  { id: 'VB-004', name: 'Chess Openings', author: 'Garry Kasparov', genre: 'Game', language: 'Russian', isTranslated: true, isChildren: false, subject: 'Hobbies' },
  { id: 'VB-005', name: 'Yoga Paths', author: 'B.K.S. Iyengar', genre: 'Health', language: 'English', isTranslated: false, isChildren: false, subject: 'Health' },
  { id: 'VB-006', name: 'Financial Freedom', author: 'Robert Kiyosaki', genre: 'Finance', language: 'English', isTranslated: false, isChildren: false, subject: 'Finance' },
  { id: 'VB-007', name: 'Starry Nights', author: 'Vincent Van Gogh', genre: 'Art', language: 'Dutch', isTranslated: true, isChildren: false, subject: 'Art' },
  { id: 'VB-008', name: 'The Art of War', author: 'Sun Tzu', genre: 'Strategy', language: 'Chinese', isTranslated: true, isChildren: false, subject: 'Strategy' },
  { id: 'VB-009', name: 'Sapiens', author: 'Yuval Noah Harari', genre: 'Anthropology', language: 'Hebrew', isTranslated: true, isChildren: false, subject: 'History' },
  { id: 'VB-010', name: 'Deep Work', author: 'Cal Newport', genre: 'Productivity', language: 'English', isTranslated: false, isChildren: false, subject: 'Psychology' },
];

const CATEGORIES = [
  { id: 'all', label: 'All Books' },
  { id: 'author', label: 'By Author' },
  { id: 'subject', label: 'By Subject' },
  { id: 'language', label: 'By Language' },
  { id: 'translated', label: 'Translated' },
  { id: 'children', label: 'Children' },
];
