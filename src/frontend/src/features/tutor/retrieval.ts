import { cosmicKnowledge } from '../../content/cosmicKnowledge';

interface KnowledgeItem {
  topic: string;
  content: string;
  keywords: string[];
}

// Build searchable knowledge base
const knowledgeBase: KnowledgeItem[] = [];

// Extract Solar System knowledge
const solarSystem = cosmicKnowledge.solarSystem;
knowledgeBase.push({
  topic: 'Solar System',
  content: solarSystem.intro,
  keywords: ['solar system', 'sun', 'planets', 'mass', 'gravity', 'formed', 'billion years']
});

solarSystem.sections.forEach(section => {
  section.subsections?.forEach(subsection => {
    subsection.items.forEach(item => {
      knowledgeBase.push({
        topic: 'Solar System',
        content: item,
        keywords: item.toLowerCase().split(/\W+/).filter(w => w.length > 3)
      });
    });
  });
  if (section.callout) {
    knowledgeBase.push({
      topic: 'Solar System',
      content: section.callout,
      keywords: section.callout.toLowerCase().split(/\W+/).filter(w => w.length > 3)
    });
  }
});

// Extract Black Holes knowledge
const blackHoles = cosmicKnowledge.blackHoles;
knowledgeBase.push({
  topic: 'Black Holes',
  content: blackHoles.intro,
  keywords: ['black hole', 'gravity', 'light', 'escape', 'matter', 'space']
});

blackHoles.sections.forEach(section => {
  section.subsections?.forEach(subsection => {
    subsection.items.forEach(item => {
      knowledgeBase.push({
        topic: 'Black Holes',
        content: item,
        keywords: item.toLowerCase().split(/\W+/).filter(w => w.length > 3)
      });
    });
  });
});

// Extract Stars knowledge
const stars = cosmicKnowledge.stars;
knowledgeBase.push({
  topic: 'Stars',
  content: stars.intro,
  keywords: ['star', 'plasma', 'gravity', 'hydrogen', 'helium', 'fusion', 'energy']
});

stars.sections.forEach(section => {
  section.subsections?.forEach(subsection => {
    subsection.items.forEach(item => {
      knowledgeBase.push({
        topic: 'Stars',
        content: item,
        keywords: item.toLowerCase().split(/\W+/).filter(w => w.length > 3)
      });
    });
  });
});

export function retrieveAnswer(question: string): string {
  const queryWords = question.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  
  // Score each knowledge item
  const scored = knowledgeBase.map(item => {
    let score = 0;
    queryWords.forEach(word => {
      if (item.keywords.includes(word)) {
        score += 2;
      }
      if (item.content.toLowerCase().includes(word)) {
        score += 1;
      }
    });
    return { item, score };
  });

  // Sort by score and get top matches
  scored.sort((a, b) => b.score - a.score);
  const topMatches = scored.filter(s => s.score > 0).slice(0, 3);

  if (topMatches.length === 0) {
    return 'I can answer questions about the Solar System, Black Holes, and Stars—try asking about planets, event horizons, or star life cycles.';
  }

  // Build answer from top matches
  const uniqueTopics = new Set(topMatches.map(m => m.item.topic));
  let answer = '';

  if (uniqueTopics.size === 1) {
    answer = `Based on what I know about ${topMatches[0].item.topic}:\n\n`;
  } else {
    answer = 'Here\'s what I found:\n\n';
  }

  topMatches.forEach((match, idx) => {
    if (idx > 0) answer += '\n\n';
    answer += match.item.content;
  });

  return answer;
}
