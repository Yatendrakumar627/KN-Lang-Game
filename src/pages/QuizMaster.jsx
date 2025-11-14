 import { useMemo, useState } from "react";
 import { toast } from "../utils/toast.js";
 import { Stack, Card, CardContent, Typography, Button, LinearProgress, TextField, Select, MenuItem, FormControl, InputLabel, Box } from "@mui/material";

function buildQuestions() {
  const INCORRECTS = {
    'What gas do humans need to breathe?': ['Carbon dioxide', 'Nitrogen', 'Helium'],
    'What part of the plant carries out photosynthesis?': ['Root', 'Stem', 'Flower'],
    'What organ pumps blood through the body?': ['Lungs', 'Liver', 'Kidneys'],
    'What is Earth’s natural satellite?': ['Sun', 'Mars', 'Asteroid Belt'],
    'What do bees collect from flowers?': ['Seeds', 'Water', 'Sap'],
    'Which planet has the most moons?': ['Jupiter', 'Neptune', 'Uranus'],
    'What is the powerhouse of the cell?': ['Nucleus', 'Ribosome', 'Chloroplast'],
    'What is the boiling point of water in Celsius?': ['90', '80', '110'],
    'What part of the atom has a positive charge?': ['Electron', 'Neutron', 'Isotope'],
    'What is the most abundant gas in Earth’s atmosphere?': ['Oxygen', 'Carbon dioxide', 'Argon'],
    'What is the chemical formula for table salt?': ['H2O', 'CO2', 'KCl'],
    'What branch of science studies earthquakes?': ['Meteorology', 'Volcanology', 'Ecology'],
    'What is the 7th element on the periodic table?': ['Oxygen', 'Fluorine', 'Carbon'],
    'Which particle travels faster than anything known?': ['Electron', 'Neutron', 'Sound wave'],
    'What is the largest internal organ in the human body?': ['Heart', 'Lungs', 'Skin'],
    'Who built the Taj Mahal?': ['Akbar', 'Aurangzeb', 'Babur'],
    'Which ancient civilization built the pyramids?': ['Romans', 'Mayans', 'Greeks'],
    'Who was known as the Father of India?': ['Subhas Chandra Bose', 'Jawaharlal Nehru', 'B. R. Ambedkar'],
    'What do we call the period of the dinosaurs?': ['Paleozoic', 'Cenozoic', 'Cambrian'],
    'Which city was once known as Constantinople?': ['Athens', 'Rome', 'Baghdad'],
    'Who was the first emperor of China?': ['Liu Bang', 'Kublai Khan', 'Sun Yat-sen'],
    'Which war ended with the Treaty of Versailles?': ['World War II', 'Crimean War', 'Cold War'],
    'Who painted the ceiling of the Sistine Chapel?': ['Leonardo da Vinci', 'Raphael', 'Donatello'],
    'Which empire was ruled by Julius Caesar?': ['Byzantine Empire', 'Ottoman Empire', 'Macedonian Empire'],
    'What year did India gain independence?': ['1950', '1939', '1962'],
    'What year did the French Revolution begin?': ['1791', '1776', '1804'],
    'What was the capital of the Inca Empire?': ['Lima', 'Quito', 'La Paz'],
    'Who was the last Queen of France?': ['Catherine de Medici', 'Anne of Austria', 'Eleanor of Aquitaine'],
    'Which civilization used cuneiform writing?': ['Egyptians', 'Phoenicians', 'Hittites'],
    "Which war was also called the Seven Years' War?": ['Napoleonic Wars', 'Thirty Years\' War', 'American Civil War'],
    'Which animal is known as the King of the Jungle?': ['Tiger', 'Elephant', 'Bear'],
    'What fruit keeps doctors away when eaten daily?': ['Banana', 'Orange', 'Mango'],
    'Which bird is famous for mimicking sounds?': ['Eagle', 'Sparrow', 'Crow'],
    'Which animal can live without water the longest?': ['Elephant', 'Horse', 'Giraffe'],
    'Which ocean is the largest?': ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
    'What is the only mammal capable of true flight?': ['Flying squirrel', 'Gliding possum', 'Sugar glider'],
    'How many teeth does an adult human usually have?': ['28', '30', '34'],
    'What is the fastest land animal?': ['Pronghorn', 'Lion', 'Horse'],
    'Which creature has three hearts?': ['Squid', 'Shark', 'Whale'],
    'Which insect has the shortest lifespan?': ['Housefly', 'Butterfly', 'Mosquito'],
  };

  const qs = [
    { category: "Science", difficulty: "Easy", questionText: "What gas do humans need to breathe?", correctAnswer: "Oxygen" },
{ category: "Science", difficulty: "Easy", questionText: "What part of the plant carries out photosynthesis?", correctAnswer: "Leaf" },
{ category: "Science", difficulty: "Easy", questionText: "What organ pumps blood through the body?", correctAnswer: "Heart" },
{ category: "Science", difficulty: "Easy", questionText: "What is Earth’s natural satellite?", correctAnswer: "Moon" },
{ category: "Science", difficulty: "Easy", questionText: "What do bees collect from flowers?", correctAnswer: "Nectar" },
{ category: "Science", difficulty: "Medium", questionText: "Which planet has the most moons?", correctAnswer: "Saturn" },
{ category: "Science", difficulty: "Medium", questionText: "What is the powerhouse of the cell?", correctAnswer: "Mitochondria" },
{ category: "Science", difficulty: "Medium", questionText: "What is the boiling point of water in Celsius?", correctAnswer: "100" },
{ category: "Science", difficulty: "Medium", questionText: "What part of the atom has a positive charge?", correctAnswer: "Proton" },
{ category: "Science", difficulty: "Medium", questionText: "What is the most abundant gas in Earth’s atmosphere?", correctAnswer: "Nitrogen" },
{ category: "Science", difficulty: "Hard", questionText: "What is the chemical formula for table salt?", correctAnswer: "NaCl" },
{ category: "Science", difficulty: "Hard", questionText: "What branch of science studies earthquakes?", correctAnswer: "Seismology" },
{ category: "Science", difficulty: "Hard", questionText: "What is the 7th element on the periodic table?", correctAnswer: "Nitrogen" },
{ category: "Science", difficulty: "Hard", questionText: "Which particle travels faster than anything known?", correctAnswer: "Photon" },
{ category: "Science", difficulty: "Hard", questionText: "What is the largest internal organ in the human body?", correctAnswer: "Liver" },

{ category: "History", difficulty: "Easy", questionText: "Who built the Taj Mahal?", correctAnswer: "Shah Jahan" },
{ category: "History", difficulty: "Easy", questionText: "Which ancient civilization built the pyramids?", correctAnswer: "Egyptians" },
{ category: "History", difficulty: "Easy", questionText: "Who was known as the Father of India?", correctAnswer: "Mahatma Gandhi" },
{ category: "History", difficulty: "Easy", questionText: "What do we call the period of the dinosaurs?", correctAnswer: "Mesozoic" },
{ category: "History", difficulty: "Easy", questionText: "Which city was once known as Constantinople?", correctAnswer: "Istanbul" },
{ category: "History", difficulty: "Medium", questionText: "Who was the first emperor of China?", correctAnswer: "Qin Shi Huang" },
{ category: "History", difficulty: "Medium", questionText: "Which war ended with the Treaty of Versailles?", correctAnswer: "World War I" },
{ category: "History", difficulty: "Medium", questionText: "Who painted the ceiling of the Sistine Chapel?", correctAnswer: "Michelangelo" },
{ category: "History", difficulty: "Medium", questionText: "Which empire was ruled by Julius Caesar?", correctAnswer: "Roman Empire" },
{ category: "History", difficulty: "Medium", questionText: "What year did India gain independence?", correctAnswer: "1947" },
{ category: "History", difficulty: "Hard", questionText: "What year did the French Revolution begin?", correctAnswer: "1789" },
{ category: "History", difficulty: "Hard", questionText: "What was the capital of the Inca Empire?", correctAnswer: "Cusco" },
{ category: "History", difficulty: "Hard", questionText: "Who was the last Queen of France?", correctAnswer: "Marie Antoinette" },
{ category: "History", difficulty: "Hard", questionText: "Which civilization used cuneiform writing?", correctAnswer: "Sumerians" },
{ category: "History", difficulty: "Hard", questionText: "Which war was also called the Seven Years' War?", correctAnswer: "French and Indian War" },

{ category: "FunFacts", difficulty: "Easy", questionText: "Which animal is known as the King of the Jungle?", correctAnswer: "Lion" },
{ category: "FunFacts", difficulty: "Easy", questionText: "What fruit keeps doctors away when eaten daily?", correctAnswer: "Apple" },
{ category: "FunFacts", difficulty: "Easy", questionText: "Which bird is famous for mimicking sounds?", correctAnswer: "Parrot" },
{ category: "FunFacts", difficulty: "Easy", questionText: "Which animal can live without water the longest?", correctAnswer: "Camel" },
{ category: "FunFacts", difficulty: "Easy", questionText: "Which ocean is the largest?", correctAnswer: "Pacific Ocean" },
{ category: "FunFacts", difficulty: "Medium", questionText: "What is the only mammal capable of true flight?", correctAnswer: "Bat" },
{ category: "FunFacts", difficulty: "Medium", questionText: "How many teeth does an adult human usually have?", correctAnswer: "32" },
{ category: "FunFacts", difficulty: "Medium", questionText: "What is the fastest land animal?", correctAnswer: "Cheetah" },
{ category: "FunFacts", difficulty: "Medium", questionText: "Which creature has three hearts?", correctAnswer: "Octopus" },
{ category: "FunFacts", difficulty: "Medium", questionText: "Which insect has the shortest lifespan?", correctAnswer: "Mayfly" },

  ];
  // Enrich with incorrectAnswers when available
  return qs.map(q => ({
    ...q,
    incorrectAnswers: INCORRECTS[q.questionText] || q.incorrectAnswers,
  }));
}

