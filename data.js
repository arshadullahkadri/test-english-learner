// Category metadata: groups lessons under a shared theme.
// Each category lists the (new, globally-numbered) 5-word lesson ids that belong to it, in order.
const categoryMeta = {
    'grammar': { title: 'Grammar Essentials', icon: '🔤', wordCount: 123, lessons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25] },
    'numbers-calendar': { title: 'Numbers & Calendar', icon: '🔢', wordCount: 68, lessons: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39] },
    'time-sequence': { title: 'Time & Sequence', icon: '⏳', wordCount: 33, lessons: [40, 41, 42, 43, 44, 45, 46] },
    'family-people': { title: 'Family & People', icon: '👪', wordCount: 47, lessons: [47, 48, 49, 50, 51, 52, 53, 54, 55, 56] },
    'body-health': { title: 'Body & Health', icon: '🩺', wordCount: 40, lessons: [57, 58, 59, 60, 61, 62, 63, 64] },
    'food-kitchen': { title: 'Food & Kitchen', icon: '🍽️', wordCount: 52, lessons: [65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75] },
    'home-objects': { title: 'Home & Household Objects', icon: '🏠', wordCount: 42, lessons: [76, 77, 78, 79, 80, 81, 82, 83, 84] },
    'nature-weather': { title: 'Nature & Weather', icon: '🌦️', wordCount: 40, lessons: [85, 86, 87, 88, 89, 90, 91, 92] },
    'animals': { title: 'Animals', icon: '🐾', wordCount: 25, lessons: [93, 94, 95, 96, 97] },
    'places-travel': { title: 'Places & Travel', icon: '🧭', wordCount: 70, lessons: [98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111] },
    'clothing': { title: 'Clothing & Accessories', icon: '👕', wordCount: 29, lessons: [112, 113, 114, 115, 116, 117] },
    'school': { title: 'School & Classroom', icon: '🏫', wordCount: 27, lessons: [118, 119, 120, 121, 122, 123] },
    'emotions': { title: 'Emotions & Feelings', icon: '😊', wordCount: 28, lessons: [124, 125, 126, 127, 128, 129] },
    'personality': { title: 'Personality & Character', icon: '🌟', wordCount: 19, lessons: [130, 131, 132, 133] },
    'descriptions': { title: 'Descriptions & Opposites', icon: '⚖️', wordCount: 74, lessons: [134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148] },
    'colors-shapes': { title: 'Colors & Shapes', icon: '🎨', wordCount: 20, lessons: [149, 150, 151, 152] },
    'materials': { title: 'Materials & Objects', icon: '🧱', wordCount: 20, lessons: [153, 154, 155, 156] },
    'directions': { title: 'Directions & Position', icon: '🧭', wordCount: 14, lessons: [157, 158, 159] },
    'abstract-society': { title: 'Abstract Concepts & Society', icon: '💭', wordCount: 32, lessons: [160, 161, 162, 163, 164, 165, 166] },
    'everyday-verbs': { title: 'Everyday Action Verbs', icon: '🏃', wordCount: 24, lessons: [167, 168, 169, 170, 171] },
    'thinking-verbs': { title: 'Communication & Thinking Verbs', icon: '💬', wordCount: 24, lessons: [172, 173, 174, 175, 176] },
    'social-verbs': { title: 'Social & Interaction Verbs', icon: '🤝', wordCount: 51, lessons: [177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187] },
    'movement-verbs': { title: 'Movement & Physical Verbs', icon: '💪', wordCount: 38, lessons: [188, 189, 190, 191, 192, 193, 194, 195] },
};

