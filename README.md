# SO MENGA — Immersive Dialect Storytelling Platform

Bring Italy's dialects to life: discover, listen, and connect across generations through immersive stories.

## Deliverables

### Key Documents

- Proposed solution (concept and rationale): [doc/A4 Proposed Solution/proposed_solution.md](doc/A4%20Proposed%20Solution/proposed_solution.md)
- Usability testing report: [doc/A5 Usability Testing/usability_testing.pdf](doc/A5%20Usability%20Testing/usability_testing.pdf)
- Final report (PDF): [doc/Final Report/final_report.pdf](doc/Final%20Report/final_report.pdf)

### Additional Materials

- Interviews: [doc/A1 Interviews/](doc/A1%20Interviews/)
- Prototypes: [doc/A2 Prototypes/](doc/A2%20Prototypes/)

## Design & Process

### Problem Statement

Italian dialects are a core part of local identity and cultural memory, but their everyday use is declining, especially among younger generations. Existing learning experiences are often perceived as formal and decontextualized, which reduces motivation and long-term engagement.

### Goals

- Preserve and valorize dialects as living cultural heritage
- Foster intergenerational exchange between younger and older users
- Enable informal, contextualized learning through storytelling
- Prioritize authenticity and emotional engagement over purely academic instruction
- Use technology to facilitate (not replace) human connection

### Approach

SO MENGA follows a user-centered HCI process with iterative refinement:

- Research: semi-structured interviews across diverse user profiles
- Synthesis: needfinding, insights, and requirement definition
- Design: low-to-high fidelity prototyping
- Evaluation: heuristic reviews and usability testing

### User Research

- 5 semi-structured interviews
- Participants: 3 immediate users, 1 extreme user, 1 domain expert
- Topics: dialect usage and familiarity, emotional value, intergenerational communication, technology in learning

### Synthesis

Key insights:

- Dialects are strongly tied to identity and memory
- Learning becomes meaningful when it is contextual and immersive
- Users value authentic content (stories, humor, local references)
- Intergenerational connection is a strong motivator

Derived needs:

- Experience dialect as a living practice
- Connect language to places, people, and traditions
- Support creative, low-friction intergenerational communication
- Make dialects relevant in contemporary contexts

### Concept

SO MENGA reframes dialect learning as an immersive storytelling experience. Users can listen to real stories linked to regions and communities, practice comprehension through interactive quizzes, and contribute their own recordings to a shared cultural archive.

### Prototyping & Evaluation

- Low-fidelity: paper prototypes exploring flows and interactions (AR mobile concept and web application)
- Mid/High-fidelity: Figma prototypes iterated based on usability feedback
- Heuristic evaluation: four evaluations focusing on navigation, feedback, error prevention, and consistency

### Outcome

The result is a platform concept designed to bridge generational gaps, make dialects socially meaningful again, and provide a digital space for shared cultural memory.

## Solution Details

### Core Features



- Story listening: users can play an audio story and see the related context.
- Interactive quizzes: after a story, users answer short questions to check comprehension. The system validates answers, computes a score and shows immediate feedback.
- User-generated content: users can upload new stories (audio + metadata). The backend stores the file, creates the story record, and prepares it for review/visibility in the archive.
- Dialect exploration: users can browse or search dialect words/expressions by region and see how they connect to stories and local context.

### Architecture & Tech Stack

- Frontend: React, React Router, Bootstrap / React Bootstrap, Vite
- Backend: Node.js, Express.js
- Database: SQLite
- Other tools: Multer (file uploads), ffmpeg (audio processing), whisper.cpp (speech-to-text)


### Getting Started (Development)

Prerequisites: Node.js 18+ and npm

Install dependencies and run in development:

```bash
# Server
cd server
npm install
npm run dev

# Client (in a separate terminal)
cd client
npm install
npm run dev
```

Default URLs:

- API server: `http://localhost:3001` 
- Frontend dev server: `http://localhost:5173`

### Transcription Configuration (Optional)

The backend includes an audio transcription step for uploaded stories. To enable it, configure these environment variables (in `server/.env` or your shell):

- `WHISPER_CLI_PATH`: path to `whisper-cli` (from whisper.cpp)
- `WHISPER_MODEL_PATH`: path to a Whisper model file
- `FFMPEG_PATH` (optional): path to `ffmpeg` (default: `ffmpeg` on PATH)

Additional knobs (optional): `WHISPER_LANGUAGE`, `WHISPER_PROMPT`, `WHISPER_NO_GPU`, `WHISPER_THREADS`, `WHISPER_BEAM_SIZE`, `WHISPER_BEST_OF`, `WHISPER_MAX_LEN`.


## Team

Project developed by Group 404 — Human Found:

- Pietro Di Maggio
- Francesco Rampanti
- Radu Alexandru Iancu
- Gabriele Mondino