function scoreDelta(diff, correct) {
  if (correct) return diff === "Easy" ? 5 : diff === "Medium" ? 10 : 15;
  return diff === "Easy" ? -2 : diff === "Medium" ? -5 : -7;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildOptions(question, allQuestions) {
  if (!question) return [];
  const correct = question.correctAnswer;
  // Prefer provided incorrectAnswers if available
  if (Array.isArray(question.incorrectAnswers) && question.incorrectAnswers.length >= 3) {
    const distractors = shuffle(question.incorrectAnswers).slice(0, 3);
    return shuffle([correct, ...distractors]);
  }
  const pool = allQuestions
    .map(q => q.correctAnswer)
    .filter(ans => ans.toLowerCase() !== correct.toLowerCase());
  const distractors = shuffle(pool).slice(0, 3);
  return shuffle([correct, ...distractors]);
}

export default function QuizMaster() {
  const questions = useMemo(buildQuestions, []);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [current, setCurrent] = useState(null);
  const [selected, setSelected] = useState("");
  const [options, setOptions] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState([]);
  const [asked, setAsked] = useState([]); // track asked question texts for this session
  const [sessionPool, setSessionPool] = useState([]); // generated or fallback pool for this run
  const [loading, setLoading] = useState(false);
  const [sessionQueue, setSessionQueue] = useState([]); // shuffled questions for this session
  const [qIndex, setQIndex] = useState(0);
  const [lastCorrect, setLastCorrect] = useState(null);

  // Save / Load / Reset
  function saveQuiz() {
    const state = {
      name, category, difficulty, started, finished, score, count,
      current,
      selected,
      asked,
      sessionQueue,
      qIndex,
      lastCorrect,
    };
    localStorage.setItem('kn_qm_state', JSON.stringify(state));
    toast('Quiz saved', 'success');
  }

  function loadQuiz() {
    const raw = localStorage.getItem('kn_qm_state');
    if (!raw) { toast('No save found', 'warn'); return; }
    try {
      const s = JSON.parse(raw);
      setName(s.name || "");
      setCategory(s.category || "");
      setDifficulty(s.difficulty || "");
      setStarted(!!s.started);
      setFinished(!!s.finished);
      setScore(Number.isFinite(s.score) ? s.score : 0);
      setCount(Number.isFinite(s.count) ? s.count : 0);
      setCurrent(s.current || null);
      setSelected(s.selected || "");
      setAsked(Array.isArray(s.asked) ? s.asked : []);
      setSessionQueue(Array.isArray(s.sessionQueue) ? s.sessionQueue : []);
      setQIndex(Number.isFinite(s.qIndex) ? s.qIndex : 0);
      setLastCorrect(typeof s.lastCorrect === 'boolean' ? s.lastCorrect : null);
      // regenerate options if a current exists
      if (s.current) {
        const source = (Array.isArray(s.sessionQueue) && s.sessionQueue.length) ? s.sessionQueue : questions;
        const opts = buildOptions(s.current, source);
        setOptions(opts);
      }
      setFeedback("Loaded saved quiz.");
      toast('Quiz loaded', 'info');
    } catch {
      setFeedback("Failed to load save.");
      toast('Failed to load', 'warn');
    }
  }

  function resetQuiz() {
    setName("");
    setCategory("");
    setDifficulty("");
    setStarted(false);
    setFinished(false);
    setScore(0);
    setCount(0);
    setCurrent(null);
    setSelected("");
    setFeedback("Quiz reset.");
    localStorage.removeItem('kn_qm_state');
    toast('Quiz reset', 'info');
  }

  function basePool() {
    const pool = sessionPool && sessionPool.length ? sessionPool : questions;
    return pool;
  }

  function filteredPool() {
    return basePool().filter(q => (!category || q.category === category) && (!difficulty || q.difficulty === difficulty));
  }

  function buildQueue(base) {
    const filtered = base.filter(q => (!category || q.category === category) && (!difficulty || q.difficulty === difficulty));
    const uniq = [];
    const seen = new Set();
    for (const q of filtered) {
      const key = q.questionText;
      if (!seen.has(key)) { seen.add(key); uniq.push(q); }
    }
    // If no category filter, enforce 4/3/3 balance across Science/History/FunFacts
    let queue;
    if (!category) {
      const byCat = {
        Science: uniq.filter(x => x.category === 'Science'),
        History: uniq.filter(x => x.category === 'History'),
        FunFacts: uniq.filter(x => x.category === 'FunFacts'),
      };
      const take = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));
      const partS = take(byCat.Science, 4);
      const partH = take(byCat.History, 3);
      const partF = take(byCat.FunFacts, 3);
      queue = [...partS, ...partH, ...partF];
      // If total < 10, backfill from remaining regardless of category
      if (queue.length < 10) {
        const chosen = new Set(queue.map(x => x.questionText));
        const rest = uniq.filter(x => !chosen.has(x.questionText));
        queue = queue.concat(take(rest, 10 - queue.length));
      }
      // Shuffle to interleave categories
      queue = shuffle(queue).slice(0, 10);
    } else {
      queue = shuffle(uniq).slice(0, 10);
    }
    // 50% chance reverse order
    if (Math.random() < 0.5) queue = queue.reverse();
    // random rotate by offset
    if (queue.length > 1) {
      const off = Math.floor(Math.random() * queue.length);
      queue = queue.slice(off).concat(queue.slice(0, off));
    }
    return queue;
  }

  async function startQuiz() {
    if (loading) return;
    setLoading(true);
    setStarted(true);
    setFinished(false);
    setScore(0);
    setCount(0);
    setFeedback("");
    setAsked([]);
    setLastCorrect(null);
    // Local-only mode
    setSessionPool(questions);
    toast('Using local question bank', 'info');
    const pickFrom = questions;
    const queue = buildQueue(pickFrom);
    setSessionQueue(queue);
    // For Mixed difficulty, pick a random difficulty bucket as the first
    let first = queue[0] || null;
    if (!difficulty && queue.length) {
      const buckets = {
        Easy: queue.filter(x => x.difficulty === 'Easy'),
        Medium: queue.filter(x => x.difficulty === 'Medium'),
        Hard: queue.filter(x => x.difficulty === 'Hard'),
      };
      const order = shuffle(['Easy','Medium','Hard']);
      for (const k of order) {
        if (buckets[k].length) { first = buckets[k][Math.floor(Math.random() * buckets[k].length)]; break; }
      }
      // rotate queue so that first is in front
      const idx = queue.findIndex(x => x.questionText === first.questionText);
      if (idx > 0) queue = queue.slice(idx).concat(queue.slice(0, idx));
      setSessionQueue(queue);
    }
    setQIndex(0);
    setCurrent(first);
    setOptions(buildOptions(first, queue.length ? queue : pickFrom));
    setSelected("");
    setSubmitted(false);
    if (first) setAsked([first.questionText]);
    setLoading(false);
  }

  const answered = selected.trim().length > 0;

  function submitAnswer() {
    if (!current) return;
    const correct = (selected || "").trim().toLowerCase() === current.correctAnswer.toLowerCase();
    setScore(s => s + scoreDelta(current.difficulty, correct));
    const yay = [
      "Correct! Someone studied! Your neurons are celebrating!",
      "Boom! Nailed it. Doodle approved.",
      "Right answer. The QuizMaster grudgingly respects you.",
    ];
    const nay = [
      "Wrong! But points for creativity. If imagination had marks, you'd top.",
      "Close... if we were grading on imagination.",
      "Not quite. Consider this a plot twist.",
    ];
    setFeedback(correct ? yay[Math.floor(Math.random()*yay.length)] : nay[Math.floor(Math.random()*nay.length)]);
    setLastCorrect(correct);
    saveQuiz();
    setSubmitted(true);
    setHistory(h => [...h, { question: current.questionText, correctAnswer: current.correctAnswer, selected, isCorrect: correct }]);
  }

  function nextQuestion() {
    const newCount = count + 1;
    // Candidates not yet asked
    const remaining = sessionQueue.filter(q => !asked.includes(q.questionText));
    if (remaining.length === 0) {
      setFinished(true);
      setStarted(false);
      setCurrent(null);
      return;
    }
    setCount(newCount);
    setSelected("");
    setFeedback("");
    // If user fixed a difficulty, keep remaining order; else adaptively choose difficulty
    let qn = null;
    if (difficulty) {
      qn = remaining[0];
    } else {
      const easy = remaining.filter(q => q.difficulty === 'Easy');
      const medium = remaining.filter(q => q.difficulty === 'Medium');
      const hard = remaining.filter(q => q.difficulty === 'Hard');
      const pickFrom = lastCorrect === true ? (hard.length ? hard : (medium.length ? medium : easy))
                      : lastCorrect === false ? (easy.length ? easy : (medium.length ? medium : hard))
                      : (medium.length ? medium : (easy.length ? easy : hard));
      qn = pickFrom[Math.floor(Math.random() * pickFrom.length)];
    }
    const nextIdx = sessionQueue.findIndex(q => q.questionText === qn.questionText);
    setQIndex(nextIdx >= 0 ? nextIdx : qIndex + 1);
    setCurrent(qn);
    setOptions(buildOptions(qn, sessionQueue.length ? sessionQueue : basePool()));
    saveQuiz();
    setSubmitted(false);
    if (qn) setAsked(a => [...a, qn.questionText]);
  }

  function verdictText() {
    if (score >= 80) return "\uD83D\uDC51 Quiz Royalty!";
    if (score >= 50) return "Good effort — Quiz Master in training.";
    return "Better luck next time, genius.";
  }

  function rankChip() {
    if (score >= 80) return { label: 'Royalty', color: 'success' };
    if (score >= 50) return { label: 'Apprentice', color: 'info' };
    return { label: 'Rookie', color: 'warning' };
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Quiz Master</Typography>

      {!started && !finished && (
        <Card variant="outlined">
          <CardContent>
            <Stack spacing={2}>
              <TextField label="Name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
              <FormControl fullWidth>
                <InputLabel id="cat">Category</InputLabel>
                <Select labelId="cat" label="Category" value={category} onChange={e => setCategory(e.target.value)}>
                  <MenuItem value="">Choose...</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="History">History</MenuItem>
                  <MenuItem value="FunFacts">FunFacts</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel id="diff">Difficulty</InputLabel>
                <Select labelId="diff" label="Difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
                  <MenuItem value="">Choose...</MenuItem>
                  <MenuItem value="Easy">Easy</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Hard">Hard</MenuItem>
                </Select>
              </FormControl>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                <Button variant="contained" disabled={!name || !category || !difficulty} onClick={startQuiz}>Start</Button>
                <Button onClick={loadQuiz}>Load</Button>
                <Button onClick={resetQuiz}>Reset</Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      )}

      {started && current && (
        <Card variant="outlined">
          <CardContent>
            <LinearProgress variant="determinate" value={count * 10} sx={{ mb: 2 }} />
            <Typography variant="body2" sx={{ mb: 1 }}><strong>Player:</strong> {name} | <strong>Score:</strong> {score} | <strong>Q:</strong> {count + 1}/10</Typography>
            <Typography variant="body2" sx={{ mb: 1 }}><strong>Category:</strong> {category} | <strong>Difficulty:</strong> {difficulty}</Typography>
            <Typography variant="subtitle1" sx={{ mb: 1 }}><strong>Q:</strong> {current.questionText}</Typography>
            <Stack spacing={1} sx={{ mb: 1 }}>
              {options.map((opt) => {
                const isCorrect = submitted && opt.toLowerCase() === current.correctAnswer.toLowerCase();
                const isWrongSel = submitted && selected === opt && !isCorrect;
                return (
                  <Button
                    key={opt}
                    variant={selected === opt ? 'contained' : 'outlined'}
                    color={isCorrect ? 'success' : isWrongSel ? 'error' : 'primary'}
                    onClick={() => !submitted && setSelected(opt)}
                    disabled={submitted}
                    sx={{ justifyContent: 'flex-start' }}
                  >
                    {opt}
                  </Button>
                );
              })}
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Button variant="contained" onClick={submitAnswer} disabled={!answered || submitted}>Submit</Button>
              <Button variant="outlined" onClick={nextQuestion} disabled={!submitted}>Next</Button>
              <Button onClick={saveQuiz}>Save</Button>
              <Button onClick={loadQuiz}>Load</Button>
              <Button onClick={resetQuiz}>Reset</Button>
            </Stack>
            {feedback && (
              <Typography variant="body2" sx={{ mt: 1 }} color={feedback.startsWith('Correct') ? 'success.main' : 'error.main'}>
                {feedback}
              </Typography>
            )}
          </CardContent>
        </Card>
      )}

      {finished && (
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6">🎉 QUIZ OVER! 🎉</Typography>
            <Typography variant="body1">Your Score: {score}</Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>{verdictText()}</Typography>
            <Box sx={{ mb: 2 }}>
              {/* Rank chip */}
              {(() => { const r = rankChip(); return <Button size="small" variant="outlined" color={r.color}>{r.label}</Button> })()}
            </Box>
            <Typography variant="subtitle1" sx={{ mt: 1, mb: 1 }}>Review</Typography>
            <Stack spacing={1} sx={{ maxHeight: 320, overflow: 'auto', mb: 2 }}>
              {history.map((h, idx) => (
                <Box key={idx} sx={{ p: 1, border: '1px solid', borderColor: h.isCorrect ? 'success.light' : 'error.light', borderRadius: 1 }}>
                  <Typography variant="body2"><strong>Q{idx+1}:</strong> {h.question}</Typography>
                  <Typography variant="body2" color={h.isCorrect ? 'success.main' : 'error.main'}>
                    Your answer: {h.selected || '—'} {h.isCorrect ? '✓' : '✗'}
                  </Typography>
                  {!h.isCorrect && (
                    <Typography variant="body2">Correct: {h.correctAnswer}</Typography>
                  )}
                </Box>
              ))}
            </Stack>
            <Button variant="contained" onClick={() => { setFinished(false); setCategory(""); setDifficulty(""); setName(""); }}>Play again</Button>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}
