const fs = require('fs');
const crypto = require('crypto');

const dataPath = '/Users/ramil/.gemini/antigravity/brain/bece6db6-66b0-4641-9c93-3bff6826d3ad/scratch/curriculum_data.json';
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const physTopics = [];
const algTopics = [];
const cards = [];

data.curriculum.forEach(block => {
  const subj = block.subject.toLowerCase();
  const grade = block.grade;
  
  block.topics.forEach(t => {
    // Generate a unique id for the topic
    const safeName = t.topicName.split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
    const tId = `${subj.slice(0, 4)}_${grade}_${safeName}`;
    const desc = (t.keyFormulas || []).join(', ');
    const topicStr = `    { id: '${tId}', title: ${JSON.stringify(t.topicName)}, description: ${JSON.stringify(desc)}, locked: false }`;
    
    if (subj === 'physics') {
      physTopics.push(topicStr);
    } else {
      algTopics.push(topicStr);
    }
    
    t.questions.forEach(q => {
      const cId = crypto.randomUUID();
      const question = JSON.stringify(q.question);
      const correctAnswer = JSON.stringify(q.correctAnswer || q.expectedAnswer);
      const optionsStr = q.options ? `,\n    options: ${JSON.stringify(q.options)}` : '';
      
      const cardStr = `  {\n    id: '${cId}',\n    subject: '${subj}',\n    topicId: '${tId}',\n    question: ${question},\n    correctAnswer: ${correctAnswer}${optionsStr}\n  }`;
      cards.push(cardStr);
    });
  });
});

const topicsPath = '/Users/ramil/.gemini/antigravity/scratch/flashcard-learning/lib/data/topics.ts';
let topicsContent = fs.readFileSync(topicsPath, 'utf8');

topicsContent = topicsContent.replace(
  'physics: [',
  'physics: [\n' + physTopics.join(',\n') + ','
);
topicsContent = topicsContent.replace(
  'algebra: [',
  'algebra: [\n' + algTopics.join(',\n') + ','
);
fs.writeFileSync(topicsPath, topicsContent, 'utf8');

const cardsPath = '/Users/ramil/.gemini/antigravity/scratch/flashcard-learning/lib/data/cards.ts';
let cardsContent = fs.readFileSync(cardsPath, 'utf8');

cardsContent = cardsContent.replace(
  'export const initialCards: Flashcard[] = [',
  'export const initialCards: Flashcard[] = [\n' + cards.join(',\n') + ','
);
fs.writeFileSync(cardsPath, cardsContent, 'utf8');

console.log('Update complete.');
