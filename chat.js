// Gives the chat one tool that runs in the page, so the site needs no server. The model picks a topic, and the page
// returns the matching part of facts.js.
const topics = Object.keys(window.VICTOR);

document.querySelector('aiconnect-chat').tools = {
  async listTools() {
    return [{
      name: 'read_experience',
      description: "Reads the facts about Victor's work. Call it before every answer about him.",
      inputSchema: {
        type: 'object',
        properties: { topic: { type: 'string', enum: [...topics, 'all'], description: 'The part to read' } },
        required: ['topic'],
      },
    }];
  },
  async callTool(name, { topic }) {
    if (name !== 'read_experience') {
      throw new Error(`Unknown tool: ${name}`);
    }
    return JSON.stringify(topic in window.VICTOR ? { [topic]: window.VICTOR[topic] } : window.VICTOR);
  },
};
