// The game dictionary: common English words, 3 to 8 letters, sorted and deduped.
// Only real words a player would know - no proper names, no abbreviations.

export const WORDS = [
'ABLE', 'ACE', 'ACID', 'ACRE', 'ACT', 'ADD', 'AGE', 'AGED', 'AGO', 'AID', 'AIDE', 'AIM',
'AIR', 'AIRS', 'ALE', 'ALL', 'ALSO', 'AMEN', 'AND', 'ANEW', 'ANKLE', 'ANT', 'APE', 'APT',
'ARC', 'ARCH', 'ARE', 'AREA', 'ARM', 'ARMS', 'ARMY', 'ART', 'ARTS', 'ASH', 'ASHY', 'ASK',
'ATE', 'ATOM', 'AUNT', 'AUTO', 'AWAY', 'AWE', 'AWED', 'AXE', 'BABY', 'BACK', 'BAD', 'BADE',
'BAG', 'BAKE', 'BALD', 'BALE', 'BALL', 'BAND', 'BANG', 'BANK', 'BAR', 'BARE', 'BARK', 'BARN',
'BASE', 'BASH', 'BAT', 'BATH', 'BAY', 'BEAD', 'BEAK', 'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BECK',
'BED', 'BEE', 'BEEN', 'BEEP', 'BEER', 'BEG', 'BELL', 'BELT', 'BEND', 'BENT', 'BEST', 'BET',
'BETA', 'BIB', 'BID', 'BIG', 'BIKE', 'BILL', 'BIN', 'BIND', 'BIRD', 'BIT', 'BITE', 'BLOW',
'BLUE', 'BLUR', 'BOAT', 'BODY', 'BOIL', 'BOLD', 'BOLT', 'BOMB', 'BOND', 'BONE', 'BOOK', 'BOOM',
'BOOT', 'BORE', 'BORN', 'BOSS', 'BOTH', 'BOW', 'BOWL', 'BOX', 'BOY', 'BUCK', 'BUD', 'BUG',
'BULB', 'BULK', 'BULL', 'BUMP', 'BUN', 'BURN', 'BURST', 'BUS', 'BUST', 'BUSY', 'BUT', 'BUY',
'BYTE', 'CAB', 'CAGE', 'CAKE', 'CALL', 'CALM', 'CAME', 'CAMP', 'CAN', 'CANE', 'CANS', 'CAP',
'CAPE', 'CAR', 'CARD', 'CARE', 'CART', 'CASE', 'CASH', 'CAST', 'CAT', 'CAVE', 'CEIL', 'CELL',
'CENT', 'CHAP', 'CHAR', 'CHAT', 'CHEF', 'CHEW', 'CHIN', 'CHIP', 'CHOP', 'CITE', 'CITY', 'CLAD',
'CLAM', 'CLAN', 'CLAP', 'CLAW', 'CLAY', 'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE', 'COIL',
'COIN', 'COLD', 'COLT', 'COMB', 'COME', 'CONE', 'COOK', 'COOL', 'COPE', 'COPY', 'CORD', 'CORE',
'CORK', 'CORN', 'COST', 'COW', 'COY', 'COZY', 'CRAB', 'CREW', 'CRIB', 'CROP', 'CROW', 'CRY',
'CUB', 'CUBE', 'CUE', 'CUFF', 'CULL', 'CULT', 'CUP', 'CUPID', 'CURB', 'CURE', 'CURL', 'CURT',
'CUT', 'CUTE', 'DAD', 'DAM', 'DAME', 'DAMP', 'DANG', 'DARE', 'DARK', 'DARN', 'DART', 'DASH',
'DATA', 'DATE', 'DAWN', 'DAY', 'DAYS', 'DAZE', 'DEAD', 'DEAF', 'DEAL', 'DEAN', 'DEAR', 'DEBT',
'DECK', 'DEED', 'DEEM', 'DEEP', 'DEER', 'DELL', 'DEMO', 'DEN', 'DENT', 'DENY', 'DESK', 'DEW',
'DIAL', 'DICE', 'DID', 'DIE', 'DIED', 'DIET', 'DIG', 'DIM', 'DIME', 'DIN', 'DINE', 'DING',
'DINT', 'DIP', 'DIPS', 'DIRT', 'DISH', 'DIVE', 'DOC', 'DOCK', 'DOES', 'DOG', 'DOGS', 'DOLE',
'DOLL', 'DOME', 'DONE', 'DOOR', 'DOSE', 'DOT', 'DOVE', 'DOWN', 'DRAB', 'DRAG', 'DRAW', 'DRAY',
'DREW', 'DRIP', 'DROP', 'DRUM', 'DRY', 'DUAL', 'DUCK', 'DUCT', 'DUDE', 'DUE', 'DUEL', 'DUES',
'DUET', 'DUG', 'DUKE', 'DULL', 'DUMB', 'DUMP', 'DUNE', 'DUNK', 'DUSK', 'DUST', 'DUTY', 'EACH',
'EAGER', 'EAGLE', 'EAR', 'EARL', 'EARN', 'EARS', 'EASE', 'EAST', 'EASY', 'EAT', 'EATS', 'EBB',
'ECHO', 'EDGE', 'EDIT', 'EGG', 'EGGS', 'EGO', 'ELK', 'ELKS', 'ELM', 'ELSE', 'EMIT', 'END',
'ENDS', 'ENVY', 'EPIC', 'ERA', 'ERAS', 'EVE', 'EVEN', 'EVER', 'EVIL', 'EXAM', 'EXIT', 'EYE',
'FACE', 'FACT', 'FADE', 'FAIL', 'FAIR', 'FAKE', 'FALL', 'FAME', 'FAN', 'FANG', 'FANS', 'FAR',
'FARE', 'FARM', 'FAST', 'FAT', 'FATE', 'FATS', 'FEAR', 'FEAT', 'FED', 'FEE', 'FEED', 'FEEL',
'FEES', 'FEET', 'FELL', 'FELT', 'FEND', 'FERN', 'FEST', 'FEUD', 'FEW', 'FIAT', 'FIFE', 'FIG',
'FIGS', 'FILE', 'FILL', 'FILM', 'FIN', 'FIND', 'FINE', 'FINS', 'FIR', 'FIRE', 'FIRM', 'FISH',
'FIST', 'FIT', 'FITS', 'FIVE', 'FIX', 'FLAG', 'FLAP', 'FLAT', 'FLAW', 'FLEA', 'FLED', 'FLEE',
'FLEW', 'FLEX', 'FLIP', 'FLOW', 'FLUE', 'FLUX', 'FLY', 'FLYER', 'FOAL', 'FOAM', 'FOCUS', 'FOE',
'FOG', 'FOIL', 'FOLD', 'FOLK', 'FOND', 'FONT', 'FOOD', 'FOOL', 'FOOT', 'FOR', 'FORD', 'FORE',
'FORK', 'FORM', 'FORT', 'FOSS', 'FOUL', 'FOUR', 'FOWL', 'FOX', 'FRAIL', 'FREE', 'FRET', 'FROG',
'FROM', 'FUEL', 'FULL', 'FUME', 'FUN', 'FUND', 'FUNK', 'FUR', 'FUROR', 'GAIN', 'GALA', 'GALE',
'GAME', 'GANG', 'GAP', 'GAPED', 'GAPS', 'GARB', 'GARD', 'GAS', 'GASPS', 'GATE', 'GAVE', 'GAY',
'GAZE', 'GEAR', 'GECKO', 'GEEK', 'GELID', 'GEM', 'GEMS', 'GENE', 'GENT', 'GERM', 'GEST', 'GET',
'GETS', 'GHOST', 'GIANT', 'GIFT', 'GIG', 'GILD', 'GILL', 'GILT', 'GIN', 'GIRL', 'GIST', 'GIVE',
'GLAD', 'GLAM', 'GLEE', 'GLEN', 'GLIB', 'GLUE', 'GLUM', 'GOAD', 'GOAL', 'GOAT', 'GOD', 'GODS',
'GOES', 'GOLD', 'GOLF', 'GONE', 'GONG', 'GOOD', 'GOOF', 'GORE', 'GOT', 'GOWN', 'GRAB', 'GRAM',
'GRAN', 'GRAT', 'GRAY', 'GREAT', 'GREW', 'GRID', 'GRIM', 'GRIN', 'GRIP', 'GRIT', 'GROAN', 'GROOM',
'GROSS', 'GROW', 'GRUB', 'GRUNT', 'GUARD', 'GUESS', 'GUEST', 'GUIDE', 'GUILD', 'GUILE', 'GULF', 'GULL',
'GULP', 'GUM', 'GUMS', 'GUN', 'GUNS', 'GURU', 'GUSH', 'GUST', 'GUT', 'GUTS', 'GUY', 'HABIT',
'HACK', 'HAD', 'HAIL', 'HAIR', 'HALE', 'HALF', 'HALL', 'HALT', 'HAM', 'HAND', 'HANG', 'HANK',
'HARD', 'HARM', 'HARP', 'HART', 'HAS', 'HASP', 'HAST', 'HAT', 'HATE', 'HATS', 'HAUL', 'HAUNT',
'HAVE', 'HAWK', 'HAY', 'HAZE', 'HAZY', 'HEAD', 'HEAL', 'HEAP', 'HEAR', 'HEAT', 'HECK', 'HEED',
'HEEL', 'HEIR', 'HELD', 'HELL', 'HELP', 'HEMP', 'HEN', 'HENCE', 'HER', 'HERB', 'HERD', 'HERE',
'HERO', 'HEWN', 'HEY', 'HID', 'HIDE', 'HIGH', 'HIKE', 'HILL', 'HILT', 'HIM', 'HIND', 'HINT',
'HIP', 'HIPS', 'HIRE', 'HIS', 'HISS', 'HIT', 'HITS', 'HIVE', 'HOAX', 'HOG', 'HOLD', 'HOLE',
'HOLY', 'HOME', 'HONE', 'HONK', 'HOOD', 'HOOF', 'HOOK', 'HOOP', 'HOOT', 'HOP', 'HOPE', 'HORN',
'HOSE', 'HOST', 'HOT', 'HOUR', 'HOW', 'HOWL', 'HUB', 'HUE', 'HUG', 'HUGE', 'HULL', 'HUMP',
'HUNT', 'HURL', 'HURT', 'HUSH', 'HUT', 'HUTCH', 'ICE', 'ICON', 'IDEA', 'IDLE', 'IDOL', 'IFFY',
'IGLOO', 'ILL', 'IMPS', 'INCH', 'INK', 'INKS', 'INN', 'INNS', 'INTO', 'ION', 'IONS', 'IRE',
'IRIS', 'IRON', 'ISLE', 'ITCH', 'ITEM', 'JABS', 'JACK', 'JADE', 'JAIL', 'JAM', 'JAMS', 'JAR',
'JARS', 'JAW', 'JAWS', 'JAY', 'JAYS', 'JAZZ', 'JEAN', 'JEEP', 'JEER', 'JELL', 'JERK', 'JEST',
'JET', 'JETS', 'JEWEL', 'JIBE', 'JIGS', 'JILL', 'JILT', 'JINX', 'JOB', 'JOBS', 'JOCK', 'JOEY',
'JOG', 'JOGS', 'JOIN', 'JOKE', 'JOLT', 'JOTS', 'JOUR', 'JOWL', 'JOY', 'JOYS', 'JUDO', 'JUG',
'JUGS', 'JUMP', 'JUNE', 'JUNK', 'JURY', 'JUST', 'KEEN', 'KEEP', 'KEN', 'KEPT', 'KEY', 'KEYS',
'KICK', 'KID', 'KIDS', 'KILL', 'KIN', 'KIND', 'KING', 'KISS', 'KIT', 'KITE', 'KITS', 'KIWI',
'KNEE', 'KNEW', 'KNIT', 'KNOB', 'KNOT', 'KNOW', 'KOALA', 'LAB', 'LABS', 'LACE', 'LACK', 'LAD',
'LADS', 'LADY', 'LAG', 'LAID', 'LAIN', 'LAIR', 'LAKE', 'LAM', 'LAMB', 'LAMP', 'LAND', 'LANE',
'LANK', 'LAP', 'LAPS', 'LARD', 'LARK', 'LASH', 'LASS', 'LAST', 'LATE', 'LATH', 'LAVA', 'LAW',
'LAWN', 'LAWS', 'LAY', 'LAYS', 'LAZE', 'LAZY', 'LEAD', 'LEAF', 'LEAK', 'LEAN', 'LEAP', 'LEARN',
'LEASH', 'LEAST', 'LEEK', 'LEER', 'LEFT', 'LEG', 'LEGS', 'LEND', 'LENS', 'LENT', 'LESS', 'LEST',
'LET', 'LETS', 'LIAR', 'LICE', 'LICK', 'LID', 'LIDS', 'LIE', 'LIED', 'LIEN', 'LIES', 'LIFE',
'LIFT', 'LIKE', 'LILT', 'LIMA', 'LIMB', 'LIME', 'LINE', 'LING', 'LINK', 'LINT', 'LION', 'LIP',
'LIPS', 'LIRA', 'LIRE', 'LISP', 'LIST', 'LIT', 'LIVE', 'LOAD', 'LOAF', 'LOAN', 'LOCK', 'LOFT',
'LOG', 'LOGE', 'LOGS', 'LOLL', 'LONE', 'LONG', 'LOOK', 'LOOM', 'LOON', 'LOOP', 'LOOT', 'LORD',
'LORE', 'LOSE', 'LOSS', 'LOST', 'LOT', 'LOTS', 'LOUD', 'LOVE', 'LOW', 'LUCK', 'LULL', 'LUMP',
'LUNG', 'LURE', 'LURK', 'LUSH', 'LUST', 'MAD', 'MADE', 'MAGE', 'MAGI', 'MAIL', 'MAIM', 'MAIN',
'MAKE', 'MALE', 'MALL', 'MALT', 'MAMA', 'MAN', 'MANE', 'MANY', 'MAP', 'MAPS', 'MAR', 'MARE',
'MARK', 'MARL', 'MARS', 'MART', 'MASH', 'MASK', 'MASS', 'MAST', 'MAT', 'MATE', 'MATH', 'MATS',
'MATT', 'MAUL', 'MAY', 'MAZE', 'MEAD', 'MEAL', 'MEAN', 'MEAT', 'MEET', 'MELD', 'MELT', 'MEMO',
'MEN', 'MEND', 'MENU', 'MEOW', 'MERE', 'MESA', 'MESH', 'MESS', 'MET', 'MICE', 'MILD', 'MILE',
'MILK', 'MILL', 'MIME', 'MIND', 'MINE', 'MINI', 'MINT', 'MIRE', 'MIRTH', 'MISE', 'MISS', 'MIST',
'MITE', 'MITT', 'MIX', 'MOAN', 'MOAT', 'MOB', 'MOCK', 'MODE', 'MOLD', 'MOLE', 'MOLL', 'MOLT',
'MOM', 'MONK', 'MOOD', 'MOON', 'MOOR', 'MOOT', 'MOP', 'MOPE', 'MOPS', 'MORE', 'MORN', 'MORT',
'MOSS', 'MOST', 'MOTE', 'MOTH', 'MOVE', 'MOWN', 'MUCH', 'MUCK', 'MUD', 'MUDS', 'MUFF', 'MUG',
'MUGS', 'MULE', 'MULL', 'MUM', 'MUMS', 'MUSE', 'MUSH', 'MUST', 'MUTE', 'MUTT', 'NAG', 'NAGS',
'NAIL', 'NAME', 'NAP', 'NAPE', 'NAPS', 'NARK', 'NARY', 'NAVE', 'NAYS', 'NEAR', 'NEAT', 'NECK',
'NEED', 'NEON', 'NEST', 'NET', 'NETS', 'NEW', 'NEWS', 'NEWT', 'NEXT', 'NICE', 'NICK', 'NIGH',
'NIL', 'NINE', 'NIPS', 'NITS', 'NOD', 'NODE', 'NODS', 'NOEL', 'NONE', 'NOOK', 'NOON', 'NOR',
'NOSE', 'NOT', 'NOTE', 'NOUN', 'NOVA', 'NOW', 'NUDE', 'NULL', 'NUMB', 'NUNS', 'NUT', 'NUTS',
'OAK', 'OAKS', 'OAR', 'OARS', 'OAT', 'OATH', 'OATS', 'OBEY', 'ODD', 'ODDS', 'ODOR', 'OFF',
'OFFS', 'OGLE', 'OHMS', 'OIL', 'OILS', 'OINK', 'OKAY', 'OLD', 'OLDS', 'OMEN', 'OMIT', 'ONE',
'ONES', 'ONLY', 'ONTO', 'ONYX', 'OOPS', 'OOZE', 'OPAL', 'OPEN', 'OPT', 'OPTS', 'ORAL', 'ORB',
'ORBS', 'ORE', 'ORES', 'ORGS', 'ORGY', 'OUR', 'OURS', 'OUST', 'OUT', 'OUTS', 'OVAL', 'OVEN',
'OVER', 'OWED', 'OWL', 'OWLS', 'OWN', 'OWNS', 'OXEN', 'PACE', 'PACK', 'PACT', 'PAD', 'PADS',
'PAGE', 'PAID', 'PAIL', 'PAIN', 'PAIR', 'PAL', 'PALE', 'PALL', 'PALM', 'PAN', 'PANE', 'PANG',
'PANS', 'PANT', 'PAPA', 'PAR', 'PARE', 'PARK', 'PARS', 'PART', 'PASS', 'PAST', 'PAT', 'PATH',
'PATS', 'PAVE', 'PAW', 'PAWS', 'PAY', 'PEA', 'PEAK', 'PEAL', 'PEAR', 'PEAS', 'PEAT', 'PECK',
'PEEK', 'PEEL', 'PEEP', 'PEER', 'PEG', 'PEGS', 'PELT', 'PEN', 'PENS', 'PENT', 'PEON', 'PER',
'PERK', 'PEST', 'PET', 'PETS', 'PHEW', 'PICK', 'PIE', 'PIED', 'PIER', 'PIES', 'PIG', 'PIGS',
'PIKE', 'PILE', 'PILL', 'PIN', 'PINE', 'PING', 'PINK', 'PINS', 'PINT', 'PION', 'PIPE', 'PIT',
'PITA', 'PITH', 'PITS', 'PITY', 'PIVOT', 'PIXEL', 'PIZZA', 'PLAG', 'PLAN', 'PLAT', 'PLAY', 'PLEA',
'PLED', 'PLOT', 'PLOW', 'PLOY', 'PLUG', 'PLUM', 'PLUS', 'PLY', 'POD', 'PODS', 'POEM', 'POET',
'POKE', 'POLE', 'POLL', 'POLO', 'POND', 'PONG', 'PONS', 'PONY', 'POOL', 'POOR', 'POP', 'POPE',
'POPS', 'PORE', 'PORK', 'PORT', 'POSE', 'POSH', 'POST', 'POT', 'POTS', 'POUR', 'POUT', 'POW',
'PRAM', 'PRAT', 'PRAY', 'PREP', 'PREY', 'PRIG', 'PRIM', 'PRIOR', 'PRISE', 'PROD', 'PROM', 'PROP',
'PROS', 'PROW', 'PRY', 'PRYS', 'PUB', 'PUBS', 'PUCK', 'PUFF', 'PUKE', 'PULL', 'PULP', 'PUMP',
'PUNK', 'PUNS', 'PUNT', 'PUP', 'PUPIL', 'PUPS', 'PURE', 'PURL', 'PURR', 'PUSH', 'PUT', 'PUTS',
'PUTT', 'QUAD', 'QUAY', 'QUEEN', 'QUERY', 'QUEST', 'QUEUE', 'QUICK', 'QUID', 'QUIET', 'QUILL', 'QUILT',
'QUIP', 'QUIT', 'QUIZ', 'RACE', 'RACK', 'RAGE', 'RAGS', 'RAID', 'RAIL', 'RAIN', 'RAKE', 'RAMS',
'RAN', 'RANG', 'RANK', 'RANT', 'RAP', 'RAPE', 'RAPS', 'RAPT', 'RARE', 'RASH', 'RASP', 'RAT',
'RATE', 'RATS', 'RAVE', 'RAW', 'RAY', 'RAYS', 'RAZE', 'READ', 'REAL', 'REAM', 'REAP', 'REAR',
'REBS', 'RECK', 'RED', 'REED', 'REEF', 'REEL', 'REIN', 'RELY', 'RENT', 'REPS', 'REST', 'REVS',
'RIB', 'RIBS', 'RICE', 'RICH', 'RID', 'RIDE', 'RIDGE', 'RIDS', 'RIFE', 'RIFT', 'RIG', 'RIGS',
'RILL', 'RIM', 'RIMS', 'RIND', 'RING', 'RINK', 'RIOT', 'RIP', 'RIPE', 'RIPS', 'RISE', 'RISK',
'RITE', 'RITZ', 'RIVAL', 'RIVER', 'ROAD', 'ROAM', 'ROAR', 'ROB', 'ROBE', 'ROBIN', 'ROCK', 'ROD',
'RODE', 'RODS', 'ROE', 'ROLE', 'ROLL', 'ROOF', 'ROOK', 'ROOM', 'ROOT', 'ROPE', 'ROSE', 'ROSY',
'ROT', 'ROTS', 'ROUTE', 'ROVE', 'ROW', 'ROWS', 'RUB', 'RUBS', 'RUDE', 'RUE', 'RUFF', 'RUG',
'RUGS', 'RUIN', 'RULE', 'RUM', 'RUMP', 'RUN', 'RUNS', 'RUNT', 'RUSE', 'RUSH', 'RUST', 'RUTS',
'SACK', 'SAD', 'SADLY', 'SAFE', 'SAGA', 'SAGE', 'SAID', 'SAIL', 'SAINT', 'SAKE', 'SALE', 'SALT',
'SAME', 'SAND', 'SANE', 'SANG', 'SANK', 'SANS', 'SAP', 'SAPS', 'SARI', 'SASH', 'SAT', 'SATE',
'SAVE', 'SAW', 'SAY', 'SAYS', 'SCALE', 'SCAM', 'SCAN', 'SCAR', 'SCAT', 'SCENT', 'SCION', 'SCOOP',
'SCOPE', 'SCORE', 'SCORN', 'SCOUT', 'SCRAM', 'SCRAP', 'SCREW', 'SCRIP', 'SCULL', 'SEA', 'SEAL', 'SEAM',
'SEAR', 'SEAS', 'SEAT', 'SECT', 'SEE', 'SEED', 'SEEK', 'SEEM', 'SEEN', 'SEEP', 'SEER', 'SEES',
'SEIZE', 'SELF', 'SELL', 'SEMI', 'SEND', 'SENT', 'SEPT', 'SERF', 'SET', 'SETS', 'SEW', 'SEWN',
'SEWS', 'SEXES', 'SHACK', 'SHADE', 'SHAFT', 'SHAKE', 'SHALL', 'SHAM', 'SHAME', 'SHANG', 'SHANK', 'SHAPE',
'SHARD', 'SHARE', 'SHARK', 'SHARN', 'SHARP', 'SHAVE', 'SHAWL', 'SHE', 'SHEAF', 'SHEAR', 'SHED', 'SHEEP',
'SHEER', 'SHEET', 'SHEIK', 'SHELF', 'SHELL', 'SHIFT', 'SHINE', 'SHINY', 'SHIP', 'SHIRE', 'SHIRK', 'SHIRT',
'SHOCK', 'SHOD', 'SHOE', 'SHONE', 'SHOOK', 'SHORE', 'SHORN', 'SHORT', 'SHOTS', 'SHOUT', 'SHOVE', 'SHOWN',
'SHOWS', 'SHREW', 'SHRUB', 'SHRUG', 'SHUCK', 'SHUN', 'SHUNT', 'SHUSH', 'SHUT', 'SHY', 'SHYLY', 'SICK',
'SIDE', 'SIFT', 'SIGH', 'SIGN', 'SILK', 'SILL', 'SILO', 'SILT', 'SINE', 'SING', 'SINK', 'SINS',
'SIPS', 'SIR', 'SIRE', 'SIRS', 'SIT', 'SITE', 'SITS', 'SIX', 'SIZE', 'SKI', 'SKILL', 'SKIN',
'SKIP', 'SKIRT', 'SKULL', 'SKY', 'SLAB', 'SLACK', 'SLAIN', 'SLAM', 'SLANG', 'SLANT', 'SLAP', 'SLASH',
'SLATE', 'SLAVE', 'SLED', 'SLEEK', 'SLEEP', 'SLEET', 'SLEW', 'SLICE', 'SLICK', 'SLIDE', 'SLIM', 'SLIME',
'SLING', 'SLINK', 'SLIP', 'SLIT', 'SLOPE', 'SLOT', 'SLOW', 'SLUG', 'SLUM', 'SLUR', 'SLY', 'SLYLY',
'SMALL', 'SMART', 'SMASH', 'SMEAR', 'SMELL', 'SMELT', 'SMILE', 'SMIRK', 'SMITH', 'SMOCK', 'SMOKE', 'SMUG',
'SNACK', 'SNAIL', 'SNAKE', 'SNARE', 'SNARL', 'SNEAK', 'SNEER', 'SNIDE', 'SNIFF', 'SNIPE', 'SNOOD', 'SNOOP',
'SNORE', 'SNORT', 'SNOW', 'SNUG', 'SOAK', 'SOAP', 'SOAR', 'SOB', 'SOCK', 'SOD', 'SODA', 'SOFA',
'SOFT', 'SOIL', 'SOLD', 'SOLE', 'SOLO', 'SOME', 'SON', 'SONG', 'SONS', 'SOON', 'SOOT', 'SORE',
'SORT', 'SORTS', 'SOUL', 'SOUP', 'SOUR', 'SOUTH', 'SOW', 'SOWS', 'SOY', 'SPA', 'SPACE', 'SPADE',
'SPAN', 'SPARE', 'SPARK', 'SPASM', 'SPAT', 'SPAWN', 'SPEAK', 'SPEAR', 'SPECK', 'SPEED', 'SPELL', 'SPEND',
'SPENT', 'SPICE', 'SPILL', 'SPIN', 'SPINE', 'SPIRE', 'SPITE', 'SPLIT', 'SPOIL', 'SPOKE', 'SPOOF', 'SPOOK',
'SPOOL', 'SPOON', 'SPORE', 'SPORT', 'SPOT', 'SPOUT', 'SPRAY', 'SPREE', 'SPUN', 'SPUR', 'SPY', 'SQUAD',
'SQUAT', 'SQUEAK', 'SQUIB', 'SQUID', 'STAB', 'STACK', 'STAFF', 'STAGE', 'STAID', 'STAIN', 'STAIR', 'STAKE',
'STALE', 'STALK', 'STALL', 'STAMP', 'STAND', 'STANK', 'STAPH', 'STARE', 'STARK', 'START', 'STASH', 'STATE',
'STATS', 'STAVE', 'STAYS', 'STEAD', 'STEAK', 'STEAL', 'STEAM', 'STEED', 'STEEL', 'STEEP', 'STEER', 'STEM',
'STEP', 'STERN', 'STEW', 'STICK', 'STIFF', 'STILL', 'STING', 'STINK', 'STINT', 'STIR', 'STOCK', 'STOIC',
'STOLE', 'STOMP', 'STONE', 'STOOD', 'STOOL', 'STOOP', 'STOP', 'STORE', 'STORM', 'STORY', 'STOUT', 'STOVE',
'STRAP', 'STRAW', 'STRAY', 'STREAM', 'STREET', 'STRESS', 'STRETCH', 'STREW', 'STRIP', 'STROKE', 'STROLL', 'STRONG',
'STRUT', 'STUB', 'STUCK', 'STUD', 'STUDY', 'STUFF', 'STUMP', 'STUNG', 'STUNT', 'STY', 'STYLE', 'SUAVE',
'SUB', 'SUCH', 'SUCK', 'SUEDE', 'SUITE', 'SULK', 'SULLEN', 'SUM', 'SUMS', 'SUN', 'SUNG', 'SUNK',
'SUNNY', 'SUPER', 'SUPPER', 'SURGE', 'SURLY', 'SURVEY', 'SWAB', 'SWAG', 'SWAM', 'SWAMP', 'SWAN', 'SWAP',
'SWARM', 'SWAY', 'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWELL', 'SWEPT', 'SWIFT', 'SWIM', 'SWINE', 'SWING',
'SWIRL', 'SWISH', 'SWOOP', 'SWORD', 'SWORE', 'SWORN', 'SWUNG', 'SYNC', 'TAB', 'TABLE', 'TACK', 'TACT',
'TAGS', 'TAIL', 'TAKE', 'TALE', 'TALK', 'TALL', 'TAME', 'TAN', 'TANG', 'TANK', 'TANS', 'TAP',
'TAPE', 'TAPS', 'TAR', 'TARDY', 'TARE', 'TARP', 'TART', 'TASK', 'TASTE', 'TASTY', 'TATS', 'TAUT',
'TAX', 'TAXES', 'TEA', 'TEACH', 'TEAK', 'TEAL', 'TEAM', 'TEAR', 'TEARS', 'TEASE', 'TECH', 'TEEM',
'TEEN', 'TEENS', 'TELL', 'TELLS', 'TEMPO', 'TEN', 'TEND', 'TENDS', 'TENT', 'TERM', 'TERMS', 'TEST',
'TESTS', 'TEXT', 'TEXTS', 'THAN', 'THANK', 'THAT', 'THAW', 'THE', 'THEIR', 'THEM', 'THEME', 'THEN',
'THERE', 'THESE', 'THICK', 'THIEF', 'THIGH', 'THIN', 'THING', 'THINK', 'THIRD', 'THIS', 'THORN', 'THOSE',
'THOU', 'THOUGH', 'THREAD', 'THREE', 'THREW', 'THRILL', 'THROB', 'THRONE', 'THROW', 'THRUST', 'THUMB', 'THUMP',
'THUS', 'TICK', 'TIDE', 'TIDES', 'TIDY', 'TIE', 'TIED', 'TIER', 'TIES', 'TIGER', 'TIGHT', 'TILE',
'TILES', 'TILL', 'TILT', 'TIME', 'TIMES', 'TIMID', 'TIN', 'TINE', 'TING', 'TINT', 'TINY', 'TIP',
'TIPS', 'TIRE', 'TIRED', 'TIRES', 'TITAN', 'TITHE', 'TITLE', 'TOAD', 'TOAST', 'TODAY', 'TODDLE', 'TOE',
'TOES', 'TOIL', 'TOILS', 'TOLD', 'TOLL', 'TOMBS', 'TON', 'TONE', 'TONES', 'TONGS', 'TOO', 'TOOK',
'TOOL', 'TOOLS', 'TOOT', 'TOP', 'TOPS', 'TORCH', 'TORE', 'TORN', 'TORSO', 'TORT', 'TOSS', 'TOTAL',
'TOUCH', 'TOUGH', 'TOUR', 'TOURS', 'TOW', 'TOWARD', 'TOWEL', 'TOWER', 'TOWN', 'TOWNS', 'TOXIC', 'TOY',
'TOYS', 'TRACE', 'TRACK', 'TRACT', 'TRADE', 'TRAIL', 'TRAIN', 'TRAIT', 'TRAMP', 'TRAP', 'TRASH', 'TRAY',
'TREAD', 'TREAT', 'TREE', 'TREES', 'TREK', 'TREND', 'TRIAL', 'TRIBE', 'TRICK', 'TRIED', 'TRIES', 'TRIM',
'TRIO', 'TRIP', 'TRIPS', 'TROOP', 'TROT', 'TROUBLE', 'TROVE', 'TRUCK', 'TRUE', 'TRULY', 'TRUMP', 'TRUNK',
'TRUST', 'TRUTH', 'TRY', 'TRYING', 'TUB', 'TUBE', 'TUBES', 'TUCK', 'TUFT', 'TUG', 'TUGS', 'TULIP',
'TUMBLE', 'TUNA', 'TUNE', 'TUNES', 'TUNIC', 'TURF', 'TURN', 'TURNS', 'TUSK', 'TUTOR', 'TUTU', 'TWIG',
'TWIN', 'TWINE', 'TWIRL', 'TWIST', 'TWO', 'TYPE', 'TYPES', 'UGH', 'UGLY', 'ULTRA', 'UMBRA', 'UNABLE',
'UNCLE', 'UNCUT', 'UNDER', 'UNION', 'UNITE', 'UNITS', 'UNITY', 'UNLESS', 'UNLIT', 'UNTIL', 'UPON', 'UPPER',
'UPSET', 'URBAN', 'URGE', 'URGED', 'URGES', 'USAGE', 'USE', 'USED', 'USES', 'USHER', 'USUAL', 'UTTER',
'VACANT', 'VACUUM', 'VAGUE', 'VAIN', 'VALE', 'VALID', 'VALUE', 'VALVE', 'VAMP', 'VAN', 'VANE', 'VAPOR',
'VARY', 'VASE', 'VAST', 'VAT', 'VAULT', 'VEAL', 'VEER', 'VEIL', 'VEIN', 'VELDT', 'VEND', 'VENT',
'VENUE', 'VERB', 'VERGE', 'VERSE', 'VERSUS', 'VERY', 'VEST', 'VET', 'VETO', 'VIA', 'VIAL', 'VIBE',
'VICE', 'VIDEO', 'VIEW', 'VILLA', 'VINE', 'VINYL', 'VIOLA', 'VIOLET', 'VIPER', 'VIRAL', 'VIRUS', 'VISIT',
'VISOR', 'VISTA', 'VITAL', 'VIVID', 'VOCAL', 'VODKA', 'VOGUE', 'VOICE', 'VOID', 'VOLT', 'VOTE', 'VOW',
'VOWEL', 'VOYAGE', 'WADE', 'WAFER', 'WAG', 'WAGE', 'WAGES', 'WAGON', 'WAIST', 'WAIT', 'WAITS', 'WAIVE',
'WAKE', 'WAKES', 'WALE', 'WALK', 'WALKS', 'WALL', 'WALLS', 'WAND', 'WANE', 'WANT', 'WANTS', 'WAR',
'WARD', 'WARDS', 'WARM', 'WARMS', 'WARN', 'WARNS', 'WARP', 'WARS', 'WART', 'WARY', 'WAS', 'WASH',
'WASP', 'WASTE', 'WATCH', 'WATER', 'WAVE', 'WAVES', 'WAX', 'WAXY', 'WAY', 'WAYS', 'WEAK', 'WEALTH',
'WEAN', 'WEAR', 'WEARS', 'WEAVE', 'WEB', 'WEBS', 'WED', 'WEDS', 'WEED', 'WEEDS', 'WEEK', 'WEEKS',
'WEEP', 'WEIGH', 'WEIRD', 'WELD', 'WELL', 'WELLS', 'WENT', 'WEPT', 'WERE', 'WEST', 'WET', 'WHALE',
'WHARF', 'WHAT', 'WHEAT', 'WHEEL', 'WHEN', 'WHERE', 'WHICH', 'WHILE', 'WHIM', 'WHINE', 'WHIP', 'WHIRL',
'WHISK', 'WHITE', 'WHO', 'WHOLE', 'WHOM', 'WHOSE', 'WHY', 'WICK', 'WIDE', 'WIDER', 'WIDTH', 'WIELD',
'WIFE', 'WILD', 'WILL', 'WILT', 'WIN', 'WIND', 'WINDS', 'WINE', 'WING', 'WINGS', 'WINK', 'WINNER',
'WINS', 'WINTER', 'WIPE', 'WIRE', 'WIRES', 'WISDOM', 'WISE', 'WISH', 'WISP', 'WIT', 'WITH', 'WITTY',
'WIVES', 'WOE', 'WOKE', 'WOLF', 'WOMAN', 'WOMEN', 'WON', 'WONDER', 'WONT', 'WOOD', 'WOODS', 'WOOF',
'WOOL', 'WORD', 'WORDS', 'WORE', 'WORK', 'WORKS', 'WORLD', 'WORM', 'WORMS', 'WORN', 'WORRY', 'WORSE',
'WORST', 'WORTH', 'WOULD', 'WOUND', 'WOVEN', 'WOW', 'WRAP', 'WRAPS', 'WRECK', 'WREN', 'WRIST', 'WRITE',
'WRONG', 'WROTE', 'XRAY', 'YACHT', 'YAK', 'YAM', 'YAP', 'YARD', 'YARDS', 'YARN', 'YAW', 'YAWN',
'YEA', 'YEAR', 'YEARS', 'YEAST', 'YELL', 'YELLOW', 'YELP', 'YES', 'YET', 'YEW', 'YIELD', 'YOGA',
'YOKE', 'YOLK', 'YOU', 'YOUNG', 'YOUR', 'YOUTH', 'ZEBRA', 'ZERO', 'ZEST', 'ZIGZAG', 'ZINC', 'ZIP',
'ZONE', 'ZOO', 'ZOOM', 'ZOOS',
];

