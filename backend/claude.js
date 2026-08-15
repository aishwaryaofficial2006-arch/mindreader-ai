const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic();

const questionTemplates = {
  curious: [
    "Can it be physically touched?",
    "Is it alive?",
    "Would you find it in a house?",
    "Does it have a specific color?",
    "Can it move on its own?",
    "Is it related to nature?",
    "Would a child know what it is?",
    "Does it have a specific purpose?",
    "Is it bigger than a bread box?",
    "Can you see it from far away?"
  ],
  logical: [
    "Is it a noun in English?",
    "Does it exist in the physical world?",
    "Is it an object?",
    "Is it commonly used?",
    "Does it have multiple parts?",
    "Is it human-made?",
    "Is it singular?",
    "Can it be destroyed?",
    "Is it older than 100 years?",
    "Is it considered valuable?"
  ],
  creative: [
    "Would it appear in a fantasy movie?",
    "Can you imagine it in bright colors?",
    "Is it something you'd dream about?",
    "Could it be a metaphor for something?",
    "Does it inspire creativity?",
    "Is it more beautiful or useful?",
    "Could children play with it?",
    "Is it related to emotions?",
    "Would an artist paint it?",
    "Is it associated with a season?"
  ]
};

async function askQuestion(personality, previousAnswers, questionNumber) {
  try {
    const templates = questionTemplates[personality] || questionTemplates.curious;
    
    if (questionNumber < 10) {
      return templates[Math.floor(Math.random() * templates.length)];
    }

    const prompt = `Based on these previous answers: ${previousAnswers.join(', ')}

Generate a smart follow-up yes/no question to narrow down what the person is thinking of. 
Be ${personality} in your approach.
Only respond with the question, nothing else.`;

    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 100,
      messages: [{ role: 'user', content: prompt }]
    });

    return response.content[0].text.trim();
  } catch (err) {
    console.error('Error asking question:', err);
    return "Is it a common object?";
  }
}

async function makeGuess(personality, answers, theme) {
  try {
    const prompt = `Based on these yes/no answers: ${answers.join(', ')}

The person was thinking of something related to: ${theme || 'general'}

Make ONE intelligent guess about what they were thinking of.
Only respond with the guess (one or two words max), nothing else.`;

    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 50,
      messages: [{ role: 'user', content: prompt }]
    });

    return response.content[0].text.trim();
  } catch (err) {
    console.error('Error making guess:', err);
    return "Mystery Thing";
  }
}

module.exports = {
  askQuestion,
  makeGuess
};