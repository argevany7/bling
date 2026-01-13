export interface User {
    id: string;
    name: string;
    age: number;
    bio: string;
    photoUrls: string[];
    distance: string;
    interests: string[];
    status?: 'none' | 'blinged' | 'matched'; // New field for Radar features
}

export const MOCK_USERS: User[] = [
    {
        id: '1',
        name: 'Sarah',
        age: 24,
        bio: 'loves hiking and photography. Always looking for the next adventure! 📸 🏔️',
        photoUrls: [
            'https://images.unsplash.com/photo-1594751439417-6d60ed88775f?q=80&w=3024&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '2km away',
        interests: ['Photography', 'Hiking', 'Coffee'],
        status: 'none'
    },
    {
        id: '2',
        name: 'Mike',
        age: 28,
        bio: 'Musician and coffee enthusiast. Let’s grab a cup? ☕ 🎸',
        photoUrls: [
            'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '5km away',
        interests: ['Music', 'Concerts', 'Vinyl'],
        status: 'blinged' // Pre-set as blinged for testing
    },
    {
        id: '3',
        name: 'Emily',
        age: 22,
        bio: 'Art student. I paint what I feel. 🎨',
        photoUrls: [
            'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '1km away',
        interests: ['Art', 'Museums', 'Wine'],
        status: 'matched' // Pre-set as matched for testing
    },
    {
        id: '4',
        name: 'David',
        age: 26,
        bio: 'Tech entrepreneur. Building the future. 🚀',
        photoUrls: [
            'https://images.unsplash.com/photo-1581382575275-97901c2635b7?q=80&w=2568&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '8km away',
        interests: ['Tech', 'Startups', 'Coding'],
        status: 'none'
    },
    {
        id: '5',
        name: 'Jessica',
        age: 25,
        bio: 'Yoga instructor. Peace and love. 🧘‍♀️',
        photoUrls: [
            'https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=2459&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '3km away',
        interests: ['Yoga', 'Meditation', 'Vegan Food'],
        status: 'none'
    },
    {
        id: '6',
        name: 'Tom',
        age: 29,
        bio: 'Chef at a local bistro. I make the best pasta. 🍝',
        photoUrls: [
            'https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '4km away',
        interests: ['Cooking', 'Foodie', 'Travel'],
        status: 'none'
    },
    {
        id: '7',
        name: 'Olivia',
        age: 23,
        bio: 'Dance instructor by day, party animal by night 💃🎶',
        photoUrls: [
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2864&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '1.5km away',
        interests: ['Dancing', 'Nightlife', 'Fitness'],
        status: 'matched'
    },
    {
        id: '8',
        name: 'James',
        age: 27,
        bio: 'Software dev who actually goes outside sometimes 🌲💻',
        photoUrls: [
            'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2662&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=2848&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '6km away',
        interests: ['Coding', 'Gaming', 'Hiking'],
        status: 'blinged'
    },
    {
        id: '9',
        name: 'Sophia',
        age: 26,
        bio: 'Bookworm with a passion for travel. Currently reading: everything ✈️📚',
        photoUrls: [
            'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=2727&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=2786&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '3km away',
        interests: ['Reading', 'Travel', 'Coffee'],
        status: 'matched'
    },
    {
        id: '10',
        name: 'Alex',
        age: 30,
        bio: 'Gym bro who also does brunch. Balance is key 💪🥂',
        photoUrls: [
            'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '2km away',
        interests: ['Fitness', 'Brunch', 'Sports'],
        status: 'blinged'
    },
    {
        id: '11',
        name: 'Luna',
        age: 21,
        bio: 'Astrology enthusiast ✨ If you\'re a Virgo, swipe right 🌙',
        photoUrls: [
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '4km away',
        interests: ['Astrology', 'Crystals', 'Yoga'],
        status: 'matched'
    },
    {
        id: '12',
        name: 'Ryan',
        age: 28,
        bio: 'Photographer capturing moments. Let me take your picture 📷',
        photoUrls: [
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1463453091185-61582044d556?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '7km away',
        interests: ['Photography', 'Art', 'Travel'],
        status: 'none'
    },
    {
        id: '13',
        name: 'Mia',
        age: 24,
        bio: 'Marketing by day, Netflix by night 🎬 Ask me for recs!',
        photoUrls: [
            'https://images.unsplash.com/photo-1536896407451-6e3dd976eeef?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '5km away',
        interests: ['Movies', 'Marketing', 'Wine'],
        status: 'blinged'
    },
    {
        id: '14',
        name: 'Ethan',
        age: 31,
        bio: 'Architect building dreams, one sketch at a time 🏗️✏️',
        photoUrls: [
            'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '3km away',
        interests: ['Architecture', 'Design', 'Coffee'],
        status: 'none'
    },
    {
        id: '15',
        name: 'Zoe',
        age: 25,
        bio: 'Plant mom of 27 🌿 Dog person pretending to be a cat person 🐱',
        photoUrls: [
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?q=80&w=2876&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '2.5km away',
        interests: ['Plants', 'Pets', 'Sustainability'],
        status: 'matched'
    },
    {
        id: '16',
        name: 'Marcus',
        age: 26,
        bio: 'DJ and music producer. Let\'s make some noise 🎧🔥',
        photoUrls: [
            'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            'https://images.unsplash.com/photo-1501196354995-cbb51c65adc9?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        ],
        distance: '5km away',
        interests: ['Music', 'DJing', 'Festivals'],
        status: 'blinged'
    },
];