export const WORD_SET = new Set(WORDS);

/** True when the word is in the dictionary (3-8 letters). */
export function isWord(word) {
  return word.length >= 3 && word.length <= 8 && WORD_SET.has(word);
}

/**
 * How many letters two words share, counted with multiplicity: the size of the
 * multiset intersection of their letters. LIGHT shares 4 with NIGHT (I, G, H, T).
 */
export function sharedLetters(a, b) {
  const counts = new Map();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let shared = 0;
  for (const ch of b) {
    const left = counts.get(ch) ?? 0;
    if (left > 0) { shared += 1; counts.set(ch, left - 1); }
  }
  return shared;
}

/** The letters the two words share, as a string (one entry per shared letter). */
export function sharedLetterString(a, b) {
  const counts = new Map();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let out = '';
  for (const ch of b) {
    const left = counts.get(ch) ?? 0;
    if (left > 0) { out += ch; counts.set(ch, left - 1); }
  }
  return out;
}

/**
 * A word from the list, not in `used`, sharing at least `minShared` letters with
 * `word` - the best echo available, preferring the most shared letters. Null when
 * no word echoes it.
 */
export function findEcho(word, used, minShared) {
  let best = null;
  let bestShared = minShared - 1;
  for (const candidate of WORDS) {
    if (candidate === word || used.has(candidate)) continue;
    const shared = sharedLetters(word, candidate);
    if (shared > bestShared) { best = candidate; bestShared = shared; }
  }
  return best;
}

/** A random starting word, 4 to 6 letters long. */
export function randomStart(random) {
  const pool = WORDS.filter((w) => w.length >= 4 && w.length <= 6);
  return pool[Math.floor(random() * pool.length)];
}
