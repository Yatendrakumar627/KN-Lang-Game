 import { useMemo, useState, useEffect, useRef } from "react";
 import { toast } from "../utils/toast.js";
 import { Grid, Card, CardContent, Typography, Stack, Button, Chip, TextField, Box, Tooltip } from "@mui/material";

function buildWorld() {
  const entrance = {
    name: "Entrance",
    description: "A dim corridor with suspicious vibes.",
    items: [],
    exits: { north: "PuzzleRoom", east: "Storage", west: "Hall" },
    puzzleItem: "",
    puzzleMessage: "",
    puzzleSolvedMessage: "",
    puzzleSolved: false,
  };

  const storage = {
    name: "Storage",
    description: "Dusty room, full of regrets and shelves.",
    items: ["key"],
    exits: { west: "Entrance" },
    puzzleItem: "",
    puzzleMessage: "",
    puzzleSolvedMessage: "",
    puzzleSolved: false,
  };

  const puzzle = {
    name: "PuzzleRoom",
    description: "A mysterious locked door blocks your way.",
    items: [],
    exits: { south: "Entrance", north: "TreasureRoom" },
    puzzleItem: "key",
    puzzleMessage: "The door remains closed. Probably needs a key.",
    puzzleSolvedMessage: "The door swings open dramatically!",
    puzzleSolved: false,
  };

  const treasure = {
    name: "TreasureRoom",
    description: "A glowing room filled with gold. You're rich!",
    items: ["golden statue"],
    exits: {},
    puzzleItem: "",
    puzzleMessage: "",
    puzzleSolvedMessage: "",
    puzzleSolved: false,
  };

  // New wing
  const hall = {
    name: "Hall",
    description: "An echoing hall with faded banners.",
    items: [],
    exits: { east: "Entrance", south: "Library", north: "SealedDoor" },
    puzzleItem: "",
    puzzleMessage: "",
    puzzleSolvedMessage: "",
    puzzleSolved: false,
  };

  const library = {
    name: "Library",
    description: "Shelves of dusty tomes. Knowledge... and allergies.",
    items: ["book"],
    exits: { north: "Hall" },
    puzzleItem: "",
    puzzleMessage: "",
    puzzleSolvedMessage: "",
    puzzleSolved: false,
  };

  const sealed = {
    name: "SealedDoor",
    description: "A heavy door with a book-shaped indentation.",
    items: [],
    exits: { north: "Secret" , south: "Hall" },
    puzzleItem: "book",
    puzzleMessage: "The door refuses. Perhaps offer it literature?",
    puzzleSolvedMessage: "The door slides open after accepting the book.",
    puzzleSolved: false,
  };

  const secret = {
    name: "Secret",
    description: "A small chamber with a curious amulet.",
    items: ["amulet"],
    exits: { south: "SealedDoor" },
    puzzleItem: "",
    puzzleMessage: "",
    puzzleSolvedMessage: "",
    puzzleSolved: false,
  };

  return {
    Entrance: entrance,
    Storage: storage,
    PuzzleRoom: puzzle,
    TreasureRoom: treasure,
    Hall: hall,
    Library: library,
    SealedDoor: sealed,
    Secret: secret,
  };
}

