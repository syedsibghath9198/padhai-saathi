// Built-in demo content: 10 topics, each with a short answer in English and Hindi, plus a 3-question quiz.
// Quiz item format: [question, [option A, option B, option C], index of correct option]
const T = (id, title, keys, en, hi, quiz) => ({ id, title, keys, en, hi, quiz });

const TOPICS = [
  T('photosynthesis', { en: 'Photosynthesis', hi: 'प्रकाश संश्लेषण' },
    ['photosynthesis', 'prakash sanshleshan', 'प्रकाश संश्लेषण', 'plants make food', 'पौधे भोजन'],
    'Plants make their own food using sunlight, water and carbon dioxide. This happens in the green leaves, and plants give out oxygen.',
    'पौधे धूप, पानी और कार्बन डाइऑक्साइड से अपना भोजन बनाते हैं। यह हरी पत्तियों में होता है और पौधे ऑक्सीजन छोड़ते हैं।',
    [['Which gas do plants give out?', ['Oxygen', 'Nitrogen', 'Smoke'], 0],
     ['Where does photosynthesis happen?', ['Roots', 'Green leaves', 'Stem only'], 1],
     ['What do plants need from the sun?', ['Light', 'Sound', 'Wind'], 0]]),
  T('gravity', { en: 'Gravity', hi: 'गुरुत्वाकर्षण' },
    ['gravity', 'gurutvakarshan', 'गुरुत्वाकर्षण', 'gurutwakarshan', 'things fall', 'cheezein neeche'],
    'Gravity is the force that pulls things towards each other. The Earth pulls everything towards its centre, so a ball you drop falls down.',
    'गुरुत्वाकर्षण वह बल है जो चीज़ों को एक-दूसरे की ओर खींचता है। पृथ्वी हर चीज़ को अपने केंद्र की ओर खींचती है, इसलिए गेंद नीचे गिरती है।',
    [['Which direction does gravity pull things on Earth?', ['Up', 'Down', 'Sideways'], 1],
     ['What falls down when you drop it?', ['Only heavy things', 'Everything', 'Only balls'], 1],
     ['Who pulls the ball down?', ['The Earth', 'The Moon', 'The wind'], 0]]),
  T('water cycle', { en: 'Water cycle', hi: 'जल चक्र' },
    ['water cycle', 'jal chakra', 'जल चक्र', 'evaporation', 'rain kaise', 'बारिश कैसे'],
    'Sun heats water in rivers and seas, and it turns into vapour. The vapour rises, cools and makes clouds. Then it falls back as rain.',
    'सूरज नदियों और समुद्र के पानी को गर्म करता है और वह भाप बन जाता है। भाप ऊपर जाकर ठंडी होती है, बादल बनते हैं और फिर बारिश होती है।',
    [['What turns water into vapour?', ['Heat from the sun', 'Cold wind', 'Soil'], 0],
     ['What do vapour and cooling make?', ['Clouds', 'Rocks', 'Salt'], 0],
     ['How does water come back to Earth?', ['Rain', 'Smoke', 'Dust'], 0]]),
  T('fraction', { en: 'Fractions', hi: 'भिन्न' },
    ['fraction', 'fractions', 'bhinn', 'भिन्न', 'half', 'aadha', 'आधा'],
    'A fraction shows a part of a whole. In 3/4, the bottom number 4 tells how many equal parts there are, and the top number 3 tells how many parts we take.',
    'भिन्न किसी पूरी चीज़ का एक हिस्सा दिखाती है। 3/4 में नीचे की संख्या 4 बताती है कि कुल बराबर हिस्से कितने हैं, और ऊपर की संख्या 3 बताती है कि हमने कितने लिए।',
    [['In 1/2, what is the bottom number?', ['1', '2', '3'], 1],
     ['Which is bigger?', ['1/4', '1/2', 'Both same'], 1],
     ['A pizza has 8 equal slices. You eat 2. What fraction is that?', ['2/8', '8/2', '2/6'], 0]]),
  T('democracy', { en: 'Democracy', hi: 'लोकतंत्र' },
    ['democracy', 'loktantra', 'लोकतंत्र', 'election', 'voting', 'chunav', 'चुनाव'],
    'In a democracy, people choose their leaders by voting. Every adult citizen in India has one vote, and the leaders must follow the law.',
    'लोकतंत्र में लोग वोट देकर अपने नेता चुनते हैं। भारत में हर वयस्क नागरिक के पास एक वोट होता है और नेताओं को कानून मानना पड़ता है।',
    [['Who chooses leaders in a democracy?', ['The people', 'Only the army', 'Only teachers'], 0],
     ['How many votes does each adult citizen have in one election?', ['One', 'Two', 'Ten'], 0],
     ['What do we do to choose leaders?', ['Vote', 'Race', 'Draw'], 0]]),
  T('electric current', { en: 'Electric current', hi: 'विद्युत धारा' },
    ['electric current', 'electricity', 'current', 'bijli', 'बिजली', 'विद्युत'],
    'Electric current is the flow of tiny charged particles called electrons through a wire. It flows only when the circuit is closed, like a switch turned on.',
    'विद्युत धारा तार में इलेक्ट्रॉन नाम के छोटे कणों का बहाव है। यह तभी बहती है जब सर्किट बंद हो, जैसे स्विच ऑन होने पर।',
    [['What flows in a wire to make current?', ['Electrons', 'Water', 'Air'], 0],
     ['When does current flow?', ['Circuit is closed', 'Circuit is open', 'Never'], 0],
     ['Which part opens or closes a circuit?', ['Switch', 'Bulb cover', 'Plug colour'], 0]]),
  T('solar system', { en: 'Solar system', hi: 'सौरमंडल' },
    ['solar system', 'saurmandal', 'सौरमंडल', 'planets', 'grah', 'ग्रह'],
    'The solar system has the Sun at the centre and eight planets going around it. Earth is the third planet from the Sun.',
    'सौरमंडल में सूरज बीच में है और आठ ग्रह उसके चारों ओर घूमते हैं। पृथ्वी सूरज से तीसरा ग्रह है।',
    [['How many planets are in the solar system?', ['Eight', 'Five', 'Twelve'], 0],
     ['Which is at the centre?', ['The Sun', 'The Earth', 'The Moon'], 0],
     ['Earth is which planet from the Sun?', ['Third', 'First', 'Fifth'], 0]]),
  T('noun', { en: 'Noun', hi: 'संज्ञा' },
    ['noun', 'nouns', 'sangya', 'संज्ञा', 'naming word'],
    'A noun is a naming word. It names a person, place, animal or thing. For example: Ravi, Delhi, cow, book.',
    'संज्ञा किसी व्यक्ति, जगह, जानवर या चीज़ का नाम होती है। जैसे: रवि, दिल्ली, गाय, किताब।',
    [['Which word is a noun?', ['Delhi', 'Run', 'Quickly'], 0],
     ['A noun is a...', ['Naming word', 'Action word', 'Joining word'], 0],
     ['Which is NOT a noun?', ['Book', 'Jump', 'Cow'], 1]]),
  T('pythagoras', { en: 'Pythagoras theorem', hi: 'पाइथागोरस प्रमेय' },
    ['pythagoras', 'pythagorus', 'पाइथागोरस', 'right triangle', 'right angle triangle', 'समकोण'],
    'In a right-angled triangle, the square of the longest side (hypotenuse) equals the sum of the squares of the other two sides. So a² + b² = c².',
    'समकोण त्रिभुज में सबसे लंबी भुजा (कर्ण) का वर्ग, बाकी दो भुजाओं के वर्गों के जोड़ के बराबर होता है। यानी a² + b² = c²।',
    [['Which triangle does this theorem work for?', ['Right-angled', 'Any triangle', 'Circle'], 0],
     ['If the two sides are 3 and 4, the hypotenuse is...', ['5', '7', '6'], 0],
     ['The longest side is called...', ['Hypotenuse', 'Base', 'Height'], 0]]),
  T('monsoon', { en: 'Monsoon', hi: 'मानसून' },
    ['monsoon', 'mansoon', 'मानसून', 'baarish season', 'बारिश का मौसम'],
    'Monsoon is a seasonal wind that brings heavy rain to India, mostly from June to September. Farmers depend on it for their crops.',
    'मानसून मौसमी हवा है जो भारत में जून से सितंबर तक भारी बारिश लाती है। किसान अपनी फसलों के लिए इस पर निर्भर रहते हैं।',
    [['When does the monsoon mostly come to India?', ['June to September', 'December to February', 'March only'], 0],
     ['Who depends on the monsoon a lot?', ['Farmers', 'Pilots', 'Miners'], 0],
     ['Monsoon brings...', ['Heavy rain', 'Snow', 'Desert sand'], 0]])
];

// Pick the topic whose keywords best match the student's words. Returns null if nothing matches.
function findTopic(text) {
  const q = String(text || '').toLowerCase();
  let best = null, bestScore = 0;
  for (const t of TOPICS) {
    let score = 0;
    for (const k of t.keys) if (q.includes(k.toLowerCase())) score += k.length;
    if (score > bestScore) { best = t; bestScore = score; }
  }
  return best;
}

const byId = (id) => TOPICS.find((t) => t.id === id) || null;

module.exports = { TOPICS, findTopic, byId };
