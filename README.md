# Interview Victor on your own AI

A job application you can question, built with [TensorPass AI Connect](https://github.com/tensorpass/aiconnect).

Ask the chat about my work and your own AI account writes the answer. The page has no server and holds no AI key, so it costs me nothing to run.

I made it for my application to be Social Media and Creator Manager at TensorPass. The page also has three posts, a creator brief and The Chatbot Awards, a 46-second pilot for a video series. Its chatbots are fictional and its answers are simulated.

## How it works

- `index.html` adds the chat with one script tag and one `<aiconnect-chat>` element.
- `facts.js` holds what the chat knows about me, including what I haven't done.
- `chat.js` gives the chat one tool, `read_experience`, which runs in the page and reads `facts.js`. That's how a static page can use its own data without an MCP server.

## Run it

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 and connect your AI, either with [AI Wallet](https://tensorpass.app/wallet) or by signing in to OpenRouter.

## AI models

Claude Opus 5.6: helped write the code and the text, and animated the video. I reviewed all of it, and the facts are mine.

This is my own project, not an official TensorPass page. The page font is Bricolage Grotesque, under the SIL Open Font License (`fonts/OFL.txt`).