export default function TextAdventure() {
  const rooms = useMemo(() => buildWorld(), []);
  const [player, setPlayer] = useState({
    name: "",
    isAlive: true,
    inventory: [],
  });
  const [currentRoomKey, setCurrentRoomKey] = useState("Entrance");
  const [log, setLog] = useState(["✨ Welcome to KN-Land Adventure! ✨"]);
  const [cmd, setCmd] = useState("");
  const logEndRef = useRef(null);
  const [visited, setVisited] = useState(new Set(["Entrance"]));
  const [showAllLog, setShowAllLog] = useState(false);

  const currentRoom = rooms[currentRoomKey];
  const needsItem = !!currentRoom.puzzleItem && !currentRoom.puzzleSolved;
  const hasNeededItem = needsItem && player.inventory.includes(currentRoom.puzzleItem);

  function objectiveText() {
    if (currentRoomKey === 'PuzzleRoom') {
      if (!rooms.PuzzleRoom.puzzleSolved) {
        return player.inventory.includes('key') ? 'Use Interact to unlock the door with the key.' : 'Find a key (Storage) to unlock the door.';
      }
      return 'Go north to the Treasure Room.';
    }
    if (currentRoomKey === 'SealedDoor') {
      if (!rooms.SealedDoor.puzzleSolved) {
        return player.inventory.includes('book') ? 'Use Interact to open the sealed door with the book.' : 'Find a book (Library) to open the sealed door.';
      }
      return 'Proceed north into the Secret chamber.';
    }
    if ((currentRoom.items || []).length) {
      return `Pick ${currentRoom.items.join(', ')} here.`;
    }
    const unvisited = Object.keys(rooms).filter(r => !visited.has(r));
    if (unvisited.length) return 'Explore new rooms via the Mini‑map.';
    return 'Explore freely or save your progress.';
  }

  function appendLog(msg) {
    setLog((l) => [...l, msg]);
  }

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [log]);

  // Save / Load / Reset
  function saveGame() {
    const state = {
      currentRoomKey,
      inventory: player.inventory,
      puzzleSolved: rooms.PuzzleRoom.puzzleSolved,
      storageItems: rooms.Storage.items,
      treasureItems: rooms.TreasureRoom.items,
    };
    localStorage.setItem('kn_ta_state', JSON.stringify(state));
    appendLog('Game saved.');
    toast('Adventure saved', 'success');
  }

  function loadGame() {
    const raw = localStorage.getItem('kn_ta_state');
    if (!raw) {
      appendLog('No save found.');
      toast('No save found', 'warn');
      return;
    }
    try {
      const state = JSON.parse(raw);
      rooms.Storage.items = Array.isArray(state.storageItems) ? [...state.storageItems] : rooms.Storage.items;
      rooms.TreasureRoom.items = Array.isArray(state.treasureItems) ? [...state.treasureItems] : rooms.TreasureRoom.items;
      rooms.PuzzleRoom.puzzleSolved = !!state.puzzleSolved;
      setPlayer((p) => ({ ...p, inventory: Array.isArray(state.inventory) ? state.inventory : [] }));
      setCurrentRoomKey(state.currentRoomKey || 'Entrance');
      setVisited((s) => new Set([...s, state.currentRoomKey || 'Entrance']));
      appendLog('Game loaded.');
      toast('Adventure loaded', 'info');
    } catch {
      appendLog('Failed to load save.');
      toast('Failed to load', 'warn');
    }
  }

  function resetGame() {
    const fresh = buildWorld();
    // mutate rooms back to fresh
    rooms.Entrance.items = fresh.Entrance.items;
    rooms.Entrance.exits = fresh.Entrance.exits;
    rooms.Storage.items = fresh.Storage.items;
    rooms.PuzzleRoom.puzzleSolved = false;
    rooms.TreasureRoom.items = fresh.TreasureRoom.items;
    setPlayer({ name: '', isAlive: true, inventory: [] });
    setCurrentRoomKey('Entrance');
    setLog(["✨ Welcome to KN-Land Adventure! ✨", 'Game reset.']);
    localStorage.removeItem('kn_ta_state');
    toast('Adventure reset', 'info');
  }

  function move(direction) {
    const exits = currentRoom.exits || {};
    if (!exits[direction]) {
      appendLog("You walk into a wall. The wall remains undefeated.");
      return;
    }
    if (currentRoomKey === "PuzzleRoom" && direction === "north") {
      // gate by puzzle
      const room = rooms["PuzzleRoom"];
      if (!room.puzzleSolved) {
        appendLog(room.puzzleMessage);
        return;
      }
    }
    if (currentRoomKey === "SealedDoor" && direction === "north") {
      const door = rooms["SealedDoor"];
      if (!door.puzzleSolved) {
        appendLog(door.puzzleMessage);
        return;
      }
    }
    const next = exits[direction];
    setCurrentRoomKey(next);
    setVisited((s) => new Set([...s, next]));
    appendLog(`You walk ${direction}. Something creaks ominously.`);
  }

  function pick(item) {
    if (!currentRoom.items.includes(item)) {
      appendLog("You try to pick imaginary objects. Nice try.");
      toast('Cannot pick that', 'warn');
      return;
    }
    currentRoom.items = currentRoom.items.filter((i) => i !== item);
    setPlayer((p) => ({ ...p, inventory: [...p.inventory, item] }));
    appendLog("You pick up the " + item + ". Self-esteem increased.");
    toast(`Picked ${item}`, 'success');
  }

  function interact() {
    const room = rooms[currentRoomKey];
    if (!room.puzzleItem) {
      appendLog("Nothing interesting here. Try thinking?");
      toast('Nothing to interact with', 'info');
      return;
    }
    if (player.inventory.includes(room.puzzleItem)) {
      room.puzzleSolved = true;
      appendLog("You use the " + room.puzzleItem + ".");
      appendLog(room.puzzleSolvedMessage);
      toast('Puzzle solved', 'success');
    } else {
      appendLog(room.puzzleMessage);
      toast('Required item missing', 'warn');
    }
  }

  function showDetails() {
    appendLog("Location: " + currentRoom.name);
    appendLog(currentRoom.description);
    if ((currentRoom.items || []).length > 0) {
      appendLog("Items here: " + currentRoom.items.join(", "));
    } else {
      appendLog("No items. Spooky silence intensifies.");
    }
  }

  function handleCommand() {
    const parts = (cmd || "").trim().split(/\s+/);
    const main = (parts[0] || "").toLowerCase();
    const arg = parts[1];
    if (!main) return;
    if (main === 'go' && arg) move(arg.toLowerCase());
    else if ((main === 'pick' || main === 'pickup') && arg) pick(arg.toLowerCase());
    else if (main === 'look') showDetails();
    else if (main === 'interact') interact();
    else if (main === 'inventory') appendLog(player.inventory.length ? "Inventory: " + player.inventory.join(', ') : "Inventory: Empty. Like your brain at 3 AM.");
    else appendLog('Unknown command. Try: go <dir>, pick <item>, look, interact, inventory');
    setCmd("");
  }

  // Keyboard shortcuts: arrows move; i inventory; l look
  useEffect(() => {
    function onKey(e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowUp') { move('north'); }
      else if (e.key === 'ArrowRight') { move('east'); }
      else if (e.key === 'ArrowDown') { move('south'); }
      else if (e.key === 'ArrowLeft') { move('west'); }
      else if (e.key.toLowerCase() === 'i') { appendLog(player.inventory.length ? "Inventory: " + player.inventory.join(', ') : "Inventory: Empty. Like your brain at 3 AM."); }
      else if (e.key.toLowerCase() === 'l') { showDetails(); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [player.inventory, currentRoomKey]);

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Text Adventure</Typography>
      <Card variant="outlined">
        <CardContent sx={{ p: 1.5 }}>
          <Typography variant="subtitle2" sx={{ mb: 0.5 }}>How to play</Typography>
          <Typography variant="body2">
            • Move with N/E/S/W buttons or type commands like "go north". Enter to run.
          </Typography>
          <Typography variant="body2">
            • Pick items, then use Interact when a room needs something.
          </Typography>
          <Typography variant="body2">
            • Save/Load anytime. Goal: explore all rooms and solve the doors.
          </Typography>
        </CardContent>
      </Card>
      <Card variant="outlined">
        <CardContent sx={{ p: 1.25, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2">Objective:</Typography>
          <Typography variant="body2">{objectiveText()}</Typography>
        </CardContent>
      </Card>
      <Grid container spacing={2}>
        {/* Left: main flow */}
        <Grid item xs={12} md={9} lg={9}>
          <Stack spacing={2}>
            <Card variant="outlined">
              <CardContent sx={{ p: 1.5 }}>
                <Typography variant="h6" gutterBottom>{currentRoom.name}</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>{currentRoom.description}</Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Exits:</strong></Typography>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 1 }}>
                  {Object.keys(currentRoom.exits).map((dir) => (
                    <Chip key={dir} label={dir} variant="outlined" color="default" />
                  ))}
                </Stack>
                <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Items:</strong></Typography>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  {(currentRoom.items || []).length ? (
                    currentRoom.items.map((it) => <Chip key={it} label={it} color="primary" variant="outlined" />)
                  ) : (
                    <Typography variant="body2">None</Typography>
                  )}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined">
              <CardContent sx={{ p: 1.5 }}>
                <Typography variant="subtitle1">Mini‑map</Typography>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 1 }}>
                  {Object.keys(rooms).map((rk) => {
                    const isVisited = visited.has(rk);
                    const isCurrent = rk === currentRoomKey;
                    return (
                      <Chip
                        key={rk}
                        label={rooms[rk].name}
                        color={isCurrent ? 'primary' : 'default'}
                        variant={isVisited ? 'filled' : 'outlined'}
                        disabled={!isVisited}
                        onClick={isVisited ? () => { setCurrentRoomKey(rk); appendLog(`You find your way back to ${rooms[rk].name}.`); } : undefined}
                      />
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ mx: { lg: -1 }, borderRadius: { lg: 1 } }}>
              <CardContent sx={{ p: 1.5 }}>
                <Box className="compass" sx={{ mb: 1 }}>
                  <Tooltip title={currentRoom.exits.north ? 'Go north' : 'No exit north'}>
                    <span><Button size="small" variant="outlined" disabled={!currentRoom.exits.north} onClick={() => move('north')}>N</Button></span>
                  </Tooltip>
                  <div className="eastwest">
                    <Tooltip title={currentRoom.exits.west ? 'Go west' : 'No exit west'}>
                      <span><Button size="small" variant="outlined" disabled={!currentRoom.exits.west} onClick={() => move('west')}>W</Button></span>
                    </Tooltip>
                    <span className="compass-center">Move</span>
                    <Tooltip title={currentRoom.exits.east ? 'Go east' : 'No exit east'}>
                      <span><Button size="small" variant="outlined" disabled={!currentRoom.exits.east} onClick={() => move('east')}>E</Button></span>
                    </Tooltip>
                  </div>
                  <Tooltip title={currentRoom.exits.south ? 'Go south' : 'No exit south'}>
                    <span><Button size="small" variant="outlined" disabled={!currentRoom.exits.south} onClick={() => move('south')}>S</Button></span>
                  </Tooltip>
                </Box>

                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  {Object.keys(currentRoom.exits).map((dir) => (
                    <Tooltip key={dir} title={`Go ${dir}`}><span><Button variant="outlined" onClick={() => move(dir)} disabled={!currentRoom.exits[dir]}>Go {dir}</Button></span></Tooltip>
                  ))}
                  {(currentRoom.items || []).map((item) => (
                    <Tooltip key={item} title={`Pick ${item}`}><span><Button variant="contained" onClick={() => pick(item)}>Pick {item}</Button></span></Tooltip>
                  ))}
                  <Tooltip title={hasNeededItem ? 'Use item to solve this room' : (needsItem ? `Requires ${currentRoom.puzzleItem}` : 'Nothing to use here')}>
                    <span><Button color={hasNeededItem ? 'success' : 'primary'} variant={hasNeededItem ? 'contained' : 'text'} onClick={interact}>🗝️ Interact</Button></span>
                  </Tooltip>
                  <Tooltip title="Describe the room"><span><Button onClick={showDetails}>👁️ Look</Button></span></Tooltip>
                  <Tooltip title="Save your progress"><span><Button onClick={saveGame}>💾 Save</Button></span></Tooltip>
                  <Tooltip title="Load last save"><span><Button onClick={loadGame}>📂 Load</Button></span></Tooltip>
                  <Tooltip title="Restart from beginning"><span><Button onClick={resetGame}>♻️ Reset</Button></span></Tooltip>
                </Stack>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mt: 1 }}>
                  <TextField fullWidth size="small" placeholder="Type: go north | pick key | look | interact | inventory" value={cmd} onChange={e => setCmd(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') handleCommand(); }} />
                  <Button variant="contained" onClick={handleCommand}>Run</Button>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined">
              <CardContent sx={{ p: 1.5 }}>
                <Typography variant="subtitle1" gutterBottom>Log</Typography>
                <Stack spacing={0.5}>
                  {(showAllLog ? log : log.slice(-20)).map((l, i) => (
                    <Typography key={i} variant="body2">{l}</Typography>
                  ))}
                </Stack>
                {log.length > 20 && (
                  <Box sx={{ mt: 1 }}>
                    <Button size="small" onClick={() => setShowAllLog(!showAllLog)}>
                      {showAllLog ? 'Show recent only' : `Show all (${log.length})`}
                    </Button>
                  </Box>
                )}
                <div ref={logEndRef} />
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Right: sticky inventory */}
        <Grid item xs={12} md={3} lg={3}>
          <Box sx={{ position: { md: 'sticky' }, top: { md: 88 } }}>
            <Card variant="outlined">
              <CardContent sx={{ p: 1.5 }}>
                <Typography variant="h6" gutterBottom>Inventory</Typography>
                <Typography variant="body2">{player.inventory.length ? player.inventory.join(', ') : 'Empty. Like your brain at 3 AM.'}</Typography>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>

      {/* Mobile sticky action bar */}
      <Box sx={{
        display: { xs: 'flex', md: 'none' },
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        p: 1,
        gap: 1,
        justifyContent: 'space-between'
      }}>
        <Button size="small" onClick={interact}>Interact</Button>
        <Button size="small" onClick={showDetails}>Look</Button>
        <Button size="small" onClick={saveGame}>Save</Button>
        <Button size="small" variant="contained" onClick={handleCommand}>Run</Button>
      </Box>
      {/* Spacer for mobile bar */}
      <Box sx={{ height: { xs: 56, md: 0 } }} />
    </Stack>
  );
}