// Lesson metadata: title (category + part), category link, and word count.
// Lessons are globally numbered 1..N, each containing up to 5 words.
const lessonMeta = {
    1: { title: 'Grammar Essentials (Part 1/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    2: { title: 'Grammar Essentials (Part 2/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    3: { title: 'Grammar Essentials (Part 3/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    4: { title: 'Grammar Essentials (Part 4/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    5: { title: 'Grammar Essentials (Part 5/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    6: { title: 'Grammar Essentials (Part 6/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    7: { title: 'Grammar Essentials (Part 7/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    8: { title: 'Grammar Essentials (Part 8/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    9: { title: 'Grammar Essentials (Part 9/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    10: { title: 'Grammar Essentials (Part 10/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    11: { title: 'Grammar Essentials (Part 11/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    12: { title: 'Grammar Essentials (Part 12/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    13: { title: 'Grammar Essentials (Part 13/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    14: { title: 'Grammar Essentials (Part 14/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    15: { title: 'Grammar Essentials (Part 15/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    16: { title: 'Grammar Essentials (Part 16/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    17: { title: 'Grammar Essentials (Part 17/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    18: { title: 'Grammar Essentials (Part 18/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    19: { title: 'Grammar Essentials (Part 19/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    20: { title: 'Grammar Essentials (Part 20/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    21: { title: 'Grammar Essentials (Part 21/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    22: { title: 'Grammar Essentials (Part 22/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    23: { title: 'Grammar Essentials (Part 23/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    24: { title: 'Grammar Essentials (Part 24/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 5 },
    25: { title: 'Grammar Essentials (Part 25/25)', category: 'grammar', categoryTitle: 'Grammar Essentials', categoryIcon: '🔤', wordCount: 3 },
    26: { title: 'Numbers & Calendar (Part 1/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    27: { title: 'Numbers & Calendar (Part 2/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    28: { title: 'Numbers & Calendar (Part 3/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    29: { title: 'Numbers & Calendar (Part 4/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    30: { title: 'Numbers & Calendar (Part 5/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    31: { title: 'Numbers & Calendar (Part 6/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    32: { title: 'Numbers & Calendar (Part 7/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    33: { title: 'Numbers & Calendar (Part 8/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    34: { title: 'Numbers & Calendar (Part 9/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    35: { title: 'Numbers & Calendar (Part 10/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    36: { title: 'Numbers & Calendar (Part 11/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    37: { title: 'Numbers & Calendar (Part 12/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    38: { title: 'Numbers & Calendar (Part 13/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 5 },
    39: { title: 'Numbers & Calendar (Part 14/14)', category: 'numbers-calendar', categoryTitle: 'Numbers & Calendar', categoryIcon: '🔢', wordCount: 3 },
    40: { title: 'Time & Sequence (Part 1/7)', category: 'time-sequence', categoryTitle: 'Time & Sequence', categoryIcon: '⏳', wordCount: 5 },
    41: { title: 'Time & Sequence (Part 2/7)', category: 'time-sequence', categoryTitle: 'Time & Sequence', categoryIcon: '⏳', wordCount: 5 },
    42: { title: 'Time & Sequence (Part 3/7)', category: 'time-sequence', categoryTitle: 'Time & Sequence', categoryIcon: '⏳', wordCount: 5 },
    43: { title: 'Time & Sequence (Part 4/7)', category: 'time-sequence', categoryTitle: 'Time & Sequence', categoryIcon: '⏳', wordCount: 5 },
    44: { title: 'Time & Sequence (Part 5/7)', category: 'time-sequence', categoryTitle: 'Time & Sequence', categoryIcon: '⏳', wordCount: 5 },
    45: { title: 'Time & Sequence (Part 6/7)', category: 'time-sequence', categoryTitle: 'Time & Sequence', categoryIcon: '⏳', wordCount: 5 },
    46: { title: 'Time & Sequence (Part 7/7)', category: 'time-sequence', categoryTitle: 'Time & Sequence', categoryIcon: '⏳', wordCount: 3 },
    47: { title: 'Family & People (Part 1/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    48: { title: 'Family & People (Part 2/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    49: { title: 'Family & People (Part 3/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    50: { title: 'Family & People (Part 4/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    51: { title: 'Family & People (Part 5/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    52: { title: 'Family & People (Part 6/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    53: { title: 'Family & People (Part 7/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    54: { title: 'Family & People (Part 8/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    55: { title: 'Family & People (Part 9/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 5 },
    56: { title: 'Family & People (Part 10/10)', category: 'family-people', categoryTitle: 'Family & People', categoryIcon: '👪', wordCount: 2 },
    57: { title: 'Body & Health (Part 1/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    58: { title: 'Body & Health (Part 2/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    59: { title: 'Body & Health (Part 3/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    60: { title: 'Body & Health (Part 4/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    61: { title: 'Body & Health (Part 5/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    62: { title: 'Body & Health (Part 6/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    63: { title: 'Body & Health (Part 7/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    64: { title: 'Body & Health (Part 8/8)', category: 'body-health', categoryTitle: 'Body & Health', categoryIcon: '🩺', wordCount: 5 },
    65: { title: 'Food & Kitchen (Part 1/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    66: { title: 'Food & Kitchen (Part 2/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    67: { title: 'Food & Kitchen (Part 3/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    68: { title: 'Food & Kitchen (Part 4/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    69: { title: 'Food & Kitchen (Part 5/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    70: { title: 'Food & Kitchen (Part 6/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    71: { title: 'Food & Kitchen (Part 7/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    72: { title: 'Food & Kitchen (Part 8/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    73: { title: 'Food & Kitchen (Part 9/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    74: { title: 'Food & Kitchen (Part 10/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 5 },
    75: { title: 'Food & Kitchen (Part 11/11)', category: 'food-kitchen', categoryTitle: 'Food & Kitchen', categoryIcon: '🍽️', wordCount: 2 },
    76: { title: 'Home & Household Objects (Part 1/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    77: { title: 'Home & Household Objects (Part 2/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    78: { title: 'Home & Household Objects (Part 3/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    79: { title: 'Home & Household Objects (Part 4/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    80: { title: 'Home & Household Objects (Part 5/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    81: { title: 'Home & Household Objects (Part 6/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    82: { title: 'Home & Household Objects (Part 7/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    83: { title: 'Home & Household Objects (Part 8/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 5 },
    84: { title: 'Home & Household Objects (Part 9/9)', category: 'home-objects', categoryTitle: 'Home & Household Objects', categoryIcon: '🏠', wordCount: 2 },
    85: { title: 'Nature & Weather (Part 1/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    86: { title: 'Nature & Weather (Part 2/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    87: { title: 'Nature & Weather (Part 3/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    88: { title: 'Nature & Weather (Part 4/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    89: { title: 'Nature & Weather (Part 5/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    90: { title: 'Nature & Weather (Part 6/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    91: { title: 'Nature & Weather (Part 7/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    92: { title: 'Nature & Weather (Part 8/8)', category: 'nature-weather', categoryTitle: 'Nature & Weather', categoryIcon: '🌦️', wordCount: 5 },
    93: { title: 'Animals (Part 1/5)', category: 'animals', categoryTitle: 'Animals', categoryIcon: '🐾', wordCount: 5 },
    94: { title: 'Animals (Part 2/5)', category: 'animals', categoryTitle: 'Animals', categoryIcon: '🐾', wordCount: 5 },
    95: { title: 'Animals (Part 3/5)', category: 'animals', categoryTitle: 'Animals', categoryIcon: '🐾', wordCount: 5 },
    96: { title: 'Animals (Part 4/5)', category: 'animals', categoryTitle: 'Animals', categoryIcon: '🐾', wordCount: 5 },
    97: { title: 'Animals (Part 5/5)', category: 'animals', categoryTitle: 'Animals', categoryIcon: '🐾', wordCount: 5 },
    98: { title: 'Places & Travel (Part 1/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    99: { title: 'Places & Travel (Part 2/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    100: { title: 'Places & Travel (Part 3/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    101: { title: 'Places & Travel (Part 4/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    102: { title: 'Places & Travel (Part 5/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    103: { title: 'Places & Travel (Part 6/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    104: { title: 'Places & Travel (Part 7/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    105: { title: 'Places & Travel (Part 8/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    106: { title: 'Places & Travel (Part 9/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    107: { title: 'Places & Travel (Part 10/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    108: { title: 'Places & Travel (Part 11/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    109: { title: 'Places & Travel (Part 12/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    110: { title: 'Places & Travel (Part 13/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    111: { title: 'Places & Travel (Part 14/14)', category: 'places-travel', categoryTitle: 'Places & Travel', categoryIcon: '🧭', wordCount: 5 },
    112: { title: 'Clothing & Accessories (Part 1/6)', category: 'clothing', categoryTitle: 'Clothing & Accessories', categoryIcon: '👕', wordCount: 5 },
    113: { title: 'Clothing & Accessories (Part 2/6)', category: 'clothing', categoryTitle: 'Clothing & Accessories', categoryIcon: '👕', wordCount: 5 },
    114: { title: 'Clothing & Accessories (Part 3/6)', category: 'clothing', categoryTitle: 'Clothing & Accessories', categoryIcon: '👕', wordCount: 5 },
    115: { title: 'Clothing & Accessories (Part 4/6)', category: 'clothing', categoryTitle: 'Clothing & Accessories', categoryIcon: '👕', wordCount: 5 },
    116: { title: 'Clothing & Accessories (Part 5/6)', category: 'clothing', categoryTitle: 'Clothing & Accessories', categoryIcon: '👕', wordCount: 5 },
    117: { title: 'Clothing & Accessories (Part 6/6)', category: 'clothing', categoryTitle: 'Clothing & Accessories', categoryIcon: '👕', wordCount: 4 },
    118: { title: 'School & Classroom (Part 1/6)', category: 'school', categoryTitle: 'School & Classroom', categoryIcon: '🏫', wordCount: 5 },
    119: { title: 'School & Classroom (Part 2/6)', category: 'school', categoryTitle: 'School & Classroom', categoryIcon: '🏫', wordCount: 5 },
    120: { title: 'School & Classroom (Part 3/6)', category: 'school', categoryTitle: 'School & Classroom', categoryIcon: '🏫', wordCount: 5 },
    121: { title: 'School & Classroom (Part 4/6)', category: 'school', categoryTitle: 'School & Classroom', categoryIcon: '🏫', wordCount: 5 },
    122: { title: 'School & Classroom (Part 5/6)', category: 'school', categoryTitle: 'School & Classroom', categoryIcon: '🏫', wordCount: 5 },
    123: { title: 'School & Classroom (Part 6/6)', category: 'school', categoryTitle: 'School & Classroom', categoryIcon: '🏫', wordCount: 2 },
    124: { title: 'Emotions & Feelings (Part 1/6)', category: 'emotions', categoryTitle: 'Emotions & Feelings', categoryIcon: '😊', wordCount: 5 },
    125: { title: 'Emotions & Feelings (Part 2/6)', category: 'emotions', categoryTitle: 'Emotions & Feelings', categoryIcon: '😊', wordCount: 5 },
    126: { title: 'Emotions & Feelings (Part 3/6)', category: 'emotions', categoryTitle: 'Emotions & Feelings', categoryIcon: '😊', wordCount: 5 },
    127: { title: 'Emotions & Feelings (Part 4/6)', category: 'emotions', categoryTitle: 'Emotions & Feelings', categoryIcon: '😊', wordCount: 5 },
    128: { title: 'Emotions & Feelings (Part 5/6)', category: 'emotions', categoryTitle: 'Emotions & Feelings', categoryIcon: '😊', wordCount: 5 },
    129: { title: 'Emotions & Feelings (Part 6/6)', category: 'emotions', categoryTitle: 'Emotions & Feelings', categoryIcon: '😊', wordCount: 3 },
    130: { title: 'Personality & Character (Part 1/4)', category: 'personality', categoryTitle: 'Personality & Character', categoryIcon: '🌟', wordCount: 5 },
    131: { title: 'Personality & Character (Part 2/4)', category: 'personality', categoryTitle: 'Personality & Character', categoryIcon: '🌟', wordCount: 5 },
    132: { title: 'Personality & Character (Part 3/4)', category: 'personality', categoryTitle: 'Personality & Character', categoryIcon: '🌟', wordCount: 5 },
    133: { title: 'Personality & Character (Part 4/4)', category: 'personality', categoryTitle: 'Personality & Character', categoryIcon: '🌟', wordCount: 4 },
    134: { title: 'Descriptions & Opposites (Part 1/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    135: { title: 'Descriptions & Opposites (Part 2/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    136: { title: 'Descriptions & Opposites (Part 3/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    137: { title: 'Descriptions & Opposites (Part 4/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    138: { title: 'Descriptions & Opposites (Part 5/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    139: { title: 'Descriptions & Opposites (Part 6/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    140: { title: 'Descriptions & Opposites (Part 7/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    141: { title: 'Descriptions & Opposites (Part 8/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    142: { title: 'Descriptions & Opposites (Part 9/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    143: { title: 'Descriptions & Opposites (Part 10/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    144: { title: 'Descriptions & Opposites (Part 11/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    145: { title: 'Descriptions & Opposites (Part 12/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    146: { title: 'Descriptions & Opposites (Part 13/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    147: { title: 'Descriptions & Opposites (Part 14/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 5 },
    148: { title: 'Descriptions & Opposites (Part 15/15)', category: 'descriptions', categoryTitle: 'Descriptions & Opposites', categoryIcon: '⚖️', wordCount: 4 },
    149: { title: 'Colors & Shapes (Part 1/4)', category: 'colors-shapes', categoryTitle: 'Colors & Shapes', categoryIcon: '🎨', wordCount: 5 },
    150: { title: 'Colors & Shapes (Part 2/4)', category: 'colors-shapes', categoryTitle: 'Colors & Shapes', categoryIcon: '🎨', wordCount: 5 },
    151: { title: 'Colors & Shapes (Part 3/4)', category: 'colors-shapes', categoryTitle: 'Colors & Shapes', categoryIcon: '🎨', wordCount: 5 },
    152: { title: 'Colors & Shapes (Part 4/4)', category: 'colors-shapes', categoryTitle: 'Colors & Shapes', categoryIcon: '🎨', wordCount: 5 },
    153: { title: 'Materials & Objects (Part 1/4)', category: 'materials', categoryTitle: 'Materials & Objects', categoryIcon: '🧱', wordCount: 5 },
    154: { title: 'Materials & Objects (Part 2/4)', category: 'materials', categoryTitle: 'Materials & Objects', categoryIcon: '🧱', wordCount: 5 },
    155: { title: 'Materials & Objects (Part 3/4)', category: 'materials', categoryTitle: 'Materials & Objects', categoryIcon: '🧱', wordCount: 5 },
    156: { title: 'Materials & Objects (Part 4/4)', category: 'materials', categoryTitle: 'Materials & Objects', categoryIcon: '🧱', wordCount: 5 },
    157: { title: 'Directions & Position (Part 1/3)', category: 'directions', categoryTitle: 'Directions & Position', categoryIcon: '🧭', wordCount: 5 },
    158: { title: 'Directions & Position (Part 2/3)', category: 'directions', categoryTitle: 'Directions & Position', categoryIcon: '🧭', wordCount: 5 },
    159: { title: 'Directions & Position (Part 3/3)', category: 'directions', categoryTitle: 'Directions & Position', categoryIcon: '🧭', wordCount: 4 },
    160: { title: 'Abstract Concepts & Society (Part 1/7)', category: 'abstract-society', categoryTitle: 'Abstract Concepts & Society', categoryIcon: '💭', wordCount: 5 },
    161: { title: 'Abstract Concepts & Society (Part 2/7)', category: 'abstract-society', categoryTitle: 'Abstract Concepts & Society', categoryIcon: '💭', wordCount: 5 },
    162: { title: 'Abstract Concepts & Society (Part 3/7)', category: 'abstract-society', categoryTitle: 'Abstract Concepts & Society', categoryIcon: '💭', wordCount: 5 },
    163: { title: 'Abstract Concepts & Society (Part 4/7)', category: 'abstract-society', categoryTitle: 'Abstract Concepts & Society', categoryIcon: '💭', wordCount: 5 },
    164: { title: 'Abstract Concepts & Society (Part 5/7)', category: 'abstract-society', categoryTitle: 'Abstract Concepts & Society', categoryIcon: '💭', wordCount: 5 },
    165: { title: 'Abstract Concepts & Society (Part 6/7)', category: 'abstract-society', categoryTitle: 'Abstract Concepts & Society', categoryIcon: '💭', wordCount: 5 },
    166: { title: 'Abstract Concepts & Society (Part 7/7)', category: 'abstract-society', categoryTitle: 'Abstract Concepts & Society', categoryIcon: '💭', wordCount: 2 },
    167: { title: 'Everyday Action Verbs (Part 1/5)', category: 'everyday-verbs', categoryTitle: 'Everyday Action Verbs', categoryIcon: '🏃', wordCount: 5 },
    168: { title: 'Everyday Action Verbs (Part 2/5)', category: 'everyday-verbs', categoryTitle: 'Everyday Action Verbs', categoryIcon: '🏃', wordCount: 5 },
    169: { title: 'Everyday Action Verbs (Part 3/5)', category: 'everyday-verbs', categoryTitle: 'Everyday Action Verbs', categoryIcon: '🏃', wordCount: 5 },
    170: { title: 'Everyday Action Verbs (Part 4/5)', category: 'everyday-verbs', categoryTitle: 'Everyday Action Verbs', categoryIcon: '🏃', wordCount: 5 },
    171: { title: 'Everyday Action Verbs (Part 5/5)', category: 'everyday-verbs', categoryTitle: 'Everyday Action Verbs', categoryIcon: '🏃', wordCount: 4 },
    172: { title: 'Communication & Thinking Verbs (Part 1/5)', category: 'thinking-verbs', categoryTitle: 'Communication & Thinking Verbs', categoryIcon: '💬', wordCount: 5 },
    173: { title: 'Communication & Thinking Verbs (Part 2/5)', category: 'thinking-verbs', categoryTitle: 'Communication & Thinking Verbs', categoryIcon: '💬', wordCount: 5 },
    174: { title: 'Communication & Thinking Verbs (Part 3/5)', category: 'thinking-verbs', categoryTitle: 'Communication & Thinking Verbs', categoryIcon: '💬', wordCount: 5 },
    175: { title: 'Communication & Thinking Verbs (Part 4/5)', category: 'thinking-verbs', categoryTitle: 'Communication & Thinking Verbs', categoryIcon: '💬', wordCount: 5 },
    176: { title: 'Communication & Thinking Verbs (Part 5/5)', category: 'thinking-verbs', categoryTitle: 'Communication & Thinking Verbs', categoryIcon: '💬', wordCount: 4 },
    177: { title: 'Social & Interaction Verbs (Part 1/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    178: { title: 'Social & Interaction Verbs (Part 2/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    179: { title: 'Social & Interaction Verbs (Part 3/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    180: { title: 'Social & Interaction Verbs (Part 4/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    181: { title: 'Social & Interaction Verbs (Part 5/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    182: { title: 'Social & Interaction Verbs (Part 6/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    183: { title: 'Social & Interaction Verbs (Part 7/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    184: { title: 'Social & Interaction Verbs (Part 8/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    185: { title: 'Social & Interaction Verbs (Part 9/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    186: { title: 'Social & Interaction Verbs (Part 10/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 5 },
    187: { title: 'Social & Interaction Verbs (Part 11/11)', category: 'social-verbs', categoryTitle: 'Social & Interaction Verbs', categoryIcon: '🤝', wordCount: 1 },
    188: { title: 'Movement & Physical Verbs (Part 1/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 5 },
    189: { title: 'Movement & Physical Verbs (Part 2/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 5 },
    190: { title: 'Movement & Physical Verbs (Part 3/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 5 },
    191: { title: 'Movement & Physical Verbs (Part 4/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 5 },
    192: { title: 'Movement & Physical Verbs (Part 5/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 5 },
    193: { title: 'Movement & Physical Verbs (Part 6/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 5 },
    194: { title: 'Movement & Physical Verbs (Part 7/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 5 },
    195: { title: 'Movement & Physical Verbs (Part 8/8)', category: 'movement-verbs', categoryTitle: 'Movement & Physical Verbs', categoryIcon: '💪', wordCount: 3 },
};

// Vocabulary data grouped by (new) global lesson number, 5 words per lesson.
// Each word includes: pron (phonetic pronunciation), pos (part of speech),
// meaning (Hindi), senEn/senHi (example sentence, English/Hindi)
const courseData = {
    1: [
        { word: 'I', pron: 'Aai', pos: 'pronoun', meaning: 'Main', senEn: 'I am happy.', senHi: 'Main khush hoon.' },
        { word: 'You', pron: 'Yoo', pos: 'pronoun', meaning: 'Tum / Aap', senEn: 'You are my friend.', senHi: 'Tum mere dost ho.' },
        { word: 'Is', pron: 'Iz', pos: 'auxiliary', meaning: 'Hai (Ek cheez ke liye)', senEn: 'This is a book.', senHi: 'Yeh ek book hai.' },
        { word: 'To', pron: 'Too', pos: 'preposition', meaning: 'Ki taraf / Ko', senEn: 'Go to sleep.', senHi: 'Sone jao.' },
        { word: 'And', pron: 'Aend', pos: 'conjunction', meaning: 'Aur', senEn: 'Me and you.', senHi: 'Main aur tum.' }
    ],
    2: [
        { word: 'He', pron: 'Hee', pos: 'pronoun', meaning: 'Woh (Ladka)', senEn: 'He is a good boy.', senHi: 'Woh ek achha ladka hai.' },
        { word: 'She', pron: 'Shee', pos: 'pronoun', meaning: 'Woh (Ladki)', senEn: 'She is reading.', senHi: 'Woh padh rahi hai.' },
        { word: 'We', pron: 'Wee', pos: 'pronoun', meaning: 'Hum', senEn: 'We are friends.', senHi: 'Hum dost hain.' },
        { word: 'Are', pron: 'Aar', pos: 'auxiliary', meaning: 'Hain / Ho', senEn: 'How are you?', senHi: 'Tum kaise ho?' },
        { word: 'In', pron: 'In', pos: 'preposition', meaning: 'Andar / Mein', senEn: 'It is in the bag.', senHi: 'Yeh bag mein hai.' }
    ],
    3: [
        { word: 'Yes', pron: 'Yes', pos: 'interjection', meaning: 'Haan', senEn: 'Yes, I will come.', senHi: 'Haan, main aaunga.' },
        { word: 'No', pron: 'No', pos: 'interjection', meaning: 'Nahi', senEn: 'No, I am busy.', senHi: 'Nahi, main busy hoon.' },
        { word: 'Please', pron: 'Pleez', pos: 'interjection', meaning: 'Kripya / Please', senEn: 'Please sit down.', senHi: 'Please baith jao.' },
        { word: 'Sorry', pron: 'So-ree', pos: 'interjection', meaning: 'Maaf karna', senEn: 'I am very sorry.', senHi: 'Mujhe bahut afsos hai / Maaf karna.' },
        { word: 'Thanks', pron: 'Thaanks', pos: 'interjection', meaning: 'Shukriya', senEn: 'Thanks for the help.', senHi: 'Madad ke liye shukriya.' }
    ],
    4: [
        { word: 'What', pron: 'Wot', pos: 'pronoun', meaning: 'Kya', senEn: 'What is this?', senHi: 'Yeh kya hai?' },
        { word: 'Where', pron: 'Waer', pos: 'pronoun', meaning: 'Kahan', senEn: 'Where are you?', senHi: 'Tum kahan ho?' },
        { word: 'When', pron: 'Wen', pos: 'pronoun', meaning: 'Kab', senEn: 'When will you come?', senHi: 'Tum kab aaoge?' },
        { word: 'Why', pron: 'Waay', pos: 'pronoun', meaning: 'Kyun', senEn: 'Why are you sad?', senHi: 'Tum udaas kyun ho?' },
        { word: 'Who', pron: 'Hoo', pos: 'pronoun', meaning: 'Kaun', senEn: 'Who is there?', senHi: 'Wahan kaun hai?' }
    ],
    5: [
        { word: 'How', pron: 'Haau', pos: 'pronoun', meaning: 'Kaise', senEn: 'How are you?', senHi: 'Tum kaise ho?' },
        { word: 'This', pron: 'This', pos: 'pronoun', meaning: 'Yeh (Paas ki cheez)', senEn: 'This is my car.', senHi: 'Yeh meri car hai.' },
        { word: 'That', pron: 'Dhaet', pos: 'pronoun', meaning: 'Woh (Door ki cheez)', senEn: 'That is a tree.', senHi: 'Woh ek ped hai.' },
        { word: 'For', pron: 'For', pos: 'preposition', meaning: 'Ke liye', senEn: 'This is for you.', senHi: 'Yeh tumhare liye hai.' },
        { word: 'With', pron: 'With', pos: 'preposition', meaning: 'Saath', senEn: 'Come with me.', senHi: 'Mere saath aao.' }
    ],
    6: [
        { word: 'On', pron: 'On', pos: 'preposition', meaning: 'Par / Oopar', senEn: 'The book is on the table.', senHi: 'Kitaab table par hai.' },
        { word: 'At', pron: 'Aet', pos: 'preposition', meaning: 'Par / Mein (Jagah ya waqt)', senEn: 'I am at home.', senHi: 'Main ghar par hoon.' },
        { word: 'By', pron: 'Baay', pos: 'preposition', meaning: 'Dwara / Se', senEn: 'I go by bus.', senHi: 'Main bus se jata hoon.' },
        { word: 'Or', pron: 'Or', pos: 'conjunction', meaning: 'Ya', senEn: 'Tea or coffee?', senHi: 'Chai ya coffee?' },
        { word: 'But', pron: 'Bat', pos: 'conjunction', meaning: 'Lekin / Par', senEn: 'I want to go, but I can\'t.', senHi: 'Main jana chahta hoon, lekin nahi ja sakta.' }
    ],
    7: [
        { word: 'All', pron: 'Aul', pos: 'determiner', meaning: 'Sab / Saare', senEn: 'All is well.', senHi: 'Sab theek hai.' },
        { word: 'Some', pron: 'Sam', pos: 'determiner', meaning: 'Kuch', senEn: 'Give me some time.', senHi: 'Mujhe kuch waqt do.' },
        { word: 'Many', pron: 'Me-nee', pos: 'determiner', meaning: 'Bahut saare', senEn: 'I have many friends.', senHi: 'Mere bahut saare dost hain.' },
        { word: 'Few', pron: 'Fyoo', pos: 'determiner', meaning: 'Thode / Kuch', senEn: 'I have a few books.', senHi: 'Mere paas kuch kitabein hain.' },
        { word: 'Other', pron: 'A-dhar', pos: 'determiner', meaning: 'Doosra', senEn: 'Show me the other one.', senHi: 'Mujhe doosra wala dikhao.' }
    ],
    8: [
        { word: 'Near', pron: 'Neer', pos: 'preposition', meaning: 'Paas', senEn: 'My house is near.', senHi: 'Mera ghar paas hai.' },
        { word: 'Far', pron: 'Faar', pos: 'preposition', meaning: 'Door', senEn: 'The shop is far.', senHi: 'Dukaan door hai.' },
        { word: 'Before', pron: 'Bi-for', pos: 'preposition', meaning: 'Pehle', senEn: 'Wash hands before eating.', senHi: 'Khane se pehle haath dho lo.' },
        { word: 'After', pron: 'Aaf-tar', pos: 'preposition', meaning: 'Baad mein', senEn: 'Call me after work.', senHi: 'Kaam ke baad mujhe call karna.' },
        { word: 'Because', pron: 'Bi-koz', pos: 'conjunction', meaning: 'Kyunki', senEn: 'I am late because of rain.', senHi: 'Main baarish ki wajah se late hoon.' }
    ],
    9: [
        { word: 'If', pron: 'If', pos: 'conjunction', meaning: 'Agar', senEn: 'If you come, I will go.', senHi: 'Agar tum aaoge, toh main jaunga.' },
        { word: 'Although', pron: 'Aul-dho', pos: 'conjunction', meaning: 'Halanki', senEn: 'Although it was raining, we played.', senHi: 'Halanki baarish ho rahi thi, hum khele.' },
        { word: 'So', pron: 'So', pos: 'conjunction', meaning: 'Isliye', senEn: 'I was tired, so I slept.', senHi: 'Main thaka tha, isliye so gaya.' },
        { word: 'Until', pron: 'An-til', pos: 'conjunction', meaning: 'Jab tak', senEn: 'Wait until I return.', senHi: 'Jab tak main na aaun, intezaar karna.' },
        { word: 'About', pron: 'A-baaut', pos: 'preposition', meaning: 'Ke baare mein', senEn: 'Tell me about your job.', senHi: 'Mujhe apni naukri ke baare mein batao.' }
    ],
    10: [
        { word: 'Against', pron: 'A-geynst', pos: 'preposition', meaning: 'Ke khilaaf', senEn: 'Don\'t go against him.', senHi: 'Uske khilaaf mat jao.' },
        { word: 'Between', pron: 'Bit-ween', pos: 'preposition', meaning: 'Beech mein (Do logon ke)', senEn: 'Sit between Ram and Raj.', senHi: 'Ram aur Raj ke beech mein baitho.' },
        { word: 'Among', pron: 'A-mang', pos: 'preposition', meaning: 'Ke beech (Bahut logon ke)', senEn: 'Distribute this among the kids.', senHi: 'Ise bachhon ke beech baant do.' },
        { word: 'Through', pron: 'Throo', pos: 'preposition', meaning: 'Ke zariye / se hokar', senEn: 'Go through the door.', senHi: 'Darwaze se hokar jao.' },
        { word: 'Over', pron: 'O-var', pos: 'preposition', meaning: 'Oopar se (Bina chhue)', senEn: 'The plane flew over the house.', senHi: 'Plane ghar ke oopar se uda.' }
    ],
    11: [
        { word: 'Under', pron: 'An-dar', pos: 'preposition', meaning: 'Neeche (Dhaka hua)', senEn: 'The cat is under the table.', senHi: 'Billi table ke neeche hai.' },
        { word: 'Without', pron: 'Wid-aaut', pos: 'preposition', meaning: 'Ke bina', senEn: 'I can\'t live without water.', senHi: 'Main paani ke bina nahi jee sakta.' },
        { word: 'Within', pron: 'Wid-in', pos: 'preposition', meaning: 'Ke andar (Waqt/Seema)', senEn: 'Do this within one hour.', senHi: 'Ise ek ghante ke andar karo.' },
        { word: 'Same', pron: 'Seym', pos: 'determiner', meaning: 'Ek jaisa', senEn: 'We have the same phone.', senHi: 'Hamara phone ek jaisa hai.' },
        { word: 'Different', pron: 'Dif-rent', pos: 'determiner', meaning: 'Alag', senEn: 'This is a different color.', senHi: 'Yeh alag rang hai.' }
    ],
    12: [
        { word: 'Also', pron: 'Aul-so', pos: 'conjunction', meaning: 'Bhi', senEn: 'I will also come.', senHi: 'Main bhi aaunga.' },
        { word: 'Less', pron: 'Les', pos: 'determiner', meaning: 'Kam', senEn: 'I have less money.', senHi: 'Mere paas kam paise hain.' },
        { word: 'Enough', pron: 'I-naf', pos: 'determiner', meaning: 'Kaafi', senEn: 'This is enough for me.', senHi: 'Yeh mere liye kaafi hai.' },
        { word: 'Above', pron: 'A-bav', pos: 'preposition', meaning: 'Ke oopar', senEn: 'The bird is flying above us.', senHi: 'Pakshi hamare oopar ud raha hai.' },
        { word: 'Below', pron: 'Bi-lo', pos: 'preposition', meaning: 'Ke neeche', senEn: 'Write your name below.', senHi: 'Neeche apna naam likho.' }
    ],
    13: [
        { word: 'Beside', pron: 'Bi-saaid', pos: 'preposition', meaning: 'Ke bagal mein', senEn: 'Sit beside me.', senHi: 'Mere bagal mein baitho.' },
        { word: 'Behind', pron: 'Bi-haaind', pos: 'preposition', meaning: 'Ke peeche', senEn: 'Look behind you.', senHi: 'Apne peeche dekho.' },
        { word: 'Across', pron: 'A-kros', pos: 'preposition', meaning: 'Ke paar', senEn: 'Walk across the road.', senHi: 'Sadak ke paar chalo.' },
        { word: 'Am', pron: 'Aem', pos: 'auxiliary', meaning: 'Hoon', senEn: 'I am a student.', senHi: 'Main ek vidyarthi hoon.' },
        { word: 'Was', pron: 'Waz', pos: 'auxiliary', meaning: 'Tha / Thi', senEn: 'I was at home yesterday.', senHi: 'Main kal ghar par tha.' }
    ],
    14: [
        { word: 'Were', pron: 'Wur', pos: 'auxiliary', meaning: 'The / Thi (bahuvachan)', senEn: 'We were happy.', senHi: 'Hum khush the.' },
        { word: 'Be', pron: 'Bee', pos: 'auxiliary', meaning: 'Hona', senEn: 'I want to be a doctor.', senHi: 'Main doctor banna chahta hoon.' },
        { word: 'Has', pron: 'Haez', pos: 'auxiliary', meaning: 'Rakhta/Rakhti hai', senEn: 'She has a new bag.', senHi: 'Uske paas ek nayi bag hai.' },
        { word: 'Had', pron: 'Haed', pos: 'auxiliary', meaning: 'Tha (paas mein)', senEn: 'I had a red car.', senHi: 'Mere paas ek laal car thi.' },
        { word: 'Does', pron: 'Daz', pos: 'auxiliary', meaning: 'Karta/Karti hai', senEn: 'He does his homework.', senHi: 'Woh apna homework karta hai.' }
    ],
    15: [
        { word: 'Did', pron: 'Did', pos: 'auxiliary', meaning: 'Kiya (bhoot kaal)', senEn: 'She did the work well.', senHi: 'Usne kaam achhe se kiya.' },
        { word: 'Can', pron: 'Kaen', pos: 'auxiliary', meaning: 'Kar sakta hai', senEn: 'I can swim.', senHi: 'Main tair sakta hoon.' },
        { word: 'Could', pron: 'Kud', pos: 'auxiliary', meaning: 'Kar sakta tha', senEn: 'She could sing well.', senHi: 'Woh achha gaa sakti thi.' },
        { word: 'Will', pron: 'Wil', pos: 'auxiliary', meaning: '-ga / -gi (bhavishya)', senEn: 'I will go tomorrow.', senHi: 'Main kal jaunga.' },
        { word: 'Would', pron: 'Wud', pos: 'auxiliary', meaning: '-ta (sambhavna)', senEn: 'I would like some tea.', senHi: 'Mujhe thodi chai chahiye.' }
    ],
    16: [
        { word: 'Should', pron: 'Shud', pos: 'auxiliary', meaning: 'Chahiye', senEn: 'You should sleep early.', senHi: 'Tumhe jaldi sona chahiye.' },
        { word: 'Must', pron: 'Mast', pos: 'auxiliary', meaning: 'Zaroor karna chahiye', senEn: 'You must eat food.', senHi: 'Tumhe khaana khaana chahiye.' },
        { word: 'May', pron: 'Mey', pos: 'auxiliary', meaning: 'Shayad (permission)', senEn: 'May I come in?', senHi: 'Kya main andar aa sakta hoon?' },
        { word: 'Might', pron: 'Maait', pos: 'auxiliary', meaning: 'Shayad', senEn: 'It might rain today.', senHi: 'Aaj baarish ho sakti hai.' },
        { word: 'Shall', pron: 'Shael', pos: 'auxiliary', meaning: '-ga (formal)', senEn: 'Shall we go now?', senHi: 'Kya hum ab chalein?' }
    ],
    17: [
        { word: 'Ought', pron: 'Aut', pos: 'auxiliary', meaning: 'Chahiye (kartavya)', senEn: 'You ought to help him.', senHi: 'Tumhe uski madad karni chahiye.' },
        { word: 'Going', pron: 'Go-ing', pos: 'auxiliary', meaning: 'Ja raha hai', senEn: 'I am going to school.', senHi: 'Main school ja raha hoon.' },
        { word: 'Need', pron: 'Need', pos: 'auxiliary', meaning: 'Zaroorat hona', senEn: 'I need some water.', senHi: 'Mujhe thoda paani chahiye.' },
        { word: 'My', pron: 'Maai', pos: 'pronoun', meaning: 'Mera / Meri', senEn: 'This is my book.', senHi: 'Yeh meri kitaab hai.' },
        { word: 'Your', pron: 'Yor', pos: 'pronoun', meaning: 'Tumhara / Aapka', senEn: 'Is this your bag?', senHi: 'Kya yeh tumhara bag hai?' }
    ],
    18: [
        { word: 'His', pron: 'Hiz', pos: 'pronoun', meaning: 'Uska (ladke ka)', senEn: 'This is his pen.', senHi: 'Yeh uska pen hai.' },
        { word: 'Her', pron: 'Hur', pos: 'pronoun', meaning: 'Uska (ladki ka)', senEn: 'This is her house.', senHi: 'Yeh uska ghar hai.' },
        { word: 'Its', pron: 'Its', pos: 'pronoun', meaning: 'Uska (cheez/janwar ka)', senEn: 'The dog wagged its tail.', senHi: 'Kutte ne apni poonch hilayi.' },
        { word: 'Our', pron: 'Aa-war', pos: 'pronoun', meaning: 'Hamara', senEn: 'This is our school.', senHi: 'Yeh hamara school hai.' },
        { word: 'Their', pron: 'Dhehr', pos: 'pronoun', meaning: 'Unka', senEn: 'This is their car.', senHi: 'Yeh unki car hai.' }
    ],
    19: [
        { word: 'Me', pron: 'Mee', pos: 'pronoun', meaning: 'Mujhe / Mujhko', senEn: 'Give me the book.', senHi: 'Mujhe kitaab do.' },
        { word: 'Him', pron: 'Him', pos: 'pronoun', meaning: 'Use (ladke ko)', senEn: 'Tell him the truth.', senHi: 'Use sach batao.' },
        { word: 'Us', pron: 'As', pos: 'pronoun', meaning: 'Hume', senEn: 'Come with us.', senHi: 'Hamare saath aao.' },
        { word: 'Them', pron: 'Dhem', pos: 'pronoun', meaning: 'Unhe / Unko', senEn: 'I saw them yesterday.', senHi: 'Maine unhe kal dekha.' },
        { word: 'Mine', pron: 'Maain', pos: 'pronoun', meaning: 'Mera (apna)', senEn: 'This book is mine.', senHi: 'Yeh kitaab meri hai.' }
    ],
    20: [
        { word: 'Yours', pron: 'Yorz', pos: 'pronoun', meaning: 'Tumhara (apna)', senEn: 'This pen is yours.', senHi: 'Yeh pen tumhara hai.' },
        { word: 'Hers', pron: 'Hurz', pos: 'pronoun', meaning: 'Uska (ladki ka, apna)', senEn: 'This bag is hers.', senHi: 'Yeh bag uska hai.' },
        { word: 'Ours', pron: 'Aa-warz', pos: 'pronoun', meaning: 'Hamara (apna)', senEn: 'This house is ours.', senHi: 'Yeh ghar hamara hai.' },
        { word: 'Theirs', pron: 'Dhehrz', pos: 'pronoun', meaning: 'Unka (apna)', senEn: 'That car is theirs.', senHi: 'Woh car unki hai.' },
        { word: 'Myself', pron: 'Maai-self', pos: 'pronoun', meaning: 'Khud (mujhe)', senEn: 'I made this myself.', senHi: 'Maine yeh khud banaya.' }
    ],
    21: [
        { word: 'Yourself', pron: 'Yor-self', pos: 'pronoun', meaning: 'Khud (tumhe)', senEn: 'Do it yourself.', senHi: 'Ise khud karo.' },
        { word: 'Himself', pron: 'Him-self', pos: 'pronoun', meaning: 'Khud (use)', senEn: 'He hurt himself.', senHi: 'Use khud ko chot lagi.' },
        { word: 'Herself', pron: 'Hur-self', pos: 'pronoun', meaning: 'Khud (use, ladki)', senEn: 'She made tea herself.', senHi: 'Usne khud chai banayi.' },
        { word: 'From', pron: 'Fram', pos: 'preposition', meaning: 'Se (shuruaat)', senEn: 'I am from India.', senHi: 'Main India se hoon.' },
        { word: 'Into', pron: 'In-too', pos: 'preposition', meaning: 'Andar (gati ke saath)', senEn: 'She went into the room.', senHi: 'Woh kamre ke andar gayi.' }
    ],
    22: [
        { word: 'Onto', pron: 'On-too', pos: 'preposition', meaning: 'Par (gati ke saath)', senEn: 'The cat jumped onto the table.', senHi: 'Billi mez par kud gayi.' },
        { word: 'Off', pron: 'Of', pos: 'preposition', meaning: 'Band / Alag', senEn: 'Turn off the light.', senHi: 'Batti band karo.' },
        { word: 'Next to', pron: 'Nekst too', pos: 'preposition', meaning: 'Ke bagal mein', senEn: 'Sit next to me.', senHi: 'Mere bagal mein baitho.' },
        { word: 'Opposite', pron: 'O-pa-zit', pos: 'preposition', meaning: 'Saamne / Viprit', senEn: 'The shop is opposite the school.', senHi: 'Dukaan school ke saamne hai.' },
        { word: 'During', pron: 'Dyoo-ring', pos: 'preposition', meaning: 'Ke dauraan', senEn: 'Don\'t talk during class.', senHi: 'Class ke dauraan baat mat karo.' }
    ],
    23: [
        { word: 'While', pron: 'Waail', pos: 'conjunction', meaning: 'Jab tak / Jabki', senEn: 'Read while you eat.', senHi: 'Khaate waqt padho.' },
        { word: 'Since', pron: 'Sins', pos: 'preposition', meaning: 'Se (samay)', senEn: 'I have been here since morning.', senHi: 'Main subah se yahan hoon.' },
        { word: 'Though', pron: 'Dho', pos: 'conjunction', meaning: 'Halaanki', senEn: 'Though tired, he worked.', senHi: 'Halaanki thaka hua tha, usne kaam kiya.' },
        { word: 'Unless', pron: 'An-les', pos: 'conjunction', meaning: 'Jab tak nahi', senEn: 'Don\'t go unless I call.', senHi: 'Jab tak main bulaun tab tak mat jao.' },
        { word: 'Whether', pron: 'We-dhar', pos: 'conjunction', meaning: 'Chaahe / Ya nahi', senEn: 'I don\'t know whether he will come.', senHi: 'Mujhe nahi pata ki woh aayega ya nahi.' }
    ],
    24: [
        { word: 'Either', pron: 'Ee-dhar', pos: 'conjunction', meaning: 'Koi ek (do mein se)', senEn: 'You can take either book.', senHi: 'Tum in do mein se koi ek kitaab le sakte ho.' },
        { word: 'Neither', pron: 'Naai-dhar', pos: 'conjunction', meaning: 'Na yeh na woh', senEn: 'Neither of them came.', senHi: 'Un dono mein se koi nahi aaya.' },
        { word: 'Both', pron: 'Both', pos: 'conjunction', meaning: 'Dono', senEn: 'Both books are good.', senHi: 'Dono kitaabein achhi hain.' },
        { word: 'Each', pron: 'Eech', pos: 'determiner', meaning: 'Har ek', senEn: 'Each student has a book.', senHi: 'Har vidyarthi ke paas kitaab hai.' },
        { word: 'Every', pron: 'Ev-ree', pos: 'determiner', meaning: 'Har', senEn: 'I go there every day.', senHi: 'Main wahan har din jaata hoon.' }
    ],
    25: [
        { word: 'Any', pron: 'E-nee', pos: 'determiner', meaning: 'Koi bhi', senEn: 'Do you have any money?', senHi: 'Kya tumhare paas koi paisa hai?' },
        { word: 'None', pron: 'Nan', pos: 'determiner', meaning: 'Koi nahi', senEn: 'None of them are here.', senHi: 'Un mein se koi yahan nahi hai.' },
        { word: 'Several', pron: 'Sev-ral', pos: 'determiner', meaning: 'Kai / Kaee', senEn: 'I have several friends.', senHi: 'Mere kai dost hain.' }
    ],
    26: [
        { word: 'Year', pron: 'Yeer', pos: 'noun', meaning: 'Saal', senEn: 'Happy new year.', senHi: 'Naya saal mubarak ho.' },
        { word: 'Month', pron: 'Manth', pos: 'noun', meaning: 'Mahina', senEn: 'This is a good month.', senHi: 'Yeh ek achha mahina hai.' },
        { word: 'Week', pron: 'Week', pos: 'noun', meaning: 'Hafta', senEn: 'See you next week.', senHi: 'Agle hafte milte hain.' },
        { word: 'Hour', pron: 'Aa-war', pos: 'noun', meaning: 'Ghanta', senEn: 'Wait for one hour.', senHi: 'Ek ghanta intezaar karo.' },
        { word: 'Minute', pron: 'Mi-nit', pos: 'noun', meaning: 'Minute', senEn: 'Give me two minutes.', senHi: 'Mujhe do minute do.' }
    ],
    27: [
        { word: 'Second', pron: 'Se-kand', pos: 'noun', meaning: 'Second', senEn: 'Wait a second.', senHi: 'Ek second ruko.' },
        { word: 'Sunday', pron: 'San-day', pos: 'noun', meaning: 'Ravivaar', senEn: 'Sunday is a holiday.', senHi: 'Sunday chhutti ka din hai.' },
        { word: 'Monday', pron: 'Man-day', pos: 'noun', meaning: 'Somvaar', senEn: 'I have work on Monday.', senHi: 'Mujhe Monday ko kaam hai.' },
        { word: 'One', pron: 'Wan', pos: 'number', meaning: 'Ek', senEn: 'I have one apple.', senHi: 'Mere paas ek seb hai.' },
        { word: 'Two', pron: 'Too', pos: 'number', meaning: 'Do', senEn: 'I have two dogs.', senHi: 'Mere paas do kutte hain.' }
    ],
    28: [
        { word: 'Three', pron: 'Three', pos: 'number', meaning: 'Teen', senEn: 'She has three books.', senHi: 'Uske paas teen kitaabein hain.' },
        { word: 'Four', pron: 'For', pos: 'number', meaning: 'Chaar', senEn: 'There are four chairs.', senHi: 'Wahan chaar kursiyan hain.' },
        { word: 'Five', pron: 'Faaiv', pos: 'number', meaning: 'Paanch', senEn: 'Give me five minutes.', senHi: 'Mujhe paanch minute do.' },
        { word: 'Six', pron: 'Siks', pos: 'number', meaning: 'Chhah', senEn: 'The class starts at six.', senHi: 'Class chhah baje shuru hoti hai.' },
        { word: 'Seven', pron: 'Se-ven', pos: 'number', meaning: 'Saat', senEn: 'I wake up at seven.', senHi: 'Main saat baje uthta hoon.' }
    ],
    29: [
        { word: 'Eight', pron: 'Eyt', pos: 'number', meaning: 'Aath', senEn: 'We have eight cups.', senHi: 'Hamare paas aath cup hain.' },
        { word: 'Nine', pron: 'Naain', pos: 'number', meaning: 'Nau', senEn: 'He has nine pens.', senHi: 'Uske paas nau pen hain.' },
        { word: 'Ten', pron: 'Ten', pos: 'number', meaning: 'Das', senEn: 'I can count to ten.', senHi: 'Main das tak gin sakta hoon.' },
        { word: 'Eleven', pron: 'I-le-ven', pos: 'number', meaning: 'Gyarah', senEn: 'There are eleven players.', senHi: 'Wahan gyarah khiladi hain.' },
        { word: 'Twelve', pron: 'Twelv', pos: 'number', meaning: 'Baarah', senEn: 'A year has twelve months.', senHi: 'Ek saal mein baarah mahine hote hain.' }
    ],
    30: [
        { word: 'Thirteen', pron: 'Thur-teen', pos: 'number', meaning: 'Terah', senEn: 'She is thirteen years old.', senHi: 'Woh terah saal ki hai.' },
        { word: 'Fourteen', pron: 'For-teen', pos: 'number', meaning: 'Chaudah', senEn: 'He has fourteen toys.', senHi: 'Uske paas chaudah khilone hain.' },
        { word: 'Fifteen', pron: 'Fif-teen', pos: 'number', meaning: 'Pandrah', senEn: 'We waited fifteen minutes.', senHi: 'Hum pandrah minute ruke.' },
        { word: 'Sixteen', pron: 'Siks-teen', pos: 'number', meaning: 'Solah', senEn: 'My sister is sixteen.', senHi: 'Meri behen solah saal ki hai.' },
        { word: 'Seventeen', pron: 'Se-ven-teen', pos: 'number', meaning: 'Satrah', senEn: 'He is seventeen years old.', senHi: 'Woh satrah saal ka hai.' }
    ],
    31: [
        { word: 'Eighteen', pron: 'Ey-teen', pos: 'number', meaning: 'Atharah', senEn: 'I will be eighteen soon.', senHi: 'Main jald hi atharah saal ka hoonga.' },
        { word: 'Nineteen', pron: 'Naain-teen', pos: 'number', meaning: 'Unnees', senEn: 'This book has nineteen pages.', senHi: 'Is kitaab mein unnees panne hain.' },
        { word: 'Twenty', pron: 'Twen-tee', pos: 'number', meaning: 'Bees', senEn: 'I have twenty rupees.', senHi: 'Mere paas bees rupaye hain.' },
        { word: 'Thirty', pron: 'Thur-tee', pos: 'number', meaning: 'Tees', senEn: 'She is thirty years old.', senHi: 'Woh tees saal ki hai.' },
        { word: 'Forty', pron: 'For-tee', pos: 'number', meaning: 'Chaalees', senEn: 'He runs forty minutes daily.', senHi: 'Woh roz chaalees minute daudta hai.' }
    ],
    32: [
        { word: 'Fifty', pron: 'Fif-tee', pos: 'number', meaning: 'Pachaas', senEn: 'This shirt costs fifty rupees.', senHi: 'Is shirt ki keemat pachaas rupaye hai.' },
        { word: 'Sixty', pron: 'Siks-tee', pos: 'number', meaning: 'Saath', senEn: 'An hour has sixty minutes.', senHi: 'Ek ghante mein saath minute hote hain.' },
        { word: 'Seventy', pron: 'Se-ven-tee', pos: 'number', meaning: 'Sattar', senEn: 'My grandfather is seventy.', senHi: 'Mere dada sattar saal ke hain.' },
        { word: 'Eighty', pron: 'Ey-tee', pos: 'number', meaning: 'Assi', senEn: 'The bus costs eighty rupees.', senHi: 'Bus ka kiraya assi rupaye hai.' },
        { word: 'Ninety', pron: 'Naain-tee', pos: 'number', meaning: 'Nabbe', senEn: 'She scored ninety marks.', senHi: 'Usne nabbe number liye.' }
    ],
    33: [
        { word: 'Hundred', pron: 'Han-dred', pos: 'number', meaning: 'Sau', senEn: 'I have one hundred rupees.', senHi: 'Mere paas sau rupaye hain.' },
        { word: 'Thousand', pron: 'Thau-zend', pos: 'number', meaning: 'Hazaar', senEn: 'The book costs one thousand rupees.', senHi: 'Kitaab ki keemat ek hazaar rupaye hai.' },
        { word: 'Zero', pron: 'Zi-ro', pos: 'number', meaning: 'Shunya / Zero', senEn: 'The score is zero.', senHi: 'Score zero hai.' },
        { word: 'Third', pron: 'Thurd', pos: 'number', meaning: 'Teesra', senEn: 'This is my third cup of tea.', senHi: 'Yeh meri teesri chai hai.' },
        { word: 'Fourth', pron: 'Forth', pos: 'number', meaning: 'Chautha', senEn: 'He is in the fourth class.', senHi: 'Woh chauthi class mein hai.' }
    ],
    34: [
        { word: 'Fifth', pron: 'Fifth', pos: 'number', meaning: 'Paanchwan', senEn: 'Today is the fifth day.', senHi: 'Aaj paanchwan din hai.' },
        { word: 'Sixth', pron: 'Siksth', pos: 'number', meaning: 'Chhata', senEn: 'This is the sixth lesson.', senHi: 'Yeh chhata lesson hai.' },
        { word: 'Seventh', pron: 'Se-venth', pos: 'number', meaning: 'Saatwan', senEn: 'He came in seventh place.', senHi: 'Woh saatwe sthan par aaya.' },
        { word: 'Eighth', pron: 'Eytth', pos: 'number', meaning: 'Aathwan', senEn: 'This is the eighth chapter.', senHi: 'Yeh aathwan adhyay hai.' },
        { word: 'Ninth', pron: 'Naainth', pos: 'number', meaning: 'Nauwan', senEn: 'Today is the ninth of May.', senHi: 'Aaj mahine ki nauwi taareekh hai.' }
    ],
    35: [
        { word: 'Tenth', pron: 'Tenth', pos: 'number', meaning: 'Daswan', senEn: 'She is in the tenth class.', senHi: 'Woh daswi class mein hai.' },
        { word: 'Dozen', pron: 'Da-zen', pos: 'number', meaning: 'Darjan (Baarah ka set)', senEn: 'I bought a dozen eggs.', senHi: 'Maine ek darjan ande khareede.' },
        { word: 'Pair', pron: 'Pair', pos: 'number', meaning: 'Jodaa / Jodi', senEn: 'I need a pair of shoes.', senHi: 'Mujhe ek jodi joote chahiye.' },
        { word: 'Tuesday', pron: 'Tyooz-day', pos: 'noun', meaning: 'Mangalvaar', senEn: 'We have a test on Tuesday.', senHi: 'Mangalvaar ko hamara test hai.' },
        { word: 'Wednesday', pron: 'Wenz-day', pos: 'noun', meaning: 'Budhvaar', senEn: 'The shop is closed on Wednesday.', senHi: 'Dukaan Budhvaar ko band rehti hai.' }
    ],
    36: [
        { word: 'Thursday', pron: 'Thurz-day', pos: 'noun', meaning: 'Guruvaar', senEn: 'I have music class on Thursday.', senHi: 'Guruvaar ko meri music class hai.' },
        { word: 'Friday', pron: 'Fraai-day', pos: 'noun', meaning: 'Shukravaar', senEn: 'We go to the market on Friday.', senHi: 'Hum Shukravaar ko bazaar jaate hain.' },
        { word: 'Saturday', pron: 'Sae-tur-day', pos: 'noun', meaning: 'Shanivaar', senEn: 'Saturday is my favorite day.', senHi: 'Shanivaar mera pasandeeda din hai.' },
        { word: 'January', pron: 'Jaen-yoo-eh-ree', pos: 'noun', meaning: 'Janvari', senEn: 'My birthday is in January.', senHi: 'Mera janamdin Janvari mein hai.' },
        { word: 'February', pron: 'Feb-roo-eh-ree', pos: 'noun', meaning: 'Farvari', senEn: 'It is cold in February.', senHi: 'Farvari mein thand hoti hai.' }
    ],
    37: [
        { word: 'March', pron: 'Maarch', pos: 'noun', meaning: 'Maarch', senEn: 'School starts in March.', senHi: 'School Maarch mein shuru hota hai.' },
        { word: 'April', pron: 'Ey-pril', pos: 'noun', meaning: 'Aprail', senEn: 'It rains a little in April.', senHi: 'Aprail mein thodi baarish hoti hai.' },
        { word: 'May', pron: 'Mey', pos: 'noun', meaning: 'Mai', senEn: 'Summer begins in May.', senHi: 'Garmi Mai mein shuru hoti hai.' },
        { word: 'June', pron: 'Joon', pos: 'noun', meaning: 'Joon', senEn: 'It is very hot in June.', senHi: 'Joon mein bahut garmi hoti hai.' },
        { word: 'July', pron: 'Joo-laai', pos: 'noun', meaning: 'Julaai', senEn: 'It rains a lot in July.', senHi: 'Julaai mein bahut baarish hoti hai.' }
    ],
    38: [
        { word: 'August', pron: 'Au-gast', pos: 'noun', meaning: 'Agast', senEn: 'We have holidays in August.', senHi: 'Agast mein hamari chhuttiyan hoti hain.' },
        { word: 'September', pron: 'Sep-tem-bar', pos: 'noun', meaning: 'Sitambar', senEn: 'School reopens in September.', senHi: 'School Sitambar mein phir se khulta hai.' },
        { word: 'October', pron: 'Ok-to-bar', pos: 'noun', meaning: 'Aktoobar', senEn: 'We celebrate festivals in October.', senHi: 'Hum Aktoobar mein tyohaar manate hain.' },
        { word: 'November', pron: 'No-vem-bar', pos: 'noun', meaning: 'Navambar', senEn: 'It gets cool in November.', senHi: 'Navambar mein mausam thanda hone lagta hai.' },
        { word: 'December', pron: 'Di-sem-bar', pos: 'noun', meaning: 'Disambar', senEn: 'It is cold in December.', senHi: 'Disambar mein thand hoti hai.' }
    ],
    39: [
        { word: 'Weekend', pron: 'Week-end', pos: 'noun', meaning: 'Saptaahaant / Weekend', senEn: 'We rest on the weekend.', senHi: 'Hum weekend par aaraam karte hain.' },
        { word: 'Date', pron: 'Deyt', pos: 'noun', meaning: 'Taareekh', senEn: 'What is today\'s date?', senHi: 'Aaj ki taareekh kya hai?' },
        { word: 'Calendar', pron: 'Ka-len-dar', pos: 'noun', meaning: 'Calendar', senEn: 'Look at the calendar.', senHi: 'Calendar ko dekho.' }
    ],
    40: [
        { word: 'Time', pron: 'Taaim', pos: 'noun', meaning: 'Waqt / Samay', senEn: 'What is the time?', senHi: 'Kya time hua hai?' },
        { word: 'Today', pron: 'Tu-day', pos: 'adverb', meaning: 'Aaj', senEn: 'Today is a good day.', senHi: 'Aaj achha din hai.' },
        { word: 'Day', pron: 'Day', pos: 'noun', meaning: 'Din', senEn: 'Have a nice day.', senHi: 'Aapka din achha ho.' },
        { word: 'Night', pron: 'Naait', pos: 'noun', meaning: 'Raat', senEn: 'Good night.', senHi: 'Shubh raatri.' },
        { word: 'Morning', pron: 'Mor-ning', pos: 'noun', meaning: 'Subah', senEn: 'I wake up in the morning.', senHi: 'Main subah uthta hoon.' }
    ],
    41: [
        { word: 'Now', pron: 'Naau', pos: 'adverb', meaning: 'Abhi', senEn: 'Do it now.', senHi: 'Isko abhi karo.' },
        { word: 'Always', pron: 'Aul-weyz', pos: 'adverb', meaning: 'Hamesha', senEn: 'I always help you.', senHi: 'Main hamesha tumhari madad karta hoon.' },
        { word: 'Never', pron: 'Ne-var', pos: 'adverb', meaning: 'Kabhi nahi', senEn: 'Never give up.', senHi: 'Kabhi haar mat maano.' },
        { word: 'Sometimes', pron: 'Sam-taaimz', pos: 'adverb', meaning: 'Kabhi kabhi', senEn: 'Sometimes I play cricket.', senHi: 'Kabhi kabhi main cricket khelta hoon.' },
        { word: 'Afternoon', pron: 'Aaf-tar-noon', pos: 'noun', meaning: 'Dopahar', senEn: 'Good afternoon.', senHi: 'Shubh dopahar.' }
    ],
    42: [
        { word: 'Evening', pron: 'Eev-ning', pos: 'noun', meaning: 'Shaam', senEn: 'Let\'s meet in the evening.', senHi: 'Chalo shaam ko milte hain.' },
        { word: 'Tomorrow', pron: 'Tu-mo-ro', pos: 'adverb', meaning: 'Kal (Aane wala)', senEn: 'I will go tomorrow.', senHi: 'Main kal jaunga.' },
        { word: 'Yesterday', pron: 'Yes-tar-day', pos: 'adverb', meaning: 'Kal (Beeta hua)', senEn: 'He came yesterday.', senHi: 'Woh kal aaya tha.' },
        { word: 'Past', pron: 'Paast', pos: 'noun', meaning: 'Ateet / Beeta hua', senEn: 'Forget the past.', senHi: 'Ateet ko bhool jao.' },
        { word: 'Present', pron: 'Pre-zent', pos: 'noun', meaning: 'Vartamaan / Abhi', senEn: 'Live in the present.', senHi: 'Vartamaan mein jiyo.' }
    ],
    43: [
        { word: 'Future', pron: 'Fyoo-char', pos: 'noun', meaning: 'Bhavishya', senEn: 'Think about your future.', senHi: 'Apne bhavishya ke baare mein socho.' },
        { word: 'Then', pron: 'Dhen', pos: 'noun', meaning: 'Phir / Tab', senEn: 'Then what happened?', senHi: 'Phir kya hua?' },
        { word: 'Soon', pron: 'Soon', pos: 'adverb', meaning: 'Jaldi hi', senEn: 'I will come soon.', senHi: 'Main jaldi hi aaunga.' },
        { word: 'Again', pron: 'A-geyn', pos: 'adverb', meaning: 'Phirse', senEn: 'Do it again.', senHi: 'Ise phirse karo.' },
        { word: 'Once', pron: 'Wans', pos: 'adverb', meaning: 'Ek baar', senEn: 'I went there once.', senHi: 'Main wahan ek baar gaya tha.' }
    ],
    44: [
        { word: 'Twice', pron: 'Twaais', pos: 'adverb', meaning: 'Do baar', senEn: 'Read this twice.', senHi: 'Ise do baar padho.' },
        { word: 'First', pron: 'Furst', pos: 'noun', meaning: 'Pehla / Sabse pehle', senEn: 'I came first.', senHi: 'Main sabse pehle aaya.' },
        { word: 'Last', pron: 'Laast', pos: 'noun', meaning: 'Aakhiri', senEn: 'This is the last time.', senHi: 'Yeh aakhiri baar hai.' },
        { word: 'Next', pron: 'Nekst', pos: 'noun', meaning: 'Agla', senEn: 'See you next time.', senHi: 'Agli baar milte hain.' },
        { word: 'End', pron: 'End', pos: 'noun', meaning: 'Ant', senEn: 'This is the end of the movie.', senHi: 'Yeh movie ka ant hai.' }
    ],
    45: [
        { word: 'Often', pron: 'O-fan', pos: 'adverb', meaning: 'Aksar', senEn: 'I often go there.', senHi: 'Main aksar wahan jata hoon.' },
        { word: 'Seldom', pron: 'Sel-dam', pos: 'adverb', meaning: 'Shayad hi kabhi', senEn: 'I seldom watch TV.', senHi: 'Main shayad hi kabhi TV dekhta hoon.' },
        { word: 'Ready', pron: 'Re-dee', pos: 'noun', meaning: 'Taiyaar', senEn: 'Are you ready?', senHi: 'Kya tum taiyaar ho?' },
        { word: 'Together', pron: 'Tu-ge-dhar', pos: 'adverb', meaning: 'Ek saath', senEn: 'Let\'s work together.', senHi: 'Chalo ek saath kaam karein.' },
        { word: 'Alone', pron: 'A-lon', pos: 'adverb', meaning: 'Akela', senEn: 'Leave me alone.', senHi: 'Mujhe akela chhod do.' }
    ],
    46: [
        { word: 'Only', pron: 'On-lee', pos: 'adverb', meaning: 'Sirf', senEn: 'I need only ten rupees.', senHi: 'Mujhe sirf dus rupaye chahiye.' },
        { word: 'Forward', pron: 'For-ward', pos: 'adverb', meaning: 'Aage ki or', senEn: 'Step forward.', senHi: 'Aage badho.' },
        { word: 'Backward', pron: 'Baek-ward', pos: 'adverb', meaning: 'Peeche ki or', senEn: 'Take a step backward.', senHi: 'Ek kadam peeche lo.' }
    ],
    47: [
        { word: 'Friend', pron: 'Frend', pos: 'noun', meaning: 'Dost', senEn: 'He is my best friend.', senHi: 'Woh mera best dost hai.' },
        { word: 'Boy', pron: 'Boy', pos: 'noun', meaning: 'Ladka', senEn: 'He is a smart boy.', senHi: 'Woh ek hoshiyar ladka hai.' },
        { word: 'Girl', pron: 'Gurl', pos: 'noun', meaning: 'Ladki', senEn: 'She is a tall girl.', senHi: 'Woh ek lambi ladki hai.' },
        { word: 'Man', pron: 'Maen', pos: 'noun', meaning: 'Aadmi', senEn: 'That man is strong.', senHi: 'Woh aadmi takatwar hai.' },
        { word: 'Woman', pron: 'Wu-man', pos: 'noun', meaning: 'Aurat', senEn: 'She is a kind woman.', senHi: 'Woh ek dayalu aurat hai.' }
    ],
    48: [
        { word: 'Father', pron: 'Faa-dhar', pos: 'noun', meaning: 'Pita', senEn: 'My father is strong.', senHi: 'Mere pita takatwar hain.' },
        { word: 'Mother', pron: 'Ma-dhar', pos: 'noun', meaning: 'Maa', senEn: 'I love my mother.', senHi: 'Main apni maa se pyaar karta hoon.' },
        { word: 'Brother', pron: 'Bra-dhar', pos: 'noun', meaning: 'Bhai', senEn: 'He is my brother.', senHi: 'Woh mera bhai hai.' },
        { word: 'Sister', pron: 'Sis-tar', pos: 'noun', meaning: 'Behen', senEn: 'She is my sister.', senHi: 'Woh meri behen hai.' },
        { word: 'Family', pron: 'Fae-mi-lee', pos: 'noun', meaning: 'Parivaar', senEn: 'We are a happy family.', senHi: 'Hum ek khush parivaar hain.' }
    ],
    49: [
        { word: 'Doctor', pron: 'Dok-tar', pos: 'noun', meaning: 'Doctor', senEn: 'Call the doctor.', senHi: 'Doctor ko bulao.' },
        { word: 'Child', pron: 'Chaaild', pos: 'noun', meaning: 'Bachha', senEn: 'The child is playing.', senHi: 'Bachha khel raha hai.' },
        { word: 'Baby', pron: 'Bey-bee', pos: 'noun', meaning: 'Shishu', senEn: 'The baby is sleeping.', senHi: 'Shishu so raha hai.' },
        { word: 'Parent', pron: 'Pe-rent', pos: 'noun', meaning: 'Mata-Pita', senEn: 'Listen to your parents.', senHi: 'Apne mata-pita ki suno.' },
        { word: 'Husband', pron: 'Haz-band', pos: 'noun', meaning: 'Pati', senEn: 'Her husband is a doctor.', senHi: 'Uska pati ek doctor hai.' }
    ],
    50: [
        { word: 'Wife', pron: 'Waaif', pos: 'noun', meaning: 'Patni', senEn: 'My wife cooks well.', senHi: 'Meri patni achha khana banati hai.' },
        { word: 'Son', pron: 'San', pos: 'noun', meaning: 'Beta', senEn: 'My son is five years old.', senHi: 'Mera beta paanch saal ka hai.' },
        { word: 'Daughter', pron: 'Dau-tar', pos: 'noun', meaning: 'Beti', senEn: 'His daughter is very smart.', senHi: 'Uski beti bahut hoshiyar hai.' },
        { word: 'Uncle', pron: 'An-kal', pos: 'noun', meaning: 'Chacha / Mama', senEn: 'My uncle lives in Delhi.', senHi: 'Mere chacha Delhi mein rehte hain.' },
        { word: 'Aunt', pron: 'Aant', pos: 'noun', meaning: 'Chachi / Mami', senEn: 'My aunt gave me a gift.', senHi: 'Meri mami ne mujhe ek gift diya.' }
    ],
    51: [
        { word: 'Cousin', pron: 'Ka-zin', pos: 'noun', meaning: 'Chachera bhai/behen', senEn: 'He is my cousin.', senHi: 'Woh mera chachera bhai hai.' },
        { word: 'Grandfather', pron: 'Graend-faa-dhar', pos: 'noun', meaning: 'Dada / Nana', senEn: 'My grandfather walks slowly.', senHi: 'Mere dada dheere chalte hain.' },
        { word: 'Grandmother', pron: 'Graend-ma-dhar', pos: 'noun', meaning: 'Dadi / Nani', senEn: 'My grandmother tells stories.', senHi: 'Meri nani kahaniyan sunati hain.' },
        { word: 'Enemy', pron: 'E-ne-mee', pos: 'noun', meaning: 'Dushman', senEn: 'He is not my enemy.', senHi: 'Woh mera dushman nahi hai.' },
        { word: 'Neighbor', pron: 'Ney-bar', pos: 'noun', meaning: 'Padosi', senEn: 'My neighbor is helpful.', senHi: 'Mera padosi madadgaar hai.' }
    ],
    52: [
        { word: 'King', pron: 'King', pos: 'noun', meaning: 'Raja', senEn: 'The king is strong.', senHi: 'Raja takatwar hai.' },
        { word: 'Queen', pron: 'Kween', pos: 'noun', meaning: 'Rani', senEn: 'The queen is beautiful.', senHi: 'Rani khoobsurat hai.' },
        { word: 'Adult', pron: 'A-dalt', pos: 'noun', meaning: 'Bada / Vayask', senEn: 'This movie is for adults.', senHi: 'Yeh movie badon ke liye hai.' },
        { word: 'Guest', pron: 'Gest', pos: 'noun', meaning: 'Mehmaan', senEn: 'We have guests today.', senHi: 'Aaj hamare ghar mehmaan aaye hain.' },
        { word: 'Host', pron: 'Host', pos: 'noun', meaning: 'Mezbaan (Ghar wala)', senEn: 'He is a good host.', senHi: 'Woh ek achha mezbaan hai.' }
    ],
    53: [
        { word: 'Stranger', pron: 'Streyn-jar', pos: 'noun', meaning: 'Ajnabi', senEn: 'Don\'t talk to strangers.', senHi: 'Ajnabiyon se baat mat karo.' },
        { word: 'Leader', pron: 'Lee-dar', pos: 'noun', meaning: 'Neta / Leader', senEn: 'He is our leader.', senHi: 'Woh hamara neta hai.' },
        { word: 'Follower', pron: 'Fo-lo-war', pos: 'noun', meaning: 'Peeche chalne wala', senEn: 'He has many followers.', senHi: 'Uske bahut se followers hain.' },
        { word: 'Partner', pron: 'Paart-nar', pos: 'noun', meaning: 'Saathi / Hissedaar', senEn: 'She is my business partner.', senHi: 'Woh meri business saathi hai.' },
        { word: 'Team', pron: 'Teem', pos: 'noun', meaning: 'Team / Toli', senEn: 'Our team won the match.', senHi: 'Hamari team match jeet gayi.' }
    ],
    54: [
        { word: 'Crowd', pron: 'Kraaud', pos: 'noun', meaning: 'Bheed', senEn: 'There is a big crowd.', senHi: 'Wahan bahut bheed hai.' },
        { word: 'Teenager', pron: 'Tee-ney-jar', pos: 'noun', meaning: 'Kishore (13-19 saal)', senEn: 'He is a teenager.', senHi: 'Woh ek kishore hai.' },
        { word: 'Kid', pron: 'Kid', pos: 'noun', meaning: 'Bachha', senEn: 'The kid is smiling.', senHi: 'Bachha muskura raha hai.' },
        { word: 'Couple', pron: 'Ka-pal', pos: 'noun', meaning: 'Joda / Pati-Patni', senEn: 'They are a cute couple.', senHi: 'Woh ek pyaara joda hain.' },
        { word: 'Single', pron: 'Sing-gal', pos: 'noun', meaning: 'Akela / Kunwara', senEn: 'Are you single?', senHi: 'Kya tum kunware ho?' }
    ],
    55: [
        { word: 'Married', pron: 'Mae-reed', pos: 'noun', meaning: 'Shaadishuda', senEn: 'I am a married man.', senHi: 'Main shaadishuda aadmi hoon.' },
        { word: 'Relative', pron: 'Re-la-tiv', pos: 'noun', meaning: 'Rishtedaar', senEn: 'My relatives are coming.', senHi: 'Mere rishtedaar aa rahe hain.' },
        { word: 'Twin', pron: 'Twin', pos: 'noun', meaning: 'Judwa', senEn: 'They are twin brothers.', senHi: 'Woh judwa bhai hain.' },
        { word: 'Orphan', pron: 'Or-fan', pos: 'noun', meaning: 'Anaath', senEn: 'He is an orphan child.', senHi: 'Woh ek anaath bachha hai.' },
        { word: 'Society', pron: 'So-saai-tee', pos: 'noun', meaning: 'Samaj', senEn: 'We live in a society.', senHi: 'Hum samaj mein rehte hain.' }
    ],
    56: [
        { word: 'Youth', pron: 'Yooth', pos: 'noun', meaning: 'Yuva', senEn: 'The youth are the future.', senHi: 'Yuva bhavishya hain.' },
        { word: 'Nurse', pron: 'Nurs', pos: 'noun', meaning: 'Nurse', senEn: 'The nurse is very kind.', senHi: 'Nurse bahut dayalu hai.' }
    ],
    57: [
        { word: 'Hand', pron: 'Haend', pos: 'noun', meaning: 'Haath', senEn: 'Wash your hands.', senHi: 'Apne haath dho lo.' },
        { word: 'Head', pron: 'Hed', pos: 'noun', meaning: 'Sar', senEn: 'My head hurts.', senHi: 'Mere sar mein dard hai.' },
        { word: 'Eye', pron: 'Aai', pos: 'noun', meaning: 'Aankh', senEn: 'Open your eyes.', senHi: 'Apni aankhein kholo.' },
        { word: 'Ear', pron: 'Ier', pos: 'noun', meaning: 'Kaan', senEn: 'Listen with your ears.', senHi: 'Apne kaano se suno.' },
        { word: 'Mouth', pron: 'Maauth', pos: 'noun', meaning: 'Munh', senEn: 'Close your mouth.', senHi: 'Apna munh band karo.' }
    ],
    58: [
        { word: 'Hair', pron: 'Heyr', pos: 'noun', meaning: 'Baal', senEn: 'Her hair is black.', senHi: 'Uske baal kaale hain.' },
        { word: 'Face', pron: 'Feys', pos: 'noun', meaning: 'Chehra', senEn: 'Wash your face.', senHi: 'Apna chehra dho lo.' },
        { word: 'Nose', pron: 'Noz', pos: 'noun', meaning: 'Naak', senEn: 'He has a small nose.', senHi: 'Uski naak chhoti hai.' },
        { word: 'Lip', pron: 'Lip', pos: 'noun', meaning: 'Honth', senEn: 'Her lips are pink.', senHi: 'Uske honth gulabi hain.' },
        { word: 'Tooth', pron: 'Tooth', pos: 'noun', meaning: 'Daant', senEn: 'My tooth is hurting.', senHi: 'Mere daant mein dard hai.' }
    ],
    59: [
        { word: 'Tongue', pron: 'Tung', pos: 'noun', meaning: 'Jeebh', senEn: 'Show me your tongue.', senHi: 'Mujhe apni jeebh dikhao.' },
        { word: 'Neck', pron: 'Nek', pos: 'noun', meaning: 'Gardan', senEn: 'My neck hurts.', senHi: 'Meri gardan mein dard hai.' },
        { word: 'Shoulder', pron: 'Shol-dar', pos: 'noun', meaning: 'Kandha', senEn: 'Put your bag on your shoulder.', senHi: 'Apna bag kandhe par rakho.' },
        { word: 'Arm', pron: 'Aarm', pos: 'noun', meaning: 'Baaju', senEn: 'He has strong arms.', senHi: 'Uski baaju mazboot hai.' },
        { word: 'Finger', pron: 'Fing-gar', pos: 'noun', meaning: 'Ungli', senEn: 'I have ten fingers.', senHi: 'Meri dus ungliyan hain.' }
    ],
    60: [
        { word: 'Leg', pron: 'Leg', pos: 'noun', meaning: 'Taang', senEn: 'My leg is long.', senHi: 'Meri taang lambi hai.' },
        { word: 'Foot', pron: 'Fut', pos: 'noun', meaning: 'Pair', senEn: 'My foot is small.', senHi: 'Mera pair chhota hai.' },
        { word: 'Blood', pron: 'Blad', pos: 'noun', meaning: 'Khoon', senEn: 'Blood is red.', senHi: 'Khoon laal hota hai.' },
        { word: 'Heart', pron: 'Haart', pos: 'noun', meaning: 'Dil', senEn: 'Listen to your heart.', senHi: 'Apne dil ki suno.' },
        { word: 'Sick', pron: 'Sik', pos: 'adjective', meaning: 'Bimar', senEn: 'I am feeling sick.', senHi: 'Main bimar mehsoos kar raha hoon.' }
    ],
    61: [
        { word: 'Medicine', pron: 'Me-di-sin', pos: 'noun', meaning: 'Dawai', senEn: 'Take your medicine.', senHi: 'Apni dawai lo.' },
        { word: 'Pain', pron: 'Peyn', pos: 'noun', meaning: 'Dard', senEn: 'I have a lot of pain.', senHi: 'Mujhe bahut dard hai.' },
        { word: 'Elbow', pron: 'El-bo', pos: 'noun', meaning: 'Kohni', senEn: 'My elbow hurts.', senHi: 'Meri kohni mein dard hai.' },
        { word: 'Chest', pron: 'Chest', pos: 'noun', meaning: 'Chhaati / Seena', senEn: 'He has a strong chest.', senHi: 'Uska seena mazboot hai.' },
        { word: 'Stomach', pron: 'Sta-mak', pos: 'noun', meaning: 'Pet', senEn: 'My stomach hurts.', senHi: 'Mere pet mein dard hai.' }
    ],
    62: [
        { word: 'Knee', pron: 'Nee', pos: 'noun', meaning: 'Ghutna', senEn: 'I hurt my knee.', senHi: 'Mere ghutne mein chot lagi.' },
        { word: 'Toe', pron: 'To', pos: 'noun', meaning: 'Pair ki ungli', senEn: 'I hurt my toe.', senHi: 'Meri pair ki ungli mein chot lagi.' },
        { word: 'Skin', pron: 'Skin', pos: 'noun', meaning: 'Twacha / Chamdi', senEn: 'She has soft skin.', senHi: 'Uski twacha naram hai.' },
        { word: 'Bone', pron: 'Bon', pos: 'noun', meaning: 'Haddi', senEn: 'This bone is strong.', senHi: 'Yeh haddi mazboot hai.' },
        { word: 'Breath', pron: 'Breth', pos: 'noun', meaning: 'Saans', senEn: 'Take a deep breath.', senHi: 'Gehri saans lo.' }
    ],
    63: [
        { word: 'Cough', pron: 'Kof', pos: 'noun', meaning: 'Khaansi', senEn: 'I have a bad cough.', senHi: 'Mujhe tez khaansi hai.' },
        { word: 'Fever', pron: 'Fee-var', pos: 'noun', meaning: 'Bukhaar', senEn: 'She has a high fever.', senHi: 'Use tez bukhaar hai.' },
        { word: 'Headache', pron: 'Hed-eyk', pos: 'noun', meaning: 'Sir dard', senEn: 'I have a headache.', senHi: 'Mujhe sir dard hai.' },
        { word: 'Healthy', pron: 'Hel-thee', pos: 'adjective', meaning: 'Swasth', senEn: 'Eat food to stay healthy.', senHi: 'Swasth rehne ke liye khaana khao.' },
        { word: 'Hurt', pron: 'Hurt', pos: 'noun', meaning: 'Chot lagna', senEn: 'Did you hurt yourself?', senHi: 'Kya tumhe chot lagi?' }
    ],
    64: [
        { word: 'Ill', pron: 'Il', pos: 'noun', meaning: 'Bimaar', senEn: 'My brother is ill today.', senHi: 'Mera bhai aaj bimaar hai.' },
        { word: 'Pill', pron: 'Pil', pos: 'noun', meaning: 'Goli (dawai)', senEn: 'Take this pill after food.', senHi: 'Khaane ke baad yeh goli lo.' },
        { word: 'Injection', pron: 'In-jek-shan', pos: 'noun', meaning: 'Sui / Injection', senEn: 'The doctor gave an injection.', senHi: 'Doctor ne injection lagaya.' },
        { word: 'Bandage', pron: 'Baen-dij', pos: 'noun', meaning: 'Patti', senEn: 'Put a bandage on the cut.', senHi: 'Kate hue jagah par patti bandho.' },
        { word: 'Rest', pron: 'Rest', pos: 'noun', meaning: 'Aaraam', senEn: 'You need some rest.', senHi: 'Tumhe thoda aaraam chahiye.' }
    ],
    65: [
        { word: 'Water', pron: 'Waa-ter', pos: 'noun', meaning: 'Paani', senEn: 'Drink water.', senHi: 'Paani piyo.' },
        { word: 'Food', pron: 'Food', pos: 'noun', meaning: 'Khaana', senEn: 'Where is the food?', senHi: 'Khaana kahan hai?' },
        { word: 'Plate', pron: 'Pleyt', pos: 'noun', meaning: 'Thali / Plate', senEn: 'Give me a plate.', senHi: 'Mujhe ek plate do.' },
        { word: 'Cup', pron: 'Kap', pos: 'noun', meaning: 'Pyala / Cup', senEn: 'A cup of tea.', senHi: 'Ek cup chai.' },
        { word: 'Bread', pron: 'Bred', pos: 'noun', meaning: 'Roti / Bread', senEn: 'I eat bread daily.', senHi: 'Main roz bread khata hoon.' }
    ],
    66: [
        { word: 'Rice', pron: 'Raais', pos: 'noun', meaning: 'Chawal', senEn: 'Cook some rice.', senHi: 'Thode chawal pakao.' },
        { word: 'Milk', pron: 'Milk', pos: 'noun', meaning: 'Doodh', senEn: 'Drink hot milk.', senHi: 'Garam doodh piyo.' },
        { word: 'Egg', pron: 'Eg', pos: 'noun', meaning: 'Anda', senEn: 'Boil an egg.', senHi: 'Ek anda ubaalo.' },
        { word: 'Meat', pron: 'Meet', pos: 'noun', meaning: 'Gosht / Meat', senEn: 'I don\'t eat meat.', senHi: 'Main meat nahi khata.' },
        { word: 'Vegetable', pron: 'Vej-tey-bal', pos: 'noun', meaning: 'Sabzi', senEn: 'Eat your vegetables.', senHi: 'Apni sabzi khao.' }
    ],
    67: [
        { word: 'Fruit', pron: 'Froot', pos: 'noun', meaning: 'Phal', senEn: 'Fruits are healthy.', senHi: 'Phal sehatmand hote hain.' },
        { word: 'Apple', pron: 'Ae-pal', pos: 'noun', meaning: 'Seb', senEn: 'Give me an apple.', senHi: 'Mujhe ek seb do.' },
        { word: 'Banana', pron: 'Ba-na-na', pos: 'noun', meaning: 'Kela', senEn: 'He likes bananas.', senHi: 'Use kele pasand hain.' },
        { word: 'Sweet', pron: 'Sweet', pos: 'adjective', meaning: 'Meetha', senEn: 'This is very sweet.', senHi: 'Yeh bahut meetha hai.' },
        { word: 'Salt', pron: 'Sault', pos: 'noun', meaning: 'Namak', senEn: 'Add some salt.', senHi: 'Thoda namak dalo.' }
    ],
    68: [
        { word: 'Sugar', pron: 'Shu-gar', pos: 'noun', meaning: 'Cheeni', senEn: 'I need sugar in tea.', senHi: 'Mujhe chai mein cheeni chahiye.' },
        { word: 'Kitchen', pron: 'Ki-chan', pos: 'noun', meaning: 'Rasoi', senEn: 'Mother is in the kitchen.', senHi: 'Maa rasoi mein hai.' },
        { word: 'Knife', pron: 'Naaif', pos: 'noun', meaning: 'Chaaku', senEn: 'The knife is sharp.', senHi: 'Chaaku tez hai.' },
        { word: 'Spoon', pron: 'Spoon', pos: 'noun', meaning: 'Chammach', senEn: 'Eat with a spoon.', senHi: 'Chammach se khao.' },
        { word: 'Cook', pron: 'Kuk', pos: 'verb', meaning: 'Pakana', senEn: 'I will cook today.', senHi: 'Aaj main pakaunga.' }
    ],
    69: [
        { word: 'Bowl', pron: 'Bol', pos: 'noun', meaning: 'Katora', senEn: 'Put rice in the bowl.', senHi: 'Katore mein chawal rakho.' },
        { word: 'Bake', pron: 'Beyk', pos: 'verb', meaning: 'Sekna', senEn: 'Bake a cake.', senHi: 'Ek cake seko.' },
        { word: 'Boil', pron: 'Boi-l', pos: 'verb', meaning: 'Ubaalna', senEn: 'Boil the water.', senHi: 'Paani ubaalo.' },
        { word: 'Fry', pron: 'Fraai', pos: 'verb', meaning: 'Talna', senEn: 'Fry the egg.', senHi: 'Anda tal do.' },
        { word: 'Pour', pron: 'Por', pos: 'verb', meaning: 'Daalna (Liquid)', senEn: 'Pour the tea.', senHi: 'Chai daalo.' }
    ],
    70: [
        { word: 'Mix', pron: 'Miks', pos: 'verb', meaning: 'Milana', senEn: 'Mix the colors.', senHi: 'Rangon ko milao.' },
        { word: 'Stir', pron: 'Star', pos: 'verb', meaning: 'Chalana / Gholna', senEn: 'Stir the sugar.', senHi: 'Cheeni ko ghol do.' },
        { word: 'Taste', pron: 'Teyst', pos: 'verb', meaning: 'Chakhna', senEn: 'Taste this food.', senHi: 'Is khane ko chakho.' },
        { word: 'Smell', pron: 'Smel', pos: 'verb', meaning: 'Soonghna', senEn: 'Smell this flower.', senHi: 'Is phool ko soongho.' },
        { word: 'Bite', pron: 'Baait', pos: 'verb', meaning: 'Kaatna (Daant se)', senEn: 'The dog will bite.', senHi: 'Kutta kaat lega.' }
    ],
    71: [
        { word: 'Chew', pron: 'Choo', pos: 'verb', meaning: 'Chabana', senEn: 'Chew your food.', senHi: 'Apna khana chabao.' },
        { word: 'Swallow', pron: 'Swa-lo', pos: 'verb', meaning: 'Nigalna', senEn: 'Swallow the pill.', senHi: 'Dawai nigal lo.' },
        { word: 'Potato', pron: 'Pa-tey-to', pos: 'noun', meaning: 'Aloo', senEn: 'I like boiled potato.', senHi: 'Mujhe ubla aloo pasand hai.' },
        { word: 'Tomato', pron: 'Ta-mey-to', pos: 'noun', meaning: 'Tamatar', senEn: 'Add tomato to the soup.', senHi: 'Soup mein tamatar daalo.' },
        { word: 'Onion', pron: 'An-yan', pos: 'noun', meaning: 'Pyaaz', senEn: 'Cut the onion.', senHi: 'Pyaaz kaato.' }
    ],
    72: [
        { word: 'Tea', pron: 'Tee', pos: 'noun', meaning: 'Chai', senEn: 'I drink tea every morning.', senHi: 'Main har subah chai peeta hoon.' },
        { word: 'Coffee', pron: 'Ka-fee', pos: 'noun', meaning: 'Coffee', senEn: 'She likes hot coffee.', senHi: 'Use garam coffee pasand hai.' },
        { word: 'Juice', pron: 'Joos', pos: 'noun', meaning: 'Juice / Ras', senEn: 'Drink some orange juice.', senHi: 'Thoda orange juice piyo.' },
        { word: 'Cake', pron: 'Keyk', pos: 'noun', meaning: 'Cake', senEn: 'We will cut the cake.', senHi: 'Hum cake katenge.' },
        { word: 'Cheese', pron: 'Cheez', pos: 'noun', meaning: 'Cheese', senEn: 'I like cheese sandwich.', senHi: 'Mujhe cheese sandwich pasand hai.' }
    ],
    73: [
        { word: 'Butter', pron: 'Ba-tar', pos: 'noun', meaning: 'Makkhan', senEn: 'Spread butter on the bread.', senHi: 'Bread par makkhan lagao.' },
        { word: 'Chicken', pron: 'Chi-ken', pos: 'noun', meaning: 'Murgi / Chicken', senEn: 'We ate chicken for dinner.', senHi: 'Humne dinner mein chicken khaaya.' },
        { word: 'Soup', pron: 'Soop', pos: 'noun', meaning: 'Soup', senEn: 'Hot soup is good in winter.', senHi: 'Sardi mein garam soup achha hota hai.' },
        { word: 'Sandwich', pron: 'Saend-wich', pos: 'noun', meaning: 'Sandwich', senEn: 'I made a sandwich.', senHi: 'Maine ek sandwich banaya.' },
        { word: 'Breakfast', pron: 'Brek-fast', pos: 'noun', meaning: 'Naashta', senEn: 'I eat breakfast at eight.', senHi: 'Main aath baje naashta karta hoon.' }
    ],
    74: [
        { word: 'Lunch', pron: 'Lanch', pos: 'noun', meaning: 'Dopahar ka khaana', senEn: 'We have lunch at school.', senHi: 'Hum school mein lunch karte hain.' },
        { word: 'Dinner', pron: 'Di-nar', pos: 'noun', meaning: 'Raat ka khaana', senEn: 'We eat dinner together.', senHi: 'Hum saath mein dinner karte hain.' },
        { word: 'Pizza', pron: 'Peet-sa', pos: 'noun', meaning: 'Pizza', senEn: 'We ordered a pizza.', senHi: 'Humne pizza order kiya.' },
        { word: 'Biscuit', pron: 'Bis-kit', pos: 'noun', meaning: 'Biscuit', senEn: 'The child ate a biscuit.', senHi: 'Bachche ne biscuit khaaya.' },
        { word: 'Chocolate', pron: 'Chok-let', pos: 'noun', meaning: 'Chocolate', senEn: 'She loves chocolate cake.', senHi: 'Use chocolate cake pasand hai.' }
    ],
    75: [
        { word: 'Honey', pron: 'Ha-nee', pos: 'noun', meaning: 'Shahad', senEn: 'Honey is sweet.', senHi: 'Shahad meetha hota hai.' },
        { word: 'Jam', pron: 'Jaem', pos: 'noun', meaning: 'Jam', senEn: 'I put jam on my bread.', senHi: 'Main apni bread par jam lagata hoon.' }
    ],
    76: [
        { word: 'House', pron: 'Haaus', pos: 'noun', meaning: 'Ghar', senEn: 'This is my house.', senHi: 'Yeh mera ghar hai.' },
        { word: 'Door', pron: 'Dor', pos: 'noun', meaning: 'Darwaza', senEn: 'Open the door.', senHi: 'Darwaza kholo.' },
        { word: 'Window', pron: 'Win-do', pos: 'noun', meaning: 'Khidki', senEn: 'Look out the window.', senHi: 'Khidki ke bahar dekho.' },
        { word: 'Table', pron: 'Tey-bal', pos: 'noun', meaning: 'Mez', senEn: 'Put it on the table.', senHi: 'Ise mez par rakh do.' },
        { word: 'Chair', pron: 'Cheyr', pos: 'noun', meaning: 'Kursi', senEn: 'Sit on the chair.', senHi: 'Kursi par baith jao.' }
    ],
    77: [
        { word: 'Bed', pron: 'Bed', pos: 'noun', meaning: 'Bistar', senEn: 'Go to bed.', senHi: 'Bistar par jao (So jao).' },
        { word: 'Room', pron: 'Room', pos: 'noun', meaning: 'Kamra', senEn: 'Clean your room.', senHi: 'Apna kamra saaf karo.' },
        { word: 'Phone', pron: 'Fon', pos: 'noun', meaning: 'Phone', senEn: 'Where is my phone?', senHi: 'Mera phone kahan hai?' },
        { word: 'Light', pron: 'Laait', pos: 'noun', meaning: 'Roshni / Light', senEn: 'Turn on the light.', senHi: 'Light chalu karo.' },
        { word: 'Fan', pron: 'Faen', pos: 'noun', meaning: 'Pankha', senEn: 'The fan is fast.', senHi: 'Pankha tez hai.' }
    ],
    78: [
        { word: 'Box', pron: 'Boks', pos: 'noun', meaning: 'Dabba', senEn: 'What is in the box?', senHi: 'Dabbe mein kya hai?' },
        { word: 'Key', pron: 'Kee', pos: 'noun', meaning: 'Chaabi', senEn: 'I lost my key.', senHi: 'Meri chaabi kho gayi.' },
        { word: 'Wall', pron: 'Waal', pos: 'noun', meaning: 'Deewar', senEn: 'The wall is white.', senHi: 'Deewar safed hai.' },
        { word: 'Paper', pron: 'Pey-par', pos: 'noun', meaning: 'Kaagaz', senEn: 'Write on the paper.', senHi: 'Kaagaz par likho.' },
        { word: 'Clock', pron: 'Klok', pos: 'noun', meaning: 'Ghadi', senEn: 'Look at the clock.', senHi: 'Ghadi ko dekho.' }
    ],
    79: [
        { word: 'Picture', pron: 'Pik-char', pos: 'noun', meaning: 'Tasveer', senEn: 'Take a picture.', senHi: 'Ek tasveer kheencho.' },
        { word: 'Clean', pron: 'Kleen', pos: 'verb', meaning: 'Saaf', senEn: 'The room is clean.', senHi: 'Kamra saaf hai.' },
        { word: 'Dirty', pron: 'Dur-tee', pos: 'noun', meaning: 'Ganda', senEn: 'Your hands are dirty.', senHi: 'Tumhare haath gande hain.' },
        { word: 'Light', pron: 'Laait', pos: 'adjective', meaning: 'Halka', senEn: 'This bag is light.', senHi: 'Yeh bag halka hai.' },
        { word: 'Floor', pron: 'Flor', pos: 'noun', meaning: 'Farsh', senEn: 'Clean the floor.', senHi: 'Farsh saaf karo.' }
    ],
    80: [
        { word: 'Roof', pron: 'Roof', pos: 'noun', meaning: 'Chhat', senEn: 'Go to the roof.', senHi: 'Chhat par jao.' },
        { word: 'Ground', pron: 'Graaund', pos: 'noun', meaning: 'Maidaan / Zameen', senEn: 'Sit on the ground.', senHi: 'Zameen par baith jao.' },
        { word: 'Bedroom', pron: 'Bed-room', pos: 'noun', meaning: 'Sone ka kamra', senEn: 'I sleep in my bedroom.', senHi: 'Main apne bedroom mein sota hoon.' },
        { word: 'Bathroom', pron: 'Baath-room', pos: 'noun', meaning: 'Snaanghar / Bathroom', senEn: 'The bathroom is clean.', senHi: 'Bathroom saaf hai.' },
        { word: 'Living room', pron: 'Li-ving room', pos: 'noun', meaning: 'Baithak / Living room', senEn: 'We watch TV in the living room.', senHi: 'Hum living room mein TV dekhte hain.' }
    ],
    81: [
        { word: 'Yard', pron: 'Yaard', pos: 'noun', meaning: 'Aangan', senEn: 'Children play in the yard.', senHi: 'Bachche aangan mein khelte hain.' },
        { word: 'Fence', pron: 'Fens', pos: 'noun', meaning: 'Baada / Fence', senEn: 'There is a fence around the garden.', senHi: 'Baagh ke chaaro taraf baada hai.' },
        { word: 'Gate', pron: 'Geyt', pos: 'noun', meaning: 'Darwaaza / Gate', senEn: 'Close the gate.', senHi: 'Gate band karo.' },
        { word: 'Lock', pron: 'Lok', pos: 'noun', meaning: 'Taala', senEn: 'Lock the door.', senHi: 'Darwaaze mein taala lagao.' },
        { word: 'Curtain', pron: 'Kur-tan', pos: 'noun', meaning: 'Parda', senEn: 'Close the curtain.', senHi: 'Parda band karo.' }
    ],
    82: [
        { word: 'Mirror', pron: 'Mi-rar', pos: 'noun', meaning: 'Aaina', senEn: 'Look in the mirror.', senHi: 'Aaine mein dekho.' },
        { word: 'Shelf', pron: 'Shelf', pos: 'noun', meaning: 'Taak / Shelf', senEn: 'Put the books on the shelf.', senHi: 'Kitaabein shelf par rakho.' },
        { word: 'Drawer', pron: 'Dror', pos: 'noun', meaning: 'Daraaz', senEn: 'Open the drawer.', senHi: 'Daraaz kholo.' },
        { word: 'Sofa', pron: 'So-fa', pos: 'noun', meaning: 'Sofa', senEn: 'Sit on the sofa.', senHi: 'Sofa par baitho.' },
        { word: 'Lamp', pron: 'Laemp', pos: 'noun', meaning: 'Lamp / Deepak', senEn: 'Turn on the lamp.', senHi: 'Lamp jalao.' }
    ],
    83: [
        { word: 'Stairs', pron: 'Stairz', pos: 'noun', meaning: 'Seedhiyan', senEn: 'Walk up the stairs.', senHi: 'Seedhiyan chadho.' },
        { word: 'Ceiling', pron: 'See-ling', pos: 'noun', meaning: 'Chhat (andar ki)', senEn: 'The ceiling is high.', senHi: 'Chhat oonchi hai.' },
        { word: 'Balcony', pron: 'Bael-ka-nee', pos: 'noun', meaning: 'Balcony / Chajja', senEn: 'I sit on the balcony.', senHi: 'Main balcony mein baithta hoon.' },
        { word: 'Blanket', pron: 'Blaen-ket', pos: 'noun', meaning: 'Kambal', senEn: 'Cover yourself with a blanket.', senHi: 'Apne aap ko kambal se dhako.' },
        { word: 'Pillow', pron: 'Pi-lo', pos: 'noun', meaning: 'Takiya', senEn: 'I sleep with a soft pillow.', senHi: 'Main naram takiye ke saath sota hoon.' }
    ],
    84: [
        { word: 'Furniture', pron: 'Fur-ni-char', pos: 'noun', meaning: 'Furniture / Saaman', senEn: 'We bought new furniture.', senHi: 'Humne naya furniture khareeda.' },
        { word: 'Wardrobe', pron: 'War-drob', pos: 'noun', meaning: 'Almari', senEn: 'Put your clothes in the wardrobe.', senHi: 'Apne kapde almari mein rakho.' }
    ],
    85: [
        { word: 'Tree', pron: 'Tree', pos: 'noun', meaning: 'Ped', senEn: 'This is a tall tree.', senHi: 'Yeh ek lamba ped hai.' },
        { word: 'Sun', pron: 'Sun', pos: 'noun', meaning: 'Sooraj', senEn: 'The sun is hot.', senHi: 'Sooraj garam hai.' },
        { word: 'Moon', pron: 'Moon', pos: 'noun', meaning: 'Chaand', senEn: 'Look at the moon.', senHi: 'Chaand ko dekho.' },
        { word: 'Rain', pron: 'Reyn', pos: 'noun', meaning: 'Baarish', senEn: 'It will rain today.', senHi: 'Aaj baarish hogi.' },
        { word: 'Wind', pron: 'Wind', pos: 'noun', meaning: 'Hawa', senEn: 'The wind is cold.', senHi: 'Hawa thandi hai.' }
    ],
    86: [
        { word: 'Fire', pron: 'Faayr', pos: 'noun', meaning: 'Aag', senEn: 'Don\'t touch the fire.', senHi: 'Aag ko mat chhuo.' },
        { word: 'Sky', pron: 'Skaai', pos: 'noun', meaning: 'Aasman', senEn: 'The sky is blue.', senHi: 'Aasman neela hai.' },
        { word: 'Cloud', pron: 'Klaaud', pos: 'noun', meaning: 'Baadal', senEn: 'Look at the dark cloud.', senHi: 'Kaale baadal ko dekho.' },
        { word: 'Star', pron: 'Staar', pos: 'noun', meaning: 'Tara', senEn: 'I see a star.', senHi: 'Mujhe ek tara dikh raha hai.' },
        { word: 'Earth', pron: 'Urth', pos: 'noun', meaning: 'Dhart / Prithvi', senEn: 'We live on earth.', senHi: 'Hum dharti par rehte hain.' }
    ],
    87: [
        { word: 'River', pron: 'Ri-var', pos: 'noun', meaning: 'Nadi', senEn: 'The river is deep.', senHi: 'Nadi gehri hai.' },
        { word: 'Sea', pron: 'See', pos: 'noun', meaning: 'Samundar', senEn: 'The sea is big.', senHi: 'Samundar bada hai.' },
        { word: 'Mountain', pron: 'Maun-tin', pos: 'noun', meaning: 'Pahaad', senEn: 'That is a high mountain.', senHi: 'Woh ek ooncha pahaad hai.' },
        { word: 'Stone', pron: 'Ston', pos: 'noun', meaning: 'Patthar', senEn: 'This stone is heavy.', senHi: 'Yeh patthar bhaari hai.' },
        { word: 'Sand', pron: 'Saend', pos: 'noun', meaning: 'Ret', senEn: 'The sand is hot.', senHi: 'Ret garam hai.' }
    ],
    88: [
        { word: 'Snow', pron: 'Sno', pos: 'noun', meaning: 'Baraf', senEn: 'I like the snow.', senHi: 'Mujhe baraf pasand hai.' },
        { word: 'Warm', pron: 'Waarm', pos: 'noun', meaning: 'Gunguna / Garam', senEn: 'Keep yourself warm.', senHi: 'Khud ko garam rakho.' },
        { word: 'Cool', pron: 'Kool', pos: 'noun', meaning: 'Thanda / Sheetal', senEn: 'The water is cool.', senHi: 'Paani thanda hai.' },
        { word: 'Plant', pron: 'Plaant', pos: 'noun', meaning: 'Paudha', senEn: 'Water the plant.', senHi: 'Paudhe ko paani do.' },
        { word: 'Flower', pron: 'Flau-war', pos: 'noun', meaning: 'Phool', senEn: 'This flower is red.', senHi: 'Yeh phool laal hai.' }
    ],
    89: [
        { word: 'Storm', pron: 'Storm', pos: 'noun', meaning: 'Toofaan', senEn: 'A storm is coming.', senHi: 'Ek toofaan aa raha hai.' },
        { word: 'Fog', pron: 'Fog', pos: 'noun', meaning: 'Kohra', senEn: 'There is fog this morning.', senHi: 'Aaj subah kohra hai.' },
        { word: 'Ice', pron: 'Aais', pos: 'noun', meaning: 'Baraf', senEn: 'The water turned to ice.', senHi: 'Paani baraf ban gaya.' },
        { word: 'Wave', pron: 'Weyv', pos: 'noun', meaning: 'Lehar', senEn: 'The wave is very big.', senHi: 'Lehar bahut badi hai.' },
        { word: 'Hill', pron: 'Hil', pos: 'noun', meaning: 'Pahaadi', senEn: 'We climbed the hill.', senHi: 'Hum pahaadi par chadhe.' }
    ],
    90: [
        { word: 'Valley', pron: 'Vae-lee', pos: 'noun', meaning: 'Ghaati', senEn: 'The valley is beautiful.', senHi: 'Ghaati sundar hai.' },
        { word: 'Rock', pron: 'Rok', pos: 'noun', meaning: 'Chattaan / Patthar', senEn: 'He sat on a rock.', senHi: 'Woh ek chattaan par baitha.' },
        { word: 'Soil', pron: 'Soil', pos: 'noun', meaning: 'Mitti', senEn: 'Plants grow in good soil.', senHi: 'Achhi mitti mein paudhe ugte hain.' },
        { word: 'Leaf', pron: 'Leef', pos: 'noun', meaning: 'Patta', senEn: 'The leaf fell from the tree.', senHi: 'Patta ped se gira.' },
        { word: 'Branch', pron: 'Braench', pos: 'noun', meaning: 'Daali / Shaakha', senEn: 'The bird sat on a branch.', senHi: 'Chidiya daali par baithi.' }
    ],
    91: [
        { word: 'Root', pron: 'Root', pos: 'noun', meaning: 'Jad', senEn: 'The tree has deep roots.', senHi: 'Ped ki jadein gehri hain.' },
        { word: 'Seed', pron: 'Seed', pos: 'noun', meaning: 'Beej', senEn: 'We planted a seed.', senHi: 'Humne ek beej boya.' },
        { word: 'Grass', pron: 'Graas', pos: 'noun', meaning: 'Ghaas', senEn: 'The grass is green.', senHi: 'Ghaas hari hai.' },
        { word: 'Volcano', pron: 'Vol-key-no', pos: 'noun', meaning: 'Jwalamukhi', senEn: 'The volcano is dangerous.', senHi: 'Jwalamukhi khatarnaak hai.' },
        { word: 'Earthquake', pron: 'Urth-kweyk', pos: 'noun', meaning: 'Bhookamp', senEn: 'The earthquake shook the house.', senHi: 'Bhookamp ne ghar hilaaya.' }
    ],
    92: [
        { word: 'Thunder', pron: 'Than-dar', pos: 'noun', meaning: 'Garaj (badal ki)', senEn: 'I heard the thunder.', senHi: 'Maine garaj suni.' },
        { word: 'Lightning', pron: 'Laait-ning', pos: 'noun', meaning: 'Bijli (aasmaan ki)', senEn: 'The lightning was bright.', senHi: 'Bijli bahut tez chamki.' },
        { word: 'Rainbow', pron: 'Reyn-bo', pos: 'noun', meaning: 'Indradhanush', senEn: 'We saw a rainbow.', senHi: 'Humne indradhanush dekha.' },
        { word: 'Season', pron: 'See-zan', pos: 'noun', meaning: 'Mausam / Ritu', senEn: 'Summer is a hot season.', senHi: 'Garmi ek garam mausam hai.' },
        { word: 'Weather', pron: 'We-dhar', pos: 'noun', meaning: 'Mausam', senEn: 'The weather is nice today.', senHi: 'Aaj mausam achha hai.' }
    ],
    93: [
        { word: 'Dog', pron: 'Dog', pos: 'noun', meaning: 'Kutta', senEn: 'The dog is barking.', senHi: 'Kutta bhaunk raha hai.' },
        { word: 'Cat', pron: 'Kaet', pos: 'noun', meaning: 'Billi', senEn: 'The cat is sleeping.', senHi: 'Billi so rahi hai.' },
        { word: 'Animal', pron: 'Ae-ni-mal', pos: 'noun', meaning: 'Jaanwar', senEn: 'The lion is a wild animal.', senHi: 'Sher ek junglee jaanwar hai.' },
        { word: 'Bird', pron: 'Burd', pos: 'noun', meaning: 'Pakshi', senEn: 'The bird is flying.', senHi: 'Pakshi ud raha hai.' },
        { word: 'Fish', pron: 'Fish', pos: 'noun', meaning: 'Machhli', senEn: 'The fish is in the water.', senHi: 'Machhli paani mein hai.' }
    ],
    94: [
        { word: 'Horse', pron: 'Hors', pos: 'noun', meaning: 'Ghoda', senEn: 'The horse runs fast.', senHi: 'Ghoda tez daudta hai.' },
        { word: 'Cow', pron: 'Kau', pos: 'noun', meaning: 'Gaay', senEn: 'The cow gives milk.', senHi: 'Gaay doodh deti hai.' },
        { word: 'Pig', pron: 'Pig', pos: 'noun', meaning: 'Suar', senEn: 'The pig is in the mud.', senHi: 'Suar kichad mein hai.' },
        { word: 'Sheep', pron: 'Sheep', pos: 'noun', meaning: 'Bhed', senEn: 'The sheep has soft wool.', senHi: 'Bhed ke paas naram oon hai.' },
        { word: 'Goat', pron: 'Got', pos: 'noun', meaning: 'Bakri', senEn: 'The goat eats grass.', senHi: 'Bakri ghaas khaati hai.' }
    ],
    95: [
        { word: 'Duck', pron: 'Dak', pos: 'noun', meaning: 'Batakh', senEn: 'The duck swims in water.', senHi: 'Batakh paani mein tairti hai.' },
        { word: 'Lion', pron: 'Laai-an', pos: 'noun', meaning: 'Sher', senEn: 'The lion is strong.', senHi: 'Sher takatwar hai.' },
        { word: 'Tiger', pron: 'Taai-gar', pos: 'noun', meaning: 'Baagh', senEn: 'The tiger lives in the forest.', senHi: 'Baagh jungle mein rehta hai.' },
        { word: 'Elephant', pron: 'E-li-fant', pos: 'noun', meaning: 'Haathi', senEn: 'The elephant is very big.', senHi: 'Haathi bahut bada hota hai.' },
        { word: 'Monkey', pron: 'Man-kee', pos: 'noun', meaning: 'Bandar', senEn: 'The monkey climbs the tree.', senHi: 'Bandar ped par chadhta hai.' }
    ],
    96: [
        { word: 'Rabbit', pron: 'Rae-bit', pos: 'noun', meaning: 'Khargosh', senEn: 'The rabbit is fast.', senHi: 'Khargosh tez hota hai.' },
        { word: 'Mouse', pron: 'Maus', pos: 'noun', meaning: 'Chuha', senEn: 'The mouse is small.', senHi: 'Chuha chhota hota hai.' },
        { word: 'Snake', pron: 'Sneyk', pos: 'noun', meaning: 'Saanp', senEn: 'The snake has no legs.', senHi: 'Saanp ke pair nahi hote.' },
        { word: 'Bear', pron: 'Bair', pos: 'noun', meaning: 'Bhaaloo', senEn: 'The bear is sleeping.', senHi: 'Bhaaloo so raha hai.' },
        { word: 'Fox', pron: 'Foks', pos: 'noun', meaning: 'Lomdi', senEn: 'The fox is clever.', senHi: 'Lomdi chaalaak hoti hai.' }
    ],
    97: [
        { word: 'Deer', pron: 'Dir', pos: 'noun', meaning: 'Hiran', senEn: 'The deer runs in the forest.', senHi: 'Hiran jungle mein daudta hai.' },
        { word: 'Insect', pron: 'In-sekt', pos: 'noun', meaning: 'Keeda', senEn: 'This insect is very small.', senHi: 'Yeh keeda bahut chhota hai.' },
        { word: 'Bee', pron: 'Bee', pos: 'noun', meaning: 'Madhumakkhi', senEn: 'The bee makes honey.', senHi: 'Madhumakkhi shahad banati hai.' },
        { word: 'Butterfly', pron: 'Ba-tar-flaai', pos: 'noun', meaning: 'Titli', senEn: 'The butterfly is colorful.', senHi: 'Titli rangeen hoti hai.' },
        { word: 'Frog', pron: 'Frog', pos: 'noun', meaning: 'Mendhak', senEn: 'The frog jumps in the pond.', senHi: 'Mendhak talaab mein kudta hai.' }
    ],
    98: [
        { word: 'Car', pron: 'Kaar', pos: 'noun', meaning: 'Gaadi / Car', senEn: 'Drive the car.', senHi: 'Car chalao.' },
        { word: 'Bus', pron: 'Bas', pos: 'noun', meaning: 'Bus', senEn: 'The bus is late.', senHi: 'Bus late hai.' },
        { word: 'Road', pron: 'Rod', pos: 'noun', meaning: 'Sadak', senEn: 'Walk on the road.', senHi: 'Sadak par chalo.' },
        { word: 'City', pron: 'Si-tee', pos: 'noun', meaning: 'Shehar', senEn: 'This is a big city.', senHi: 'Yeh ek bada shehar hai.' },
        { word: 'Drive', pron: 'Draayv', pos: 'verb', meaning: 'Gaadi chalana', senEn: 'Drive the car slowly.', senHi: 'Gaadi dheere chalao.' }
    ],
    99: [
        { word: 'Fly', pron: 'Flaai', pos: 'verb', meaning: 'Udna', senEn: 'Birds fly in the sky.', senHi: 'Pakshi aasman mein udte hain.' },
        { word: 'Ride', pron: 'Raaid', pos: 'verb', meaning: 'Sawaari karna', senEn: 'Ride the bike.', senHi: 'Bike ki sawaari karo.' },
        { word: 'Country', pron: 'Kan-tree', pos: 'noun', meaning: 'Desh', senEn: 'India is my country.', senHi: 'India mera desh hai.' },
        { word: 'Town', pron: 'Taaun', pos: 'noun', meaning: 'Kasba', senEn: 'I live in a small town.', senHi: 'Main ek chhote kasbe mein rehta hoon.' },
        { word: 'Village', pron: 'Vi-lij', pos: 'noun', meaning: 'Gaon', senEn: 'My village is beautiful.', senHi: 'Mera gaon khoobsurat hai.' }
    ],
    100: [
        { word: 'Street', pron: 'Street', pos: 'noun', meaning: 'Gali', senEn: 'Walk on the street.', senHi: 'Gali mein chalo.' },
        { word: 'Market', pron: 'Maar-ket', pos: 'noun', meaning: 'Bazaar', senEn: 'Go to the market.', senHi: 'Bazaar jao.' },
        { word: 'Shop', pron: 'Shop', pos: 'noun', meaning: 'Dukaan', senEn: 'The shop is closed.', senHi: 'Dukaan band hai.' },
        { word: 'Park', pron: 'Paark', pos: 'noun', meaning: 'Park', senEn: 'Children are playing in the park.', senHi: 'Bachhe park mein khel rahe hain.' },
        { word: 'Garden', pron: 'Gaar-dan', pos: 'noun', meaning: 'Bageecha', senEn: 'This garden has red flowers.', senHi: 'Is bageeche mein laal phool hain.' }
    ],
    101: [
        { word: 'Forest', pron: 'Fo-rest', pos: 'noun', meaning: 'Jungle', senEn: 'Animals live in the forest.', senHi: 'Jaanwar jungle mein rehte hain.' },
        { word: 'Bank', pron: 'Baengk', pos: 'noun', meaning: 'Bank', senEn: 'I need to go to the bank.', senHi: 'Mujhe bank jana hai.' },
        { word: 'Office', pron: 'O-fis', pos: 'noun', meaning: 'Office', senEn: 'He is in the office.', senHi: 'Woh office mein hai.' },
        { word: 'Building', pron: 'Bil-ding', pos: 'noun', meaning: 'Imarat', senEn: 'That is a tall building.', senHi: 'Woh ek lambi imarat hai.' },
        { word: 'Center', pron: 'Sen-tar', pos: 'noun', meaning: 'Beech mein', senEn: 'Keep it in the center.', senHi: 'Ise beech mein rakho.' }
    ],
    102: [
        { word: 'Edge', pron: 'Ej', pos: 'noun', meaning: 'Kinara', senEn: 'Don\'t sit on the edge.', senHi: 'Kinare par mat baitho.' },
        { word: 'Corner', pron: 'Kor-nar', pos: 'noun', meaning: 'Kona', senEn: 'Put the box in the corner.', senHi: 'Dabbe ko kone mein rakh do.' },
        { word: 'North', pron: 'North', pos: 'noun', meaning: 'Uttar', senEn: 'Look towards the north.', senHi: 'Uttar ki taraf dekho.' },
        { word: 'South', pron: 'Saauth', pos: 'noun', meaning: 'Dakshin', senEn: 'Birds fly south in winter.', senHi: 'Pakshi sardiyon mein dakshin ki or udte hain.' },
        { word: 'Map', pron: 'Maep', pos: 'noun', meaning: 'Naksha', senEn: 'Look at the map.', senHi: 'Nakshe ko dekho.' }
    ],
    103: [
        { word: 'Path', pron: 'Paath', pos: 'noun', meaning: 'Raasta / Pagdandi', senEn: 'Walk on this path.', senHi: 'Is raaste par chalo.' },
        { word: 'Route', pron: 'Root', pos: 'noun', meaning: 'Raasta / Route', senEn: 'Which route is shorter?', senHi: 'Kaunsa route chhota hai?' },
        { word: 'Bridge', pron: 'Brij', pos: 'noun', meaning: 'Pul', senEn: 'Cross the bridge.', senHi: 'Pul paar karo.' },
        { word: 'Tunnel', pron: 'Ta-nal', pos: 'noun', meaning: 'Surang', senEn: 'The train goes through the tunnel.', senHi: 'Train surang se hokar jaati hai.' },
        { word: 'Station', pron: 'Stey-shan', pos: 'noun', meaning: 'Station', senEn: 'Meet me at the station.', senHi: 'Mujhe station par milo.' }
    ],
    104: [
        { word: 'Airport', pron: 'Eyr-port', pos: 'noun', meaning: 'Airport', senEn: 'We are going to the airport.', senHi: 'Hum airport ja rahe hain.' },
        { word: 'Ticket', pron: 'Ti-ket', pos: 'noun', meaning: 'Ticket', senEn: 'Show your ticket.', senHi: 'Apna ticket dikhao.' },
        { word: 'Flight', pron: 'Flaait', pos: 'noun', meaning: 'Udaan / Flight', senEn: 'My flight is late.', senHi: 'Meri flight late hai.' },
        { word: 'Train', pron: 'Treyn', pos: 'noun', meaning: 'Train', senEn: 'The train is fast.', senHi: 'Train tez hai.' },
        { word: 'Boat', pron: 'Bot', pos: 'noun', meaning: 'Naav', senEn: 'We sat in a boat.', senHi: 'Hum naav mein baithe.' }
    ],
    105: [
        { word: 'Ship', pron: 'Ship', pos: 'noun', meaning: 'Jahaz', senEn: 'The ship is on the sea.', senHi: 'Jahaz samundar par hai.' },
        { word: 'Taxi', pron: 'Taek-see', pos: 'noun', meaning: 'Taxi', senEn: 'Call a taxi.', senHi: 'Ek taxi bulao.' },
        { word: 'Trip', pron: 'Trip', pos: 'noun', meaning: 'Safar / Trip', senEn: 'How was your trip?', senHi: 'Tumhara safar kaisa tha?' },
        { word: 'Tour', pron: 'Toor', pos: 'noun', meaning: 'Daura / Tour', senEn: 'I am on a city tour.', senHi: 'Main shehar ke daure par hoon.' },
        { word: 'Guide', pron: 'Gaaid', pos: 'noun', meaning: 'Rasta dikhane wala / Guide', senEn: 'He is our tour guide.', senHi: 'Woh hamara tour guide hai.' }
    ],
    106: [
        { word: 'Passenger', pron: 'Pae-sen-jar', pos: 'noun', meaning: 'Yatri', senEn: 'There are many passengers in the bus.', senHi: 'Bus mein bahut yatri hain.' },
        { word: 'Driver', pron: 'Draai-var', pos: 'noun', meaning: 'Driver', senEn: 'The driver is driving fast.', senHi: 'Driver tez gaadi chala raha hai.' },
        { word: 'Traffic', pron: 'Trae-fik', pos: 'noun', meaning: 'Traffic', senEn: 'The traffic is heavy today.', senHi: 'Aaj traffic bhaari (zyada) hai.' },
        { word: 'Signal', pron: 'Sig-nal', pos: 'noun', meaning: 'Ishara / Signal', senEn: 'Stop at the red signal.', senHi: 'Laal signal par ruko.' },
        { word: 'Visit', pron: 'Vi-zit', pos: 'verb', meaning: 'Milne jaana', senEn: 'We will visit our aunt.', senHi: 'Hum apni aunty se milne jayenge.' }
    ],
    107: [
        { word: 'Travel', pron: 'Trae-vel', pos: 'verb', meaning: 'Yatra karna', senEn: 'I love to travel.', senHi: 'Mujhe yatra karna pasand hai.' },
        { word: 'Arrive', pron: 'A-raaiv', pos: 'verb', meaning: 'Pahunchna', senEn: 'The train will arrive soon.', senHi: 'Train jald pahunchegi.' },
        { word: 'Enter', pron: 'En-tar', pos: 'verb', meaning: 'Andar aana', senEn: 'Please enter the room.', senHi: 'Kripya kamre mein aayein.' },
        { word: 'Exit', pron: 'Ek-sit', pos: 'verb', meaning: 'Baahar jaana', senEn: 'Please use this exit.', senHi: 'Kripya is exit ka istemaal karein.' },
        { word: 'Hospital', pron: 'Hos-pi-tal', pos: 'noun', meaning: 'Aspataal', senEn: 'He is in the hospital.', senHi: 'Woh aspataal mein hai.' }
    ],
    108: [
        { word: 'Home', pron: 'Hom', pos: 'noun', meaning: 'Ghar (bhaavnaatmak)', senEn: 'I am going home.', senHi: 'Main ghar ja raha hoon.' },
        { word: 'Restaurant', pron: 'Res-ta-rant', pos: 'noun', meaning: 'Restaurant', senEn: 'We ate at a restaurant.', senHi: 'Humne restaurant mein khaaya.' },
        { word: 'Hotel', pron: 'Ho-tel', pos: 'noun', meaning: 'Hotel', senEn: 'We stayed in a hotel.', senHi: 'Hum ek hotel mein rahe.' },
        { word: 'Museum', pron: 'Myoo-zee-am', pos: 'noun', meaning: 'Sangrahalaya', senEn: 'We visited the museum.', senHi: 'Hum sangrahalaya gaye.' },
        { word: 'Library', pron: 'Laai-bre-ree', pos: 'noun', meaning: 'Pustakalaya', senEn: 'I read books in the library.', senHi: 'Main pustakalaya mein kitaabein padhta hoon.' }
    ],
    109: [
        { word: 'Church', pron: 'Church', pos: 'noun', meaning: 'Girjaghar', senEn: 'They go to church on Sunday.', senHi: 'Woh Ravivaar ko girjaghar jaate hain.' },
        { word: 'Temple', pron: 'Tem-pal', pos: 'noun', meaning: 'Mandir', senEn: 'We pray at the temple.', senHi: 'Hum mandir mein prarthana karte hain.' },
        { word: 'Mosque', pron: 'Mosk', pos: 'noun', meaning: 'Masjid', senEn: 'He goes to the mosque.', senHi: 'Woh masjid jaata hai.' },
        { word: 'Beach', pron: 'Beech', pos: 'noun', meaning: 'Samudra tat', senEn: 'We played on the beach.', senHi: 'Hum samudra tat par khele.' },
        { word: 'Lake', pron: 'Leyk', pos: 'noun', meaning: 'Jheel', senEn: 'The lake is very calm.', senHi: 'Jheel bahut shaant hai.' }
    ],
    110: [
        { word: 'Island', pron: 'Aai-land', pos: 'noun', meaning: 'Dweep', senEn: 'We visited a small island.', senHi: 'Hum ek chhote dweep par gaye.' },
        { word: 'Desert', pron: 'De-zart', pos: 'noun', meaning: 'Registaan', senEn: 'The desert is very hot.', senHi: 'Registaan bahut garam hai.' },
        { word: 'Farm', pron: 'Faarm', pos: 'noun', meaning: 'Khet / Farm', senEn: 'My uncle has a farm.', senHi: 'Mere chacha ke paas ek farm hai.' },
        { word: 'Factory', pron: 'Faek-ta-ree', pos: 'noun', meaning: 'Factory / Karkhaana', senEn: 'He works in a factory.', senHi: 'Woh ek factory mein kaam karta hai.' },
        { word: 'Gym', pron: 'Jim', pos: 'noun', meaning: 'Vyayaamshaala / Gym', senEn: 'I go to the gym daily.', senHi: 'Main roz gym jaata hoon.' }
    ],
    111: [
        { word: 'Stadium', pron: 'Stey-dee-am', pos: 'noun', meaning: 'Stadium', senEn: 'We watched the match in the stadium.', senHi: 'Humne stadium mein match dekha.' },
        { word: 'Zoo', pron: 'Zoo', pos: 'noun', meaning: 'Chidiyaghar', senEn: 'We saw a lion at the zoo.', senHi: 'Humne chidiyaghar mein sher dekha.' },
        { word: 'Palace', pron: 'Pae-lis', pos: 'noun', meaning: 'Mahal', senEn: 'The king lives in a palace.', senHi: 'Raja mahal mein rehta hai.' },
        { word: 'Castle', pron: 'Kae-sal', pos: 'noun', meaning: 'Kila', senEn: 'We visited an old castle.', senHi: 'Hum ek purane kile mein gaye.' },
        { word: 'Cinema', pron: 'Si-ni-ma', pos: 'noun', meaning: 'Sinema / Talkies', senEn: 'We watched a movie at the cinema.', senHi: 'Humne cinema mein movie dekhi.' }
    ],
    112: [
        { word: 'Shirt', pron: 'Shurt', pos: 'noun', meaning: 'Kameez', senEn: 'I like this shirt.', senHi: 'Mujhe yeh shirt pasand hai.' },
        { word: 'Shoes', pron: 'Shooz', pos: 'noun', meaning: 'Joote', senEn: 'Wear your shoes.', senHi: 'Apne joote pehno.' },
        { word: 'Bag', pron: 'Baeg', pos: 'noun', meaning: 'Thaila / Bag', senEn: 'Take your bag.', senHi: 'Apna bag lo.' },
        { word: 'Hat', pron: 'Haet', pos: 'noun', meaning: 'Topi', senEn: 'Wear a hat.', senHi: 'Topi pehno.' },
        { word: 'Dress', pron: 'Dres', pos: 'noun', meaning: 'Poshak', senEn: 'This is a new dress.', senHi: 'Yeh ek nayi poshak hai.' }
    ],
    113: [
        { word: 'Coat', pron: 'Kot', pos: 'noun', meaning: 'Coat', senEn: 'Put on your coat.', senHi: 'Apna coat pehno.' },
        { word: 'Pants', pron: 'Paents', pos: 'noun', meaning: 'Pant', senEn: 'My pants are black.', senHi: 'Meri pant kaali hai.' },
        { word: 'Pocket', pron: 'Po-ket', pos: 'noun', meaning: 'Jeb', senEn: 'Keep it in your pocket.', senHi: 'Ise apni jeb mein rakho.' },
        { word: 'Wear', pron: 'Waer', pos: 'verb', meaning: 'Pehanna', senEn: 'What will you wear?', senHi: 'Tum kya pehnoge?' },
        { word: 'Socks', pron: 'Soks', pos: 'noun', meaning: 'Mozey', senEn: 'Wear your socks.', senHi: 'Apne mozey pehno.' }
    ],
    114: [
        { word: 'Gloves', pron: 'Glavz', pos: 'noun', meaning: 'Dastaane', senEn: 'She wears gloves in winter.', senHi: 'Woh sardi mein dastaane pehanti hai.' },
        { word: 'Scarf', pron: 'Skaarf', pos: 'noun', meaning: 'Muffler / Scarf', senEn: 'He wears a warm scarf.', senHi: 'Woh garam scarf pehanta hai.' },
        { word: 'Belt', pron: 'Belt', pos: 'noun', meaning: 'Belt / Kamarbandh', senEn: 'He wears a black belt.', senHi: 'Woh kaali belt pehanta hai.' },
        { word: 'Skirt', pron: 'Skurt', pos: 'noun', meaning: 'Skirt', senEn: 'She wears a blue skirt.', senHi: 'Woh neeli skirt pehanti hai.' },
        { word: 'Sweater', pron: 'Swe-tar', pos: 'noun', meaning: 'Sweater', senEn: 'I wear a sweater in winter.', senHi: 'Main sardi mein sweater pehanta hoon.' }
    ],
    115: [
        { word: 'Jacket', pron: 'Jae-ket', pos: 'noun', meaning: 'Jacket', senEn: 'He wears a warm jacket.', senHi: 'Woh garam jacket pehanta hai.' },
        { word: 'Jeans', pron: 'Jeenz', pos: 'noun', meaning: 'Jeans', senEn: 'She likes blue jeans.', senHi: 'Use neeli jeans pasand hai.' },
        { word: 'Tie', pron: 'Taai', pos: 'noun', meaning: 'Tie', senEn: 'He wears a tie to work.', senHi: 'Woh kaam par tie pehanta hai.' },
        { word: 'Uniform', pron: 'Yoo-ni-form', pos: 'noun', meaning: 'Vardi', senEn: 'Students wear a uniform.', senHi: 'Vidyarthi vardi pehante hain.' },
        { word: 'Umbrella', pron: 'Am-bre-la', pos: 'noun', meaning: 'Chhata', senEn: 'Take an umbrella, it may rain.', senHi: 'Chhata le jao, baarish ho sakti hai.' }
    ],
    116: [
        { word: 'Glasses', pron: 'Glae-siz', pos: 'noun', meaning: 'Chashma', senEn: 'He wears glasses.', senHi: 'Woh chashma pehanta hai.' },
        { word: 'Ring', pron: 'Ring', pos: 'noun', meaning: 'Anguthi', senEn: 'She wears a gold ring.', senHi: 'Woh sone ki anguthi pehanti hai.' },
        { word: 'Necklace', pron: 'Nek-lis', pos: 'noun', meaning: 'Haar', senEn: 'She wears a necklace.', senHi: 'Woh haar pehanti hai.' },
        { word: 'Bracelet', pron: 'Breys-lit', pos: 'noun', meaning: 'Kangan', senEn: 'She wears a silver bracelet.', senHi: 'Woh chandi ka kangan pehanti hai.' },
        { word: 'Earring', pron: 'Ir-ring', pos: 'noun', meaning: 'Baali (kaan ki)', senEn: 'She wears earrings.', senHi: 'Woh baaliyan pehanti hai.' }
    ],
    117: [
        { word: 'Wallet', pron: 'Wa-let', pos: 'noun', meaning: 'Bataua / Wallet', senEn: 'He put money in his wallet.', senHi: 'Usne apne wallet mein paise rakhe.' },
        { word: 'Purse', pron: 'Purs', pos: 'noun', meaning: 'Purse', senEn: 'She carries a small purse.', senHi: 'Woh ek chhota purse rakhti hai.' },
        { word: 'Handbag', pron: 'Haend-baeg', pos: 'noun', meaning: 'Haathon ka bag', senEn: 'She has a new handbag.', senHi: 'Uske paas naya handbag hai.' },
        { word: 'Button', pron: 'Ba-tan', pos: 'noun', meaning: 'Button', senEn: 'This button is broken.', senHi: 'Yeh button toota hua hai.' }
    ],
    118: [
        { word: 'Book', pron: 'Buk', pos: 'noun', meaning: 'Kitaab', senEn: 'Read this book.', senHi: 'Yeh kitaab padho.' },
        { word: 'Pen', pron: 'Pen', pos: 'noun', meaning: 'Kalam / Pen', senEn: 'Give me a pen.', senHi: 'Mujhe ek pen do.' },
        { word: 'School', pron: 'Skool', pos: 'noun', meaning: 'School', senEn: 'I go to school.', senHi: 'Main school jata hoon.' },
        { word: 'Learn', pron: 'Lurn', pos: 'verb', meaning: 'Seekhna', senEn: 'I want to learn English.', senHi: 'Main English seekhna chahta hoon.' },
        { word: 'Teach', pron: 'Teech', pos: 'verb', meaning: 'Sikhana', senEn: 'She will teach us English.', senHi: 'Woh hume English sikhayegi.' }
    ],
    119: [
        { word: 'Study', pron: 'Sta-dee', pos: 'verb', meaning: 'Padhaai karna', senEn: 'I study every evening.', senHi: 'Main har shaam padhaai karta hoon.' },
        { word: 'Practice', pron: 'Prae-ktis', pos: 'verb', meaning: 'Abhyaas karna', senEn: 'I practice English daily.', senHi: 'Main roz English ka abhyaas karta hoon.' },
        { word: 'Pencil', pron: 'Pen-sal', pos: 'noun', meaning: 'Pencil', senEn: 'Write with a pencil.', senHi: 'Pencil se likho.' },
        { word: 'Desk', pron: 'Desk', pos: 'noun', meaning: 'Mez (padhne ki)', senEn: 'I sit at my desk.', senHi: 'Main apni desk par baithta hoon.' },
        { word: 'Teacher', pron: 'Tee-char', pos: 'noun', meaning: 'Adhyaapak / Teacher', senEn: 'Our teacher is kind.', senHi: 'Hamare teacher dayalu hain.' }
    ],
    120: [
        { word: 'Student', pron: 'Styoo-dent', pos: 'noun', meaning: 'Vidyarthi', senEn: 'She is a good student.', senHi: 'Woh ek achhi vidyarthi hai.' },
        { word: 'Class', pron: 'Klaas', pos: 'noun', meaning: 'Kaksha / Class', senEn: 'Our class starts at nine.', senHi: 'Hamari class nau baje shuru hoti hai.' },
        { word: 'Lesson', pron: 'Le-san', pos: 'noun', meaning: 'Paath / Lesson', senEn: 'Today\'s lesson is easy.', senHi: 'Aaj ka lesson aasan hai.' },
        { word: 'Page', pron: 'Peyj', pos: 'noun', meaning: 'Panna', senEn: 'Open page ten.', senHi: 'Panna das kholo.' },
        { word: 'Letter', pron: 'Le-tar', pos: 'noun', meaning: 'Akshar / Chitthi', senEn: 'Write the letter A.', senHi: 'Akshar A likho.' }
    ],
    121: [
        { word: 'Word', pron: 'Wurd', pos: 'noun', meaning: 'Shabd', senEn: 'Learn this new word.', senHi: 'Yeh naya shabd seekho.' },
        { word: 'Question', pron: 'Kwes-chan', pos: 'noun', meaning: 'Sawaal / Prashn', senEn: 'Answer this question.', senHi: 'Is sawaal ka jawab do.' },
        { word: 'Spelling', pron: 'Spe-ling', pos: 'noun', meaning: 'Vartani / Spelling', senEn: 'Check your spelling.', senHi: 'Apni spelling check karo.' },
        { word: 'Test', pron: 'Test', pos: 'noun', meaning: 'Pareeksha / Test', senEn: 'We have a test today.', senHi: 'Aaj hamara test hai.' },
        { word: 'Homework', pron: 'Hom-wurk', pos: 'noun', meaning: 'Ghar ka kaam (padhai)', senEn: 'Do your homework.', senHi: 'Apna homework karo.' }
    ],
    122: [
        { word: 'Exam', pron: 'Ig-zaem', pos: 'noun', meaning: 'Pareeksha', senEn: 'The exam is next week.', senHi: 'Pareeksha agle hafte hai.' },
        { word: 'Mistake', pron: 'Mis-teyk', pos: 'noun', meaning: 'Galti', senEn: 'I made a small mistake.', senHi: 'Maine ek chhoti galti ki.' },
        { word: 'Correct', pron: 'Ka-rekt', pos: 'noun', meaning: 'Sahi', senEn: 'Your answer is correct.', senHi: 'Tumhara jawab sahi hai.' },
        { word: 'Grade', pron: 'Greyd', pos: 'noun', meaning: 'Grade / Darja', senEn: 'She got a good grade.', senHi: 'Use achha grade mila.' },
        { word: 'Subject', pron: 'Sab-jikt', pos: 'noun', meaning: 'Vishay', senEn: 'English is my favorite subject.', senHi: 'English mera pasandeeda vishay hai.' }
    ],
    123: [
        { word: 'Board', pron: 'Bord', pos: 'noun', meaning: 'Board / Takhta', senEn: 'Write on the board.', senHi: 'Board par likho.' },
        { word: 'Chalk', pron: 'Chauk', pos: 'noun', meaning: 'Chalk', senEn: 'The teacher used chalk.', senHi: 'Teacher ne chalk ka istemaal kiya.' }
    ],
    124: [
        { word: 'Happy', pron: 'Hae-pee', pos: 'adjective', meaning: 'Khush', senEn: 'She is very happy.', senHi: 'Woh bahut khush hai.' },
        { word: 'Like', pron: 'Laaik', pos: 'verb', meaning: 'Pasand karna', senEn: 'I like this place.', senHi: 'Mujhe yeh jagah pasand hai.' },
        { word: 'Love', pron: 'Lav', pos: 'noun', meaning: 'Pyaar', senEn: 'I love my family.', senHi: 'Main apne parivaar se pyaar karta hoon.' },
        { word: 'Hate', pron: 'Heyt', pos: 'noun', meaning: 'Nafrat', senEn: 'Don\'t hate anyone.', senHi: 'Kisi se nafrat mat karo.' },
        { word: 'Angry', pron: 'Aeng-ree', pos: 'adjective', meaning: 'Gussa', senEn: 'Why are you angry?', senHi: 'Tum gussa kyun ho?' }
    ],
    125: [
        { word: 'Sad', pron: 'Saed', pos: 'adjective', meaning: 'Udaas', senEn: 'She is looking sad.', senHi: 'Woh udaas lag rahi hai.' },
        { word: 'Afraid', pron: 'A-freyd', pos: 'adjective', meaning: 'Dara hua', senEn: 'I am not afraid.', senHi: 'Main dara hua nahi hoon.' },
        { word: 'Tired', pron: 'Taayrd', pos: 'adjective', meaning: 'Thaka hua', senEn: 'I am very tired.', senHi: 'Main bahut thaka hua hoon.' },
        { word: 'Excited', pron: 'Ek-saai-ted', pos: 'adjective', meaning: 'Utsahit', senEn: 'I am excited for the game.', senHi: 'Main game ke liye utsahit hoon.' },
        { word: 'Hope', pron: 'Hop', pos: 'noun', meaning: 'Umeed', senEn: 'I hope you are fine.', senHi: 'Mujhe umeed hai tum theek ho.' }
    ],
    126: [
        { word: 'Dream', pron: 'Dreem', pos: 'noun', meaning: 'Sapna', senEn: 'I had a good dream.', senHi: 'Mujhe ek achha sapna aaya.' },
        { word: 'Sure', pron: 'Shor', pos: 'adjective', meaning: 'Pakka / Yakeen', senEn: 'Are you sure?', senHi: 'Kya tumhe pakka yakeen hai?' },
        { word: 'Proud', pron: 'Praaud', pos: 'adjective', meaning: 'Garv', senEn: 'I am proud of you.', senHi: 'Mujhe tum par garv hai.' },
        { word: 'Jealous', pron: 'Je-las', pos: 'adjective', meaning: 'Jalan', senEn: 'Don\'t be jealous.', senHi: 'Jalan mat karo.' },
        { word: 'Surprised', pron: 'Sar-praaizd', pos: 'adjective', meaning: 'Hairaan', senEn: 'I am surprised.', senHi: 'Main hairaan hoon.' }
    ],
    127: [
        { word: 'Bored', pron: 'Bord', pos: 'adjective', meaning: 'Oob jana', senEn: 'I am getting bored.', senHi: 'Main bore ho raha hoon.' },
        { word: 'Nervous', pron: 'Nar-vas', pos: 'adjective', meaning: 'Ghabraya hua', senEn: 'I feel nervous.', senHi: 'Main ghabraya hua mehsoos kar raha hoon.' },
        { word: 'Joy', pron: 'Joi', pos: 'noun', meaning: 'Khushi', senEn: 'Tears of joy.', senHi: 'Khushi ke aansu.' },
        { word: 'Sorrow', pron: 'So-ro', pos: 'noun', meaning: 'Dukh', senEn: 'I feel sorrow for him.', senHi: 'Mujhe uske liye dukh hai.' },
        { word: 'Pity', pron: 'Pi-tee', pos: 'noun', meaning: 'Taras / Daya', senEn: 'Have some pity.', senHi: 'Thoda taras khao.' }
    ],
    128: [
        { word: 'Feel', pron: 'Feel', pos: 'verb', meaning: 'Mahsoos karna', senEn: 'I feel happy today.', senHi: 'Main aaj khush mahsoos kar raha hoon.' },
        { word: 'Scared', pron: 'Skerd', pos: 'adjective', meaning: 'Dara hua', senEn: 'She is scared of the dark.', senHi: 'Woh andhere se darti hai.' },
        { word: 'Worried', pron: 'Wa-reed', pos: 'adjective', meaning: 'Chintit', senEn: 'I am worried about the exam.', senHi: 'Mujhe pareeksha ki chinta hai.' },
        { word: 'Confused', pron: 'Kan-fyoozd', pos: 'adjective', meaning: 'Uljhan mein', senEn: 'I am confused about this.', senHi: 'Main isse uljhan mein hoon.' },
        { word: 'Shy', pron: 'Shaai', pos: 'adjective', meaning: 'Sharmeela', senEn: 'She is very shy.', senHi: 'Woh bahut sharmeeli hai.' }
    ],
    129: [
        { word: 'Lonely', pron: 'Lon-lee', pos: 'adjective', meaning: 'Akela', senEn: 'He feels lonely sometimes.', senHi: 'Woh kabhi kabhi akela mahsoos karta hai.' },
        { word: 'Comfortable', pron: 'Kam-far-ta-bal', pos: 'adjective', meaning: 'Aaraamdayak', senEn: 'This chair is comfortable.', senHi: 'Yeh kursi aaraamdayak hai.' },
        { word: 'Uncomfortable', pron: 'An-kam-far-ta-bal', pos: 'adjective', meaning: 'Asuvidhaajanak', senEn: 'This bed is uncomfortable.', senHi: 'Yeh bistar asuvidhaajanak hai.' }
    ],
    130: [
        { word: 'Brave', pron: 'Breyv', pos: 'adjective', meaning: 'Bahadur', senEn: 'He is a brave soldier.', senHi: 'Woh ek bahadur sipahi hai.' },
        { word: 'Lazy', pron: 'Ley-zee', pos: 'adjective', meaning: 'Aalsi', senEn: 'Don\'t be lazy.', senHi: 'Aalsi mat bano.' },
        { word: 'Active', pron: 'Aek-tiv', pos: 'adjective', meaning: 'Phurteela', senEn: 'Be active in class.', senHi: 'Class mein phurteele raho.' },
        { word: 'Calm', pron: 'Kaam', pos: 'adjective', meaning: 'Shaant', senEn: 'Keep calm.', senHi: 'Shaant raho.' },
        { word: 'Careful', pron: 'Keyr-ful', pos: 'adjective', meaning: 'Savdhaan', senEn: 'Be careful on the road.', senHi: 'Sadak par savdhaan raho.' }
    ],
    131: [
        { word: 'Careless', pron: 'Keyr-les', pos: 'adjective', meaning: 'Laparwah', senEn: 'He is a careless boy.', senHi: 'Woh ek laparwah ladka hai.' },
        { word: 'Kind', pron: 'Kaaind', pos: 'adjective', meaning: 'Dayalu', senEn: 'Be kind to animals.', senHi: 'Jaanwaron ke prati dayalu bano.' },
        { word: 'Cruel', pron: 'Kroo-el', pos: 'adjective', meaning: 'Nirdayi / Zalim', senEn: 'Don\'t be cruel.', senHi: 'Zalim mat bano.' },
        { word: 'Honest', pron: 'O-nest', pos: 'adjective', meaning: 'Imaandaar', senEn: 'He is an honest man.', senHi: 'Woh ek imaandaar aadmi hai.' },
        { word: 'Clever', pron: 'Kle-var', pos: 'adjective', meaning: 'Chalaak', senEn: 'The fox is clever.', senHi: 'Lomdi chalaak hai.' }
    ],
    132: [
        { word: 'Smart', pron: 'Smaart', pos: 'adjective', meaning: 'Hoshiyar', senEn: 'You are very smart.', senHi: 'Tum bahut hoshiyar ho.' },
        { word: 'Stupid', pron: 'Styoo-pid', pos: 'adjective', meaning: 'Bewakoof', senEn: 'That was a stupid mistake.', senHi: 'Woh ek bewakoofi bhari galti thi.' },
        { word: 'Wise', pron: 'Waaiz', pos: 'adjective', meaning: 'Samajhdaar', senEn: 'He is a wise old man.', senHi: 'Woh ek samajhdaar boodha aadmi hai.' },
        { word: 'Crazy', pron: 'Krey-zee', pos: 'adjective', meaning: 'Paagal', senEn: 'Are you crazy?', senHi: 'Kya tum paagal ho?' },
        { word: 'Polite', pron: 'Pa-laait', pos: 'adjective', meaning: 'Vinamra', senEn: 'She is very polite.', senHi: 'Woh bahut vinamra hai.' }
    ],
    133: [
        { word: 'Rude', pron: 'Rood', pos: 'adjective', meaning: 'Asabhya', senEn: 'Don\'t be rude to elders.', senHi: 'Bado ke saath asabhya mat bano.' },
        { word: 'Patient', pron: 'Pey-shant', pos: 'adjective', meaning: 'Dhairyavaan', senEn: 'Be patient with children.', senHi: 'Bachcho ke saath dhairyavaan raho.' },
        { word: 'Impatient', pron: 'Im-pey-shant', pos: 'adjective', meaning: 'Aadhirya', senEn: 'He is impatient in traffic.', senHi: 'Woh traffic mein aadhirya ho jaata hai.' },
        { word: 'Curious', pron: 'Kyoo-ree-as', pos: 'adjective', meaning: 'Jigyaasu', senEn: 'The child is very curious.', senHi: 'Bachcha bahut jigyaasu hai.' }
    ],
    134: [
        { word: 'Good', pron: 'Gud', pos: 'adjective', meaning: 'Achha', senEn: 'This is very good.', senHi: 'Yeh bahut achha hai.' },
        { word: 'Bad', pron: 'Baed', pos: 'adjective', meaning: 'Bura / Kharaab', senEn: 'This is a bad habit.', senHi: 'Yeh buri aadat hai.' },
        { word: 'Big', pron: 'Big', pos: 'adjective', meaning: 'Bada', senEn: 'That is a big car.', senHi: 'Woh ek badi car hai.' },
        { word: 'Small', pron: 'Smaul', pos: 'adjective', meaning: 'Chhota', senEn: 'I have a small phone.', senHi: 'Mere paas ek chhota phone hai.' },
        { word: 'Hot', pron: 'Hot', pos: 'adjective', meaning: 'Garam', senEn: 'The tea is hot.', senHi: 'Chai garam hai.' }
    ],
    135: [
        { word: 'Cold', pron: 'Kold', pos: 'adjective', meaning: 'Thanda', senEn: 'The water is cold.', senHi: 'Paani thanda hai.' },
        { word: 'New', pron: 'Nyoo', pos: 'adjective', meaning: 'Naya', senEn: 'I have a new phone.', senHi: 'Mere paas naya phone hai.' },
        { word: 'Old', pron: 'Old', pos: 'adjective', meaning: 'Purana / Boodha', senEn: 'This car is old.', senHi: 'Yeh car purani hai.' },
        { word: 'Beautiful', pron: 'Byoo-ti-ful', pos: 'adjective', meaning: 'Sundar / Khoobsurat', senEn: 'The flower is beautiful.', senHi: 'Phool sundar hai.' },
        { word: 'Fast', pron: 'Faast', pos: 'adjective', meaning: 'Tez', senEn: 'Run fast.', senHi: 'Tez daudo.' }
    ],
    136: [
        { word: 'Slow', pron: 'Slo', pos: 'adjective', meaning: 'Dheere', senEn: 'Walk slow.', senHi: 'Dheere chalo.' },
        { word: 'Right', pron: 'Raait', pos: 'adjective', meaning: 'Sahi / Daanya', senEn: 'You are right.', senHi: 'Tum sahi ho.' },
        { word: 'Wrong', pron: 'Rong', pos: 'adjective', meaning: 'Galat', senEn: 'This is wrong.', senHi: 'Yeh galat hai.' },
        { word: 'High', pron: 'Haai', pos: 'adjective', meaning: 'Ooncha', senEn: 'The wall is high.', senHi: 'Deewar oonchi hai.' },
        { word: 'Low', pron: 'Lo', pos: 'adjective', meaning: 'Neecha', senEn: 'The battery is low.', senHi: 'Battery kam (neechi) hai.' }
    ],
    137: [
        { word: 'Early', pron: 'Er-lee', pos: 'adjective', meaning: 'Jaldi', senEn: 'Wake up early.', senHi: 'Jaldi utho.' },
        { word: 'Late', pron: 'Leyt', pos: 'adjective', meaning: 'Der', senEn: 'Don\'t be late.', senHi: 'Der mat karna.' },
        { word: 'Hard', pron: 'Haard', pos: 'adjective', meaning: 'Kathin / Sakht', senEn: 'This work is hard.', senHi: 'Yeh kaam kathin hai.' },
        { word: 'Soft', pron: 'Soft', pos: 'adjective', meaning: 'Naram', senEn: 'The bed is soft.', senHi: 'Bistar naram hai.' },
        { word: 'Easy', pron: 'Ee-zee', pos: 'adjective', meaning: 'Aasaan', senEn: 'This is very easy.', senHi: 'Yeh bahut aasaan hai.' }
    ],
    138: [
        { word: 'Weak', pron: 'Week', pos: 'adjective', meaning: 'Kamzor', senEn: 'He is feeling weak.', senHi: 'Woh kamzor mehsoos kar raha hai.' },
        { word: 'Strong', pron: 'Strong', pos: 'adjective', meaning: 'Mazboot / Takatwar', senEn: 'You are very strong.', senHi: 'Tum bahut takatwar ho.' },
        { word: 'Long', pron: 'Long', pos: 'adjective', meaning: 'Lamba', senEn: 'The road is long.', senHi: 'Raasta lamba hai.' },
        { word: 'Short', pron: 'Short', pos: 'adjective', meaning: 'Chhota', senEn: 'My hair is short.', senHi: 'Mere baal chhote hain.' },
        { word: 'Wide', pron: 'Waaid', pos: 'adjective', meaning: 'Chauda', senEn: 'The river is wide.', senHi: 'Nadi chaudi hai.' }
    ],
    139: [
        { word: 'Narrow', pron: 'Nae-ro', pos: 'adjective', meaning: 'Sankra / Patla', senEn: 'The street is narrow.', senHi: 'Gali sankri hai.' },
        { word: 'Heavy', pron: 'He-vee', pos: 'adjective', meaning: 'Bhaari', senEn: 'The box is heavy.', senHi: 'Dabba bhaari hai.' },
        { word: 'Thick', pron: 'Thik', pos: 'adjective', meaning: 'Mota (Cheez ke liye)', senEn: 'This book is thick.', senHi: 'Yeh kitab moti hai.' },
        { word: 'Thin', pron: 'Thin', pos: 'adjective', meaning: 'Patla', senEn: 'The paper is thin.', senHi: 'Kaagaz patla hai.' },
        { word: 'True', pron: 'Troo', pos: 'adjective', meaning: 'Sach', senEn: 'This story is true.', senHi: 'Yeh kahani sach hai.' }
    ],
    140: [
        { word: 'False', pron: 'Fauls', pos: 'adjective', meaning: 'Jhooth / Galat', senEn: 'That is a false news.', senHi: 'Woh jhoothi khabar hai.' },
        { word: 'Important', pron: 'Im-por-tant', pos: 'adjective', meaning: 'Zaroori', senEn: 'This is very important.', senHi: 'Yeh bahut zaroori hai.' },
        { word: 'Real', pron: 'Ree-yal', pos: 'adjective', meaning: 'Asli', senEn: 'Is this a real diamond?', senHi: 'Kya yeh asli heera hai?' },
        { word: 'Fake', pron: 'Feyk', pos: 'adjective', meaning: 'Nakli', senEn: 'This money is fake.', senHi: 'Yeh paisa nakli hai.' },
        { word: 'Rich', pron: 'Rich', pos: 'adjective', meaning: 'Ameer', senEn: 'They are very rich.', senHi: 'Woh bahut ameer hain.' }
    ],
    141: [
        { word: 'Poor', pron: 'Poor', pos: 'adjective', meaning: 'Gareeb', senEn: 'Help the poor people.', senHi: 'Gareeb logon ki madad karo.' },
        { word: 'Young', pron: 'Yang', pos: 'adjective', meaning: 'Jawan', senEn: 'He is a young boy.', senHi: 'Woh ek jawan ladka hai.' },
        { word: 'Busy', pron: 'Bi-zee', pos: 'adjective', meaning: 'Vyast', senEn: 'I am very busy.', senHi: 'Main bahut vyast hoon.' },
        { word: 'Free', pron: 'Free', pos: 'adjective', meaning: 'Azaad / Khaali / Muft', senEn: 'Are you free today?', senHi: 'Kya tum aaj khaali ho?' },
        { word: 'Safe', pron: 'Seyf', pos: 'adjective', meaning: 'Surakshit', senEn: 'You are safe here.', senHi: 'Tum yahan surakshit ho.' }
    ],
    142: [
        { word: 'Dangerous', pron: 'Deyn-ja-ras', pos: 'adjective', meaning: 'Khatarnaak', senEn: 'Fire is dangerous.', senHi: 'Aag khatarnaak hai.' },
        { word: 'Lucky', pron: 'La-kee', pos: 'adjective', meaning: 'Kismat wala', senEn: 'You are very lucky.', senHi: 'Tum bahut kismat wale ho.' },
        { word: 'Empty', pron: 'Emp-tee', pos: 'adjective', meaning: 'Khaali', senEn: 'The bottle is empty.', senHi: 'Botal khaali hai.' },
        { word: 'Full', pron: 'Ful', pos: 'adjective', meaning: 'Bhara hua', senEn: 'The glass is full.', senHi: 'Glass bhara hua hai.' },
        { word: 'Deep', pron: 'Deep', pos: 'adjective', meaning: 'Gehra', senEn: 'The water is deep.', senHi: 'Paani gehra hai.' }
    ],
    143: [
        { word: 'Shallow', pron: 'Shae-lo', pos: 'adjective', meaning: 'Kam gehra / Uthla', senEn: 'The river is shallow here.', senHi: 'Nadi yahan uthli hai.' },
        { word: 'Tall', pron: 'Taul', pos: 'adjective', meaning: 'Lamba (Height)', senEn: 'He is very tall.', senHi: 'Woh bahut lamba hai.' },
        { word: 'Flat', pron: 'Flaet', pos: 'adjective', meaning: 'Samtal / Chipta', senEn: 'The surface is flat.', senHi: 'Satah samtal hai.' },
        { word: 'Round', pron: 'Raaund', pos: 'adjective', meaning: 'Gol', senEn: 'The ball is round.', senHi: 'Ball gol hai.' },
        { word: 'Straight', pron: 'Streyt', pos: 'adjective', meaning: 'Seedha', senEn: 'Go straight.', senHi: 'Seedhe jao.' }
    ],
    144: [
        { word: 'Pretty', pron: 'Pri-tee', pos: 'adjective', meaning: 'Pyaari / Sundar', senEn: 'She looks pretty.', senHi: 'Woh pyaari lag rahi hai.' },
        { word: 'Ugly', pron: 'Ag-lee', pos: 'adjective', meaning: 'Badsurat', senEn: 'The monster was ugly.', senHi: 'Rakshas badsurat tha.' },
        { word: 'Cute', pron: 'Kyoot', pos: 'adjective', meaning: 'Pyaara', senEn: 'The baby is so cute.', senHi: 'Bachha bahut pyaara hai.' },
        { word: 'Handsome', pron: 'Haend-sam', pos: 'adjective', meaning: 'Sundar (Aadmi)', senEn: 'He is a handsome man.', senHi: 'Woh ek sundar aadmi hai.' },
        { word: 'Blind', pron: 'Blaaind', pos: 'adjective', meaning: 'Andha', senEn: 'The blind man is crossing the road.', senHi: 'Andha aadmi sadak paar kar raha hai.' }
    ],
    145: [
        { word: 'Deaf', pron: 'Def', pos: 'adjective', meaning: 'Behra', senEn: 'He is deaf from birth.', senHi: 'Woh janam se behra hai.' },
        { word: 'Dumb', pron: 'Dam', pos: 'adjective', meaning: 'Goonga', senEn: 'He is deaf and dumb.', senHi: 'Woh behra aur goonga hai.' },
        { word: 'Loud', pron: 'Laaud', pos: 'adjective', meaning: 'Tez aawaaz', senEn: 'The music is too loud.', senHi: 'Music bahut tez hai.' },
        { word: 'Quiet', pron: 'Kwaa-yat', pos: 'adjective', meaning: 'Shaant', senEn: 'Keep quiet in the library.', senHi: 'Library mein shaant raho.' },
        { word: 'Shiny', pron: 'Shaai-nee', pos: 'adjective', meaning: 'Chamkeela', senEn: 'The car is shiny.', senHi: 'Car chamkeeli hai.' }
    ],
    146: [
        { word: 'Dull', pron: 'Dal', pos: 'adjective', meaning: 'Pheeka / Feeka', senEn: 'The paint looks dull.', senHi: 'Paint pheeka lag raha hai.' },
        { word: 'Rough', pron: 'Raf', pos: 'adjective', meaning: 'Khurdura', senEn: 'The road is rough.', senHi: 'Sadak khurduri hai.' },
        { word: 'Smooth', pron: 'Smooth', pos: 'adjective', meaning: 'Chikna', senEn: 'The stone is smooth.', senHi: 'Patthar chikna hai.' },
        { word: 'Sharp', pron: 'Shaarp', pos: 'adjective', meaning: 'Tez (Dhaar)', senEn: 'The knife is sharp.', senHi: 'Chaaku tez (dhaar wala) hai.' },
        { word: 'Blunt', pron: 'Blant', pos: 'adjective', meaning: 'Bina dhaar ka', senEn: 'This pencil is blunt.', senHi: 'Yeh pencil ki nok aage se moti/bina dhaar ki hai.' }
    ],
    147: [
        { word: 'Messy', pron: 'Me-see', pos: 'adjective', meaning: 'Bikhra hua / Ganda', senEn: 'Your room is messy.', senHi: 'Tumhara kamra bikhra hua hai.' },
        { word: 'Hungry', pron: 'Han-gree', pos: 'adjective', meaning: 'Bhookha', senEn: 'I am very hungry.', senHi: 'Main bahut bhookha hoon.' },
        { word: 'Thirsty', pron: 'Thurs-tee', pos: 'adjective', meaning: 'Pyaasa', senEn: 'I am thirsty, give me water.', senHi: 'Main pyaasa hoon, mujhe paani do.' },
        { word: 'Sleepy', pron: 'Slee-pee', pos: 'adjective', meaning: 'Neend aana', senEn: 'I feel sleepy at night.', senHi: 'Raat ko mujhe neend aati hai.' },
        { word: 'Exciting', pron: 'Ik-saai-ting', pos: 'adjective', meaning: 'Rochak / Utsahvardhak', senEn: 'This game is exciting.', senHi: 'Yeh khel rochak hai.' }
    ],
    148: [
        { word: 'Boring', pron: 'Bo-ring', pos: 'adjective', meaning: 'Ubaau', senEn: 'This movie is boring.', senHi: 'Yeh movie ubaau hai.' },
        { word: 'Interesting', pron: 'In-tres-ting', pos: 'adjective', meaning: 'Dilchasp', senEn: 'This story is interesting.', senHi: 'Yeh kahani dilchasp hai.' },
        { word: 'Funny', pron: 'Fa-nee', pos: 'adjective', meaning: 'Majaakiya', senEn: 'He tells funny jokes.', senHi: 'Woh majaakiya chutkule sunata hai.' },
        { word: 'Serious', pron: 'Si-ree-as', pos: 'adjective', meaning: 'Gambheer', senEn: 'This is a serious problem.', senHi: 'Yeh ek gambheer samasya hai.' }
    ],
    149: [
        { word: 'Color', pron: 'Ka-lar', pos: 'noun', meaning: 'Rang', senEn: 'What is your favorite color?', senHi: 'Tumhara pasandeeda rang kya hai?' },
        { word: 'Red', pron: 'Red', pos: 'adjective', meaning: 'Laal', senEn: 'I have a red shirt.', senHi: 'Mere paas ek laal shirt hai.' },
        { word: 'Blue', pron: 'Bloo', pos: 'adjective', meaning: 'Neela', senEn: 'The sky is blue.', senHi: 'Aasman neela hai.' },
        { word: 'Black', pron: 'Blaek', pos: 'adjective', meaning: 'Kaala', senEn: 'He has a black dog.', senHi: 'Uske paas ek kaala kutta hai.' },
        { word: 'White', pron: 'Waait', pos: 'adjective', meaning: 'Safed', senEn: 'This is a white car.', senHi: 'Yeh ek safed car hai.' }
    ],
    150: [
        { word: 'Yellow', pron: 'Ye-lo', pos: 'adjective', meaning: 'Peela', senEn: 'The sun is yellow.', senHi: 'Sooraj peela hai.' },
        { word: 'Green', pron: 'Green', pos: 'adjective', meaning: 'Hara', senEn: 'The grass is green.', senHi: 'Ghaas hari hai.' },
        { word: 'Orange', pron: 'O-rinj', pos: 'adjective', meaning: 'Narangi', senEn: 'I have an orange bag.', senHi: 'Mere paas narangi bag hai.' },
        { word: 'Pink', pron: 'Pink', pos: 'adjective', meaning: 'Gulabi', senEn: 'She likes pink.', senHi: 'Use gulabi pasand hai.' },
        { word: 'Brown', pron: 'Braaun', pos: 'adjective', meaning: 'Bhoora', senEn: 'The dog is brown.', senHi: 'Kutta bhoora hai.' }
    ],
    151: [
        { word: 'Grey', pron: 'Grey', pos: 'adjective', meaning: 'Slety', senEn: 'The cloud is grey.', senHi: 'Baadal slety hai.' },
        { word: 'Circle', pron: 'Sar-kal', pos: 'noun', meaning: 'Gol / Chakra', senEn: 'Draw a circle.', senHi: 'Ek gol banao.' },
        { word: 'Square', pron: 'Skweyr', pos: 'noun', meaning: 'Chaukor', senEn: 'The box is a square.', senHi: 'Dabba chaukor hai.' },
        { word: 'Line', pron: 'Laain', pos: 'noun', meaning: 'Rekha / Line', senEn: 'Draw a straight line.', senHi: 'Ek seedhi line kheencho.' },
        { word: 'Shape', pron: 'Sheyp', pos: 'noun', meaning: 'Aakaar', senEn: 'What is its shape?', senHi: 'Iska aakaar kya hai?' }
    ],
    152: [
        { word: 'Size', pron: 'Saaiz', pos: 'noun', meaning: 'Naap / Size', senEn: 'Check the size.', senHi: 'Size check karo.' },
        { word: 'Half', pron: 'Haaf', pos: 'noun', meaning: 'Aadha', senEn: 'Give me half an apple.', senHi: 'Mujhe aadha seb do.' },
        { word: 'Quarter', pron: 'Kwor-tar', pos: 'noun', meaning: 'Ek chauthai (1/4)', senEn: 'Cut it into a quarter.', senHi: 'Ise ek chauthai hisse mein kaato.' },
        { word: 'Whole', pron: 'Hol', pos: 'noun', meaning: 'Poora', senEn: 'He ate the whole cake.', senHi: 'Usne poora cake kha liya.' },
        { word: 'Point', pron: 'Point', pos: 'noun', meaning: 'Bindu / Nok', senEn: 'Look at this point.', senHi: 'Is bindu ko dekho.' }
    ],
    153: [
        { word: 'Wood', pron: 'Wud', pos: 'noun', meaning: 'Lakdi', senEn: 'The chair is made of wood.', senHi: 'Kursi lakdi ki bani hai.' },
        { word: 'Metal', pron: 'Me-tal', pos: 'noun', meaning: 'Dhatu / Metal', senEn: 'This coin is metal.', senHi: 'Yeh sikka dhatu ka hai.' },
        { word: 'Plastic', pron: 'Plaas-tik', pos: 'noun', meaning: 'Plastic', senEn: 'Don\'t burn plastic.', senHi: 'Plastic mat jalao.' },
        { word: 'Glass', pron: 'Glaas', pos: 'noun', meaning: 'Kaanch', senEn: 'The window is glass.', senHi: 'Khidki kaanch ki hai.' },
        { word: 'Cloth', pron: 'Kloth', pos: 'noun', meaning: 'Kapda', senEn: 'Wipe it with a cloth.', senHi: 'Ise ek kapde se ponch do.' }
    ],
    154: [
        { word: 'Cotton', pron: 'Ko-tan', pos: 'noun', meaning: 'Rui / Soot', senEn: 'Wear cotton shirts in summer.', senHi: 'Garmiyon mein soot ki shirt pehno.' },
        { word: 'Gold', pron: 'Gold', pos: 'noun', meaning: 'Sona', senEn: 'This ring is gold.', senHi: 'Yeh angoothi sone ki hai.' },
        { word: 'Silver', pron: 'Sil-var', pos: 'noun', meaning: 'Chaandi', senEn: 'I have a silver coin.', senHi: 'Mere paas ek chaandi ka sikka hai.' },
        { word: 'Iron', pron: 'Aai-ran', pos: 'noun', meaning: 'Loha', senEn: 'Iron is very strong.', senHi: 'Loha bahut mazboot hota hai.' },
        { word: 'Brick', pron: 'Brik', pos: 'noun', meaning: 'Eent', senEn: 'The wall is made of bricks.', senHi: 'Deewar eenton se bani hai.' }
    ],
    155: [
        { word: 'Dust', pron: 'Dast', pos: 'noun', meaning: 'Dhool', senEn: 'Clean the dust.', senHi: 'Dhool saaf karo.' },
        { word: 'Mud', pron: 'Mad', pos: 'noun', meaning: 'Keechad', senEn: 'Don\'t step in the mud.', senHi: 'Keechad mein mat pair rakho.' },
        { word: 'Ash', pron: 'Aesh', pos: 'noun', meaning: 'Raakh', senEn: 'The fire turned to ash.', senHi: 'Aag raakh ban gayi.' },
        { word: 'Smoke', pron: 'Smok', pos: 'noun', meaning: 'Dhuaan', senEn: 'I see smoke in the sky.', senHi: 'Mujhe aasman mein dhuaan dikh raha hai.' },
        { word: 'Machine', pron: 'Ma-sheen', pos: 'noun', meaning: 'Machine', senEn: 'This machine is fast.', senHi: 'Yeh machine tez hai.' }
    ],
    156: [
        { word: 'Tool', pron: 'Tool', pos: 'noun', meaning: 'Auzaar', senEn: 'Give me that tool.', senHi: 'Mujhe woh auzaar do.' },
        { word: 'Weapon', pron: 'We-pan', pos: 'noun', meaning: 'Hathiyar', senEn: 'A gun is a weapon.', senHi: 'Bandook ek hathiyar hai.' },
        { word: 'Toy', pron: 'Toi', pos: 'noun', meaning: 'Khilona', senEn: 'The baby is playing with a toy.', senHi: 'Bachha khilone se khel raha hai.' },
        { word: 'Thread', pron: 'Thred', pos: 'noun', meaning: 'Dhaaga', senEn: 'I need a black thread.', senHi: 'Mujhe kaala dhaaga chahiye.' },
        { word: 'Needle', pron: 'Nee-dal', pos: 'noun', meaning: 'Sui', senEn: 'Pass me the needle.', senHi: 'Mujhe sui pakdao.' }
    ],
    157: [
        { word: 'Up', pron: 'Ap', pos: 'noun', meaning: 'Oopar', senEn: 'Look up.', senHi: 'Oopar dekho.' },
        { word: 'Down', pron: 'Daun', pos: 'noun', meaning: 'Neeche', senEn: 'Sit down.', senHi: 'Neeche baith jao.' },
        { word: 'Left', pron: 'Left', pos: 'noun', meaning: 'Baanya', senEn: 'Look to the left.', senHi: 'Baayen taraf dekho.' },
        { word: 'Top', pron: 'Top', pos: 'noun', meaning: 'Sabse oopar', senEn: 'Go to the top floor.', senHi: 'Sabse oopar wali manzil par jao.' },
        { word: 'Bottom', pron: 'Bo-tam', pos: 'noun', meaning: 'Sabse neeche', senEn: 'Look at the bottom.', senHi: 'Sabse neeche dekho.' }
    ],
    158: [
        { word: 'Front', pron: 'Frant', pos: 'noun', meaning: 'Saamne', senEn: 'Come to the front.', senHi: 'Saamne aao.' },
        { word: 'Back', pron: 'Baek', pos: 'noun', meaning: 'Peeche', senEn: 'Go to the back seat.', senHi: 'Peeche wali seat par jao.' },
        { word: 'Side', pron: 'Saaid', pos: 'noun', meaning: 'Bagal mein / Taraf', senEn: 'Stand by my side.', senHi: 'Meri taraf khade raho.' },
        { word: 'Surface', pron: 'Sar-fes', pos: 'noun', meaning: 'Satah', senEn: 'The surface is smooth.', senHi: 'Satah chikni hai.' },
        { word: 'Direction', pron: 'Di-rek-shan', pos: 'noun', meaning: 'Disha', senEn: 'Look in that direction.', senHi: 'Us disha mein dekho.' }
    ],
    159: [
        { word: 'Middle', pron: 'Mi-dal', pos: 'noun', meaning: 'Beech mein', senEn: 'Stand in the middle.', senHi: 'Beech mein khade ho jao.' },
        { word: 'Inside', pron: 'In-saaid', pos: 'noun', meaning: 'Andar', senEn: 'Come inside the house.', senHi: 'Ghar ke andar aao.' },
        { word: 'Outside', pron: 'Aaut-saaid', pos: 'noun', meaning: 'Bahar', senEn: 'Wait outside.', senHi: 'Bahar intezaar karo.' },
        { word: 'Ahead', pron: 'A-hed', pos: 'noun', meaning: 'Aage', senEn: 'Go straight ahead.', senHi: 'Seedhe aage jao.' }
    ],
    160: [
        { word: 'Money', pron: 'Ma-nee', pos: 'noun', meaning: 'Paisa', senEn: 'I need some money.', senHi: 'Mujhe thode paise chahiye.' },
        { word: 'Job', pron: 'Job', pos: 'noun', meaning: 'Naukri', senEn: 'He has a good job.', senHi: 'Uski achhi naukri hai.' },
        { word: 'World', pron: 'Wurld', pos: 'noun', meaning: 'Duniya', senEn: 'The world is round.', senHi: 'Duniya gol hai.' },
        { word: 'Life', pron: 'Laaif', pos: 'noun', meaning: 'Zindagi', senEn: 'Life is beautiful.', senHi: 'Zindagi khoobsurat hai.' },
        { word: 'Name', pron: 'Neym', pos: 'noun', meaning: 'Naam', senEn: 'What is your name?', senHi: 'Tumhara naam kya hai?' }
    ],
    161: [
        { word: 'Place', pron: 'Pleys', pos: 'noun', meaning: 'Jagah', senEn: 'This is a nice place.', senHi: 'Yeh ek achhi jagah hai.' },
        { word: 'Part', pron: 'Paart', pos: 'noun', meaning: 'Hissa', senEn: 'It is a part of life.', senHi: 'Yeh zindagi ka ek hissa hai.' },
        { word: 'Number', pron: 'Nam-bar', pos: 'noun', meaning: 'Number / Sankhya', senEn: 'Give me your number.', senHi: 'Mujhe apna number do.' },
        { word: 'Way', pron: 'Wey', pos: 'noun', meaning: 'Raasta / Tareeka', senEn: 'Show me the way.', senHi: 'Mujhe raasta dikhao.' },
        { word: 'Idea', pron: 'Aa-ee-dee-ya', pos: 'noun', meaning: 'Vichaar', senEn: 'That is a good idea.', senHi: 'Yeh ek achha vichaar hai.' }
    ],
    162: [
        { word: 'Mind', pron: 'Maaind', pos: 'noun', meaning: 'Dimaag', senEn: 'Keep this in your mind.', senHi: 'Yeh baat apne dimaag mein rakho.' },
        { word: 'More', pron: 'Mor', pos: 'noun', meaning: 'Zyaada', senEn: 'I need more time.', senHi: 'Mujhe zyaada waqt chahiye.' },
        { word: 'Weight', pron: 'Weyt', pos: 'noun', meaning: 'Vazan', senEn: 'What is its weight?', senHi: 'Iska vazan kya hai?' },
        { word: 'Public', pron: 'Pab-lik', pos: 'noun', meaning: 'Janta / Aam', senEn: 'This is a public park.', senHi: 'Yeh ek aam (public) park hai.' },
        { word: 'Private', pron: 'Praai-vet', pos: 'noun', meaning: 'Niji / Private', senEn: 'This is a private room.', senHi: 'Yeh ek niji kamra hai.' }
    ],
    163: [
        { word: 'Truth', pron: 'Trooth', pos: 'noun', meaning: 'Sach', senEn: 'Always speak the truth.', senHi: 'Hamesha sach bolo.' },
        { word: 'Lie', pron: 'Laai', pos: 'noun', meaning: 'Jhooth', senEn: 'Don\'t tell a lie.', senHi: 'Jhooth mat bolo.' },
        { word: 'Fact', pron: 'Faekt', pos: 'noun', meaning: 'Tathya / Haqeeqat', senEn: 'That is a fact.', senHi: 'Yeh ek haqeeqat hai.' },
        { word: 'Fiction', pron: 'Fik-shan', pos: 'noun', meaning: 'Kalpana / Banawati', senEn: 'This story is pure fiction.', senHi: 'Yeh kahani puri tarah kalpana hai.' },
        { word: 'Rule', pron: 'Rool', pos: 'noun', meaning: 'Niyam', senEn: 'Follow the rules.', senHi: 'Niyamo ka palan karo.' }
    ],
    164: [
        { word: 'Law', pron: 'Lau', pos: 'noun', meaning: 'Kanoon', senEn: 'Obey the law.', senHi: 'Kanoon mano.' },
        { word: 'Crime', pron: 'Kraaim', pos: 'noun', meaning: 'Jurm / Apraadh', senEn: 'Stealing is a crime.', senHi: 'Chori karna ek jurm hai.' },
        { word: 'Peace', pron: 'Pees', pos: 'noun', meaning: 'Shaanti', senEn: 'I want peace.', senHi: 'Mujhe shaanti chahiye.' },
        { word: 'War', pron: 'Wor', pos: 'noun', meaning: 'Yuddh / Jung', senEn: 'War is bad.', senHi: 'Jung buri hoti hai.' },
        { word: 'Success', pron: 'Sak-ses', pos: 'noun', meaning: 'Safalta', senEn: 'Hard work brings success.', senHi: 'Mehnat se safalta milti hai.' }
    ],
    165: [
        { word: 'Justice', pron: 'Jas-tis', pos: 'noun', meaning: 'Insaaf', senEn: 'We want justice.', senHi: 'Hamein insaaf chahiye.' },
        { word: 'Freedom', pron: 'Free-dam', pos: 'noun', meaning: 'Azaadi', senEn: 'Freedom is important.', senHi: 'Azaadi zaroori hai.' },
        { word: 'Power', pron: 'Pau-war', pos: 'noun', meaning: 'Taqat', senEn: 'Knowledge is power.', senHi: 'Gyaan hi taqat hai.' },
        { word: 'History', pron: 'His-tree', pos: 'noun', meaning: 'Itihaas', senEn: 'I am reading history.', senHi: 'Main itihaas padh raha hoon.' },
        { word: 'Science', pron: 'Saai-ans', pos: 'noun', meaning: 'Vigyan', senEn: 'Science is interesting.', senHi: 'Vigyan dilchasp hai.' }
    ],
    166: [
        { word: 'Nature', pron: 'Ney-char', pos: 'noun', meaning: 'Prakriti', senEn: 'Nature is beautiful.', senHi: 'Prakriti khoobsurat hai.' },
        { word: 'Magic', pron: 'Mae-jik', pos: 'noun', meaning: 'Jaadu', senEn: 'Do you believe in magic?', senHi: 'Kya tum jaadu par yakeen karte ho?' }
    ],
    167: [
        { word: 'Come', pron: 'Kam', pos: 'verb', meaning: 'Aao / Aana', senEn: 'Come here.', senHi: 'Idhar aao.' },
        { word: 'Go', pron: 'Go', pos: 'verb', meaning: 'Jao / Jaana', senEn: 'Go there.', senHi: 'Udhar jao.' },
        { word: 'Look', pron: 'Luk', pos: 'verb', meaning: 'Dekho', senEn: 'Look at this.', senHi: 'Isko dekho.' },
        { word: 'Help', pron: 'Help', pos: 'verb', meaning: 'Madad', senEn: 'Please help me.', senHi: 'Please meri madad karo.' },
        { word: 'Work', pron: 'Wark', pos: 'verb', meaning: 'Kaam', senEn: 'I have work today.', senHi: 'Mujhe aaj kaam hai.' }
    ],
    168: [
        { word: 'Stop', pron: 'Stop', pos: 'verb', meaning: 'Ruko', senEn: 'Stop right there.', senHi: 'Wahin ruko.' },
        { word: 'Eat', pron: 'Eet', pos: 'verb', meaning: 'Khaana (Action)', senEn: 'I want to eat.', senHi: 'Mujhe khaana hai.' },
        { word: 'Drink', pron: 'Drink', pos: 'verb', meaning: 'Peena', senEn: 'Drink some juice.', senHi: 'Thoda juice piyo.' },
        { word: 'Sleep', pron: 'Sleeeep', pos: 'verb', meaning: 'Sona', senEn: 'I need to sleep.', senHi: 'Mujhe sona hai.' },
        { word: 'Play', pron: 'Play', pos: 'verb', meaning: 'Khelna', senEn: 'I play cricket.', senHi: 'Main cricket khelta hoon.' }
    ],
    169: [
        { word: 'Run', pron: 'Run', pos: 'verb', meaning: 'Daudna', senEn: 'Run fast.', senHi: 'Tez daudo.' },
        { word: 'Walk', pron: 'Wauk', pos: 'verb', meaning: 'Chalna', senEn: 'Let\'s walk.', senHi: 'Chalo chalte hain.' },
        { word: 'Talk', pron: 'Tauk', pos: 'verb', meaning: 'Baat karna', senEn: 'Talk to me.', senHi: 'Mujhse baat karo.' },
        { word: 'Read', pron: 'Reed', pos: 'verb', meaning: 'Padhna', senEn: 'Read this book.', senHi: 'Yeh book padho.' },
        { word: 'Write', pron: 'Raait', pos: 'verb', meaning: 'Likhna', senEn: 'Write your name.', senHi: 'Apna naam likho.' }
    ],
    170: [
        { word: 'See', pron: 'See', pos: 'verb', meaning: 'Dekhna', senEn: 'I can see you.', senHi: 'Main tumhe dekh sakta hoon.' },
        { word: 'Hear', pron: 'Heer', pos: 'verb', meaning: 'Sunna', senEn: 'Can you hear me?', senHi: 'Kya tum mujhe sun sakte ho?' },
        { word: 'Give', pron: 'Giv', pos: 'verb', meaning: 'Dena', senEn: 'Give me the phone.', senHi: 'Mujhe phone do.' },
        { word: 'Take', pron: 'Teyk', pos: 'verb', meaning: 'Lena', senEn: 'Take this bag.', senHi: 'Yeh bag lo.' },
        { word: 'Open', pron: 'O-pen', pos: 'verb', meaning: 'Kholna', senEn: 'Open the door.', senHi: 'Darwaza kholo.' }
    ],
    171: [
        { word: 'Close', pron: 'Kloz', pos: 'verb', meaning: 'Band karna', senEn: 'Close the window.', senHi: 'Khidki band karo.' },
        { word: 'Buy', pron: 'Baay', pos: 'verb', meaning: 'Khareedna', senEn: 'I want to buy this.', senHi: 'Main yeh khareedna chahta hoon.' },
        { word: 'Sell', pron: 'Sel', pos: 'verb', meaning: 'Bechna', senEn: 'He will sell his car.', senHi: 'Woh apni car bechega.' },
        { word: 'Watch', pron: 'Wach', pos: 'verb', meaning: 'Dekhna (dhyan se)', senEn: 'I watch TV at night.', senHi: 'Main raat ko TV dekhta hoon.' }
    ],
    172: [
        { word: 'Know', pron: 'No', pos: 'verb', meaning: 'Jaan-na / Pata hona', senEn: 'I know you.', senHi: 'Main tumhe janta hoon.' },
        { word: 'Think', pron: 'Think', pos: 'verb', meaning: 'Sochna', senEn: 'I think it is good.', senHi: 'Mujhe lagta hai yeh achha hai.' },
        { word: 'Tell', pron: 'Tel', pos: 'verb', meaning: 'Batana', senEn: 'Tell me the truth.', senHi: 'Mujhe sach batao.' },
        { word: 'Ask', pron: 'Aask', pos: 'verb', meaning: 'Poochna', senEn: 'Ask him a question.', senHi: 'Usse ek sawal poocho.' },
        { word: 'Call', pron: 'Kaul', pos: 'verb', meaning: 'Bulaana / Call karna', senEn: 'Call me later.', senHi: 'Mujhe baad mein call karna.' }
    ],
    173: [
        { word: 'Find', pron: 'Faaind', pos: 'verb', meaning: 'Dhoondhna / Milna', senEn: 'Find my keys.', senHi: 'Meri chabiyan dhoondho.' },
        { word: 'Use', pron: 'Yooz', pos: 'verb', meaning: 'Istemaal karna', senEn: 'Use your phone.', senHi: 'Apna phone istemaal karo.' },
        { word: 'Make', pron: 'Meyk', pos: 'verb', meaning: 'Banana', senEn: 'Make some tea.', senHi: 'Thodi chai banao.' },
        { word: 'Say', pron: 'Say', pos: 'verb', meaning: 'Kehna', senEn: 'Say something.', senHi: 'Kuch kaho.' },
        { word: 'Do', pron: 'Doo', pos: 'verb', meaning: 'Karna', senEn: 'Do your work.', senHi: 'Apna kaam karo.' }
    ],
    174: [
        { word: 'Believe', pron: 'Bi-leev', pos: 'verb', meaning: 'Yakeen karna', senEn: 'Believe in yourself.', senHi: 'Apne aap par yakeen rakho.' },
        { word: 'Forget', pron: 'For-get', pos: 'verb', meaning: 'Bhoolna', senEn: 'Don\'t forget me.', senHi: 'Mujhe bhoolna mat.' },
        { word: 'Remember', pron: 'Ri-mem-bar', pos: 'verb', meaning: 'Yaad rakhna', senEn: 'I remember your name.', senHi: 'Mujhe tumhara naam yaad hai.' },
        { word: 'Mean', pron: 'Meen', pos: 'verb', meaning: 'Matlab hona', senEn: 'What does this word mean?', senHi: 'Is shabd ka kya matlab hai?' },
        { word: 'Understand', pron: 'An-dar-staend', pos: 'verb', meaning: 'Samajhna', senEn: 'I understand this lesson.', senHi: 'Main yeh lesson samajhta hoon.' }
    ],
    175: [
        { word: 'Choose', pron: 'Chooz', pos: 'verb', meaning: 'Chunna', senEn: 'Choose one color.', senHi: 'Ek rang chuno.' },
        { word: 'Decide', pron: 'Di-saaid', pos: 'verb', meaning: 'Faisla karna', senEn: 'We must decide now.', senHi: 'Hume abhi faisla karna hoga.' },
        { word: 'Imagine', pron: 'I-mae-jin', pos: 'verb', meaning: 'Kalpana karna', senEn: 'Imagine a big house.', senHi: 'Ek bade ghar ki kalpana karo.' },
        { word: 'Matter', pron: 'Mae-tar', pos: 'verb', meaning: 'Mahatva rakhna', senEn: 'This does not matter.', senHi: 'Isse koi farak nahi padta.' },
        { word: 'Sound', pron: 'Saund', pos: 'verb', meaning: 'Awaaz aana', senEn: 'This song sounds nice.', senHi: 'Yeh gaana achha lagta hai.' }
    ],
    176: [
        { word: 'Describe', pron: 'Dis-kraaib', pos: 'verb', meaning: 'Varnan karna', senEn: 'Describe your house.', senHi: 'Apne ghar ka varnan karo.' },
        { word: 'Explain', pron: 'Iks-pleyn', pos: 'verb', meaning: 'Samjhana', senEn: 'Please explain this lesson.', senHi: 'Kripya yeh lesson samjhaiye.' },
        { word: 'Answer', pron: 'Aen-sar', pos: 'verb', meaning: 'Uttar dena', senEn: 'Answer my question.', senHi: 'Mere sawal ka uttar do.' },
        { word: 'Expect', pron: 'Iks-pekt', pos: 'verb', meaning: 'Ummeed karna', senEn: 'I expect good results.', senHi: 'Main achhe result ki ummeed karta hoon.' }
    ],
    177: [
        { word: 'Start', pron: 'Staart', pos: 'verb', meaning: 'Shuru karna', senEn: 'Let\'s start the game.', senHi: 'Chalo game shuru karte hain.' },
        { word: 'Try', pron: 'Traai', pos: 'verb', meaning: 'Koshish karna', senEn: 'Try again.', senHi: 'Phirse koshish karo.' },
        { word: 'Show', pron: 'Sho', pos: 'verb', meaning: 'Dikhana', senEn: 'Show me your work.', senHi: 'Mujhe apna kaam dikhao.' },
        { word: 'Listen', pron: 'Li-san', pos: 'verb', meaning: 'Dhyan se sunna', senEn: 'Listen to me.', senHi: 'Meri baat dhyan se suno.' },
        { word: 'Bring', pron: 'Bring', pos: 'verb', meaning: 'Laana', senEn: 'Bring some water.', senHi: 'Thoda paani lao.' }
    ],
    178: [
        { word: 'Put', pron: 'Put', pos: 'verb', meaning: 'Rakhna', senEn: 'Put it down.', senHi: 'Ise neeche rakh do.' },
        { word: 'Keep', pron: 'Keep', pos: 'verb', meaning: 'Paas rakhna', senEn: 'Keep the change.', senHi: 'Bache hue paise rakh lo.' },
        { word: 'Let', pron: 'Let', pos: 'verb', meaning: 'Karne dena', senEn: 'Let him go.', senHi: 'Usey jaane do.' },
        { word: 'Move', pron: 'Moov', pos: 'verb', meaning: 'Hilna / Khisakna', senEn: 'Don\'t move.', senHi: 'Hilna mat.' },
        { word: 'Live', pron: 'Liv', pos: 'verb', meaning: 'Rehna (Zinda)', senEn: 'Where do you live?', senHi: 'Tum kahan rehte ho?' }
    ],
    179: [
        { word: 'Hold', pron: 'Hold', pos: 'verb', meaning: 'Pakadna', senEn: 'Hold my hand.', senHi: 'Mera haath pakdo.' },
        { word: 'Happen', pron: 'Hae-pan', pos: 'verb', meaning: 'Hona', senEn: 'What will happen now?', senHi: 'Ab kya hoga?' },
        { word: 'Stand', pron: 'Staend', pos: 'verb', meaning: 'Khada hona', senEn: 'Stand up.', senHi: 'Khade ho jao.' },
        { word: 'Sit', pron: 'Sit', pos: 'verb', meaning: 'Baithna', senEn: 'Sit here.', senHi: 'Yahan baith jao.' },
        { word: 'Fall', pron: 'Faul', pos: 'verb', meaning: 'Girna', senEn: 'Don\'t fall down.', senHi: 'Neeche mat girna.' }
    ],
    180: [
        { word: 'Smile', pron: 'Smaail', pos: 'verb', meaning: 'Muskurana', senEn: 'Always smile.', senHi: 'Hamesha muskurao.' },
        { word: 'Cry', pron: 'Kraai', pos: 'verb', meaning: 'Rona', senEn: 'Don\'t cry.', senHi: 'Rona mat.' },
        { word: 'Laugh', pron: 'Laaf', pos: 'verb', meaning: 'Hasna', senEn: 'They are laughing.', senHi: 'Woh has rahe hain.' },
        { word: 'Wash', pron: 'Wosh', pos: 'verb', meaning: 'Dho-na', senEn: 'Wash your clothes.', senHi: 'Apne kapde dho lo.' },
        { word: 'Forgive', pron: 'For-giv', pos: 'verb', meaning: 'Maaf karna', senEn: 'Please forgive me.', senHi: 'Kripya mujhe maaf kar do.' }
    ],
    181: [
        { word: 'Turn', pron: 'Turn', pos: 'verb', meaning: 'Mudna', senEn: 'Turn left here.', senHi: 'Yahan baayen mudo.' },
        { word: 'Agree', pron: 'A-gree', pos: 'verb', meaning: 'Maan jana / Sehmat hona', senEn: 'I agree with you.', senHi: 'Main tumhari baat se sehmat hoon.' },
        { word: 'Disagree', pron: 'Dis-a-gree', pos: 'verb', meaning: 'Asehmat hona', senEn: 'I disagree with this.', senHi: 'Main is-se asehmat hoon.' },
        { word: 'Accept', pron: 'Ak-sept', pos: 'verb', meaning: 'Sweekar karna', senEn: 'Please accept my gift.', senHi: 'Kripya mera gift sweekar karein.' },
        { word: 'Refuse', pron: 'Ri-fyooz', pos: 'verb', meaning: 'Inkaar karna', senEn: 'Don\'t refuse my help.', senHi: 'Meri madad lene se inkaar mat karo.' }
    ],
    182: [
        { word: 'Allow', pron: 'A-laau', pos: 'verb', meaning: 'Ijazat dena', senEn: 'Allow him to speak.', senHi: 'Use bolne ki ijazat do.' },
        { word: 'Forbid', pron: 'For-bid', pos: 'verb', meaning: 'Mana karna', senEn: 'I forbid you to go.', senHi: 'Main tumhe jaane se mana karta hoon.' },
        { word: 'Promise', pron: 'Pro-mis', pos: 'verb', meaning: 'Vaada karna', senEn: 'I promise I will come.', senHi: 'Main vaada karta hoon main aaunga.' },
        { word: 'Swear', pron: 'Sweyr', pos: 'verb', meaning: 'Kasam khana', senEn: 'I swear to tell the truth.', senHi: 'Main sach bolne ki kasam khata hoon.' },
        { word: 'Hide', pron: 'Haaid', pos: 'verb', meaning: 'Chhupana / Chhupna', senEn: 'Where did you hide?', senHi: 'Tum kahan chhup gaye the?' }
    ],
    183: [
        { word: 'Seek', pron: 'Seek', pos: 'verb', meaning: 'Dhoondhna', senEn: 'We are playing hide and seek.', senHi: 'Hum chhupan-chhupai (hide and seek) khel rahe hain.' },
        { word: 'Protect', pron: 'Pro-tekt', pos: 'verb', meaning: 'Bachana / Raksha karna', senEn: 'Protect your family.', senHi: 'Apne parivaar ki raksha karo.' },
        { word: 'Steal', pron: 'Steel', pos: 'verb', meaning: 'Churana', senEn: 'It is bad to steal.', senHi: 'Churana buri baat hai.' },
        { word: 'Share', pron: 'Sheyr', pos: 'verb', meaning: 'Baantna / Share karna', senEn: 'Share your food with friends.', senHi: 'Apna khana doston ke saath baanto.' },
        { word: 'Get', pron: 'Get', pos: 'verb', meaning: 'Milna / Lena', senEn: 'I will get a new phone.', senHi: 'Mujhe naya phone milega.' }
    ],
    184: [
        { word: 'Seem', pron: 'Seem', pos: 'verb', meaning: 'Lagna', senEn: 'You seem tired.', senHi: 'Tum thake hue lagte ho.' },
        { word: 'Become', pron: 'Bi-kam', pos: 'verb', meaning: 'Banna', senEn: 'I want to become a teacher.', senHi: 'Main teacher banna chahta hoon.' },
        { word: 'Meet', pron: 'Meet', pos: 'verb', meaning: 'Milna', senEn: 'Let\'s meet tomorrow.', senHi: 'Chalo kal milte hain.' },
        { word: 'Begin', pron: 'Bi-gin', pos: 'verb', meaning: 'Shuru karna', senEn: 'The class will begin soon.', senHi: 'Class jald shuru hogi.' },
        { word: 'Continue', pron: 'Kan-tin-yoo', pos: 'verb', meaning: 'Jaari rakhna', senEn: 'Please continue your work.', senHi: 'Kripya apna kaam jaari rakho.' }
    ],
    185: [
        { word: 'Grow', pron: 'Gro', pos: 'verb', meaning: 'Badhna / Ugna', senEn: 'Plants grow in the garden.', senHi: 'Baagh mein paudhe ugte hain.' },
        { word: 'Pay', pron: 'Pey', pos: 'verb', meaning: 'Bhugtaan karna', senEn: 'I will pay the bill.', senHi: 'Main bill ka bhugtaan karunga.' },
        { word: 'Send', pron: 'Send', pos: 'verb', meaning: 'Bhejna', senEn: 'Send me a message.', senHi: 'Mujhe ek message bhejo.' },
        { word: 'Carry', pron: 'Kae-ree', pos: 'verb', meaning: 'Le jaana / Uthana', senEn: 'Carry this bag for me.', senHi: 'Yeh bag mere liye le jao.' },
        { word: 'Touch', pron: 'Tach', pos: 'verb', meaning: 'Chhona', senEn: 'Don\'t touch the fire.', senHi: 'Aag ko mat chhona.' }
    ],
    186: [
        { word: 'Count', pron: 'Kaunt', pos: 'verb', meaning: 'Ginna', senEn: 'Count these apples.', senHi: 'In seb ko gino.' },
        { word: 'Offer', pron: 'O-far', pos: 'verb', meaning: 'Peshkash karna', senEn: 'He will offer you tea.', senHi: 'Woh tumhe chai deraga.' },
        { word: 'Serve', pron: 'Surv', pos: 'verb', meaning: 'Parosna / Seva karna', senEn: 'She will serve the food.', senHi: 'Woh khaana parosegi.' },
        { word: 'Enjoy', pron: 'En-joy', pos: 'verb', meaning: 'Aanand lena', senEn: 'I enjoy playing football.', senHi: 'Mujhe football khelna pasand hai.' },
        { word: 'Prefer', pron: 'Pri-fur', pos: 'verb', meaning: 'Tarjeeh dena', senEn: 'I prefer tea over coffee.', senHi: 'Mujhe coffee se zyada chai pasand hai.' }
    ],
    187: [
        { word: 'Wish', pron: 'Wish', pos: 'verb', meaning: 'Kaamna karna', senEn: 'I wish you good luck.', senHi: 'Main tumhe shubhkamna deta hoon.' }
    ],
    188: [
        { word: 'Jump', pron: 'Jamp', pos: 'verb', meaning: 'Koodna', senEn: 'Jump over the box.', senHi: 'Dabbe ke oopar se koodo.' },
        { word: 'Dance', pron: 'Daans', pos: 'verb', meaning: 'Naachna', senEn: 'Let\'s dance together.', senHi: 'Chalo ek saath naachte hain.' },
        { word: 'Sing', pron: 'Sing', pos: 'verb', meaning: 'Gaana', senEn: 'She can sing well.', senHi: 'Woh achha gaa sakti hai.' },
        { word: 'Swim', pron: 'Swim', pos: 'verb', meaning: 'Tairna', senEn: 'I want to swim.', senHi: 'Main tairna chahta hoon.' },
        { word: 'Push', pron: 'Push', pos: 'verb', meaning: 'Dhakka dena', senEn: 'Push the door.', senHi: 'Darwaze ko dhakka do.' }
    ],
    189: [
        { word: 'Pull', pron: 'Pul', pos: 'verb', meaning: 'Kheenchna', senEn: 'Pull the rope.', senHi: 'Rassi kheencho.' },
        { word: 'Throw', pron: 'Thro', pos: 'verb', meaning: 'Phekna', senEn: 'Throw the ball.', senHi: 'Ball pheko.' },
        { word: 'Catch', pron: 'Kaech', pos: 'verb', meaning: 'Pakadna', senEn: 'Catch the ball.', senHi: 'Ball pakdo.' },
        { word: 'Drop', pron: 'Drop', pos: 'verb', meaning: 'Girana', senEn: 'Don\'t drop the glass.', senHi: 'Glass mat girana.' },
        { word: 'Break', pron: 'Breyk', pos: 'verb', meaning: 'Todna', senEn: 'Don\'t break this.', senHi: 'Ise mat todna.' }
    ],
    190: [
        { word: 'Fix', pron: 'Fiks', pos: 'verb', meaning: 'Theek karna', senEn: 'Fix the broken chair.', senHi: 'Tooti kursi theek karo.' },
        { word: 'Cut', pron: 'Kat', pos: 'verb', meaning: 'Kaatna', senEn: 'Cut the cake.', senHi: 'Cake kaato.' },
        { word: 'Draw', pron: 'Drau', pos: 'verb', meaning: 'Chitra banana', senEn: 'Draw a house.', senHi: 'Ek ghar ka chitra banao.' },
        { word: 'Build', pron: 'Bild', pos: 'verb', meaning: 'Nirmaan karna / Banana', senEn: 'Build a strong wall.', senHi: 'Ek mazboot deewar banao.' },
        { word: 'Destroy', pron: 'De-stroy', pos: 'verb', meaning: 'Barbaad karna', senEn: 'Don\'t destroy nature.', senHi: 'Prakriti ko barbaad mat karo.' }
    ],
    191: [
        { word: 'Save', pron: 'Seyv', pos: 'verb', meaning: 'Bachana', senEn: 'Save some money.', senHi: 'Kuch paise bachao.' },
        { word: 'Spend', pron: 'Spend', pos: 'verb', meaning: 'Kharch karna', senEn: 'Don\'t spend too much.', senHi: 'Zyaada kharch mat karo.' },
        { word: 'Finish', pron: 'Fi-nish', pos: 'verb', meaning: 'Khatam karna', senEn: 'Finish your homework.', senHi: 'Apna homework khatam karo.' },
        { word: 'Wait', pron: 'Weyt', pos: 'verb', meaning: 'Intezaar karna', senEn: 'Wait for me.', senHi: 'Mera intezaar karo.' },
        { word: 'Hurry', pron: 'Ha-ree', pos: 'verb', meaning: 'Jaldi karna', senEn: 'Hurry up!', senHi: 'Jaldi karo!' }
    ],
    192: [
        { word: 'Wake', pron: 'Weyk', pos: 'verb', meaning: 'Jaagna', senEn: 'I wake up early.', senHi: 'Main jaldi jaagta hoon.' },
        { word: 'Brush', pron: 'Brash', pos: 'verb', meaning: 'Brush karna', senEn: 'Brush your teeth.', senHi: 'Apne daant brush karo.' },
        { word: 'Bathe', pron: 'Beydh', pos: 'verb', meaning: 'Nahana', senEn: 'I bathe daily.', senHi: 'Main roz nahata hoon.' },
        { word: 'Comb', pron: 'Kom', pos: 'verb', meaning: 'Kanghi karna', senEn: 'Comb your hair.', senHi: 'Apne baalon mein kanghi karo.' },
        { word: 'Leave', pron: 'Leev', pos: 'verb', meaning: 'Nikalna / Chhodna', senEn: 'I will leave now.', senHi: 'Main ab nikalunga.' }
    ],
    193: [
        { word: 'Return', pron: 'Ri-turn', pos: 'verb', meaning: 'Wapas aana', senEn: 'Return my book.', senHi: 'Meri kitab wapas karo.' },
        { word: 'Sweep', pron: 'Sweep', pos: 'verb', meaning: 'Jhaadu lagana', senEn: 'Sweep the floor.', senHi: 'Farsh par jhaadu lagao.' },
        { word: 'Wipe', pron: 'Waaip', pos: 'verb', meaning: 'Ponchna', senEn: 'Wipe the table.', senHi: 'Table ponch do.' },
        { word: 'Fold', pron: 'Fold', pos: 'verb', meaning: 'Modna / Teh karna', senEn: 'Fold the clothes.', senHi: 'Kapdon ki teh karo.' },
        { word: 'Lose', pron: 'Looz', pos: 'verb', meaning: 'Khona / Haarna', senEn: 'Don\'t lose your ticket.', senHi: 'Apna ticket khona mat.' }
    ],
    194: [
        { word: 'Win', pron: 'Win', pos: 'verb', meaning: 'Jeetna', senEn: 'We will win the match.', senHi: 'Hum match jeetenge.' },
        { word: 'Fail', pron: 'Feyl', pos: 'verb', meaning: 'Fail hona', senEn: 'I don\'t want to fail.', senHi: 'Main fail nahi hona chahta.' },
        { word: 'Pass', pron: 'Paas', pos: 'verb', meaning: 'Pass hona / Dena', senEn: 'Pass me the salt.', senHi: 'Mujhe namak pass karo (do).' },
        { word: 'Lift', pron: 'Lift', pos: 'verb', meaning: 'Uthana', senEn: 'Lift this heavy box.', senHi: 'Yeh bhaari dabba uthao.' },
        { word: 'Kick', pron: 'Kik', pos: 'verb', meaning: 'Laat maarna', senEn: 'Kick the football.', senHi: 'Football ko laat maaro.' }
    ],
    195: [
        { word: 'Hit', pron: 'Hit', pos: 'verb', meaning: 'Maarna', senEn: 'Don\'t hit the dog.', senHi: 'Kutte ko mat maaro.' },
        { word: 'Repeat', pron: 'Ri-peet', pos: 'verb', meaning: 'Dohrana', senEn: 'Please repeat the word.', senHi: 'Kripya shabd dohraiye.' },
        { word: 'Plan', pron: 'Plaen', pos: 'verb', meaning: 'Yojana banana', senEn: 'We will plan a trip.', senHi: 'Hum ek trip ki yojana banayenge.' }
    ],
};